#!/usr/bin/env python3
"""Core v173 (on v172): a compass that already has its number on one side walls off that side (tag cmp-full) (the author, 13 Dec 2026:
"when a compass with the number satisfied is already done, the solver rule to wall the rest is 'already known'. that doesn't sit
right with me lets put a rule specifically for that").
A compass with n (e, s, w) says its piece has exactly that many tiles above (right of, below, left of) it. Once the compass's group
already holds that many tiles on one side, no tile on that side may join it: the edge between the group and such a tile is a wall.
The solver already made these walls, but under other names:
  * a tile too far from the compass (a 0, or more rows / columns away than the number) is a static pair the compass can never share
    a piece with (compassCannotShare, no tag): its wall came out as "basic" (the step view's "Already known");
  * a tile next to the compass group in a diagonal direction made the group too big for the compass in the size wall step ('compass',
    "Compass: reach").
Now, in those two places, a wall whose outside tile lies on a side where the compass group already has its count is named cmp-full.
Only the name changes: the same walls, in the same order (the wall is proved by the step that made it; the new name only says why in
plainer words, and that reason is true on its own: the outside tile would be one more on a side that is already full).
Usage: python3 patch_core173.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v172",
              "// ================= SOLVER CORE (pure, unit-tested separately; v173 = v172 + a compass that already has its number on one side walls off that side (cmp-full); v172", 'banner')
    src = rep(src, "'cmp-crowd', 'cmp-excl', ", "'cmp-crowd', 'cmp-excl', 'cmp-full', ", 'tags')
    # the helper, next to the diff map of propagate
    src = rep(src, ad("""    const diff = new Set(), dmap = new Map(), diffWhy = new Map();
"""), ad("""    const diff = new Set(), dmap = new Map(), diffWhy = new Map();
    // v173: the edge e is a wall because the compass group on one side already has its number on the side of the other tile (cmp-full)
    const cmpFull = e => {
      if(opts.cmpFull === false || !ctx.compasses || ctx.compasses.size === 0) return false;
      for(const [g, t] of [[e.a, e.b], [e.b, e.a]]){
        const mem = members.get(find(g)); if(!mem) continue;
        const tx = t % w, ty = (t - tx) / w;
        for(const id of mem){
          const cx = id % w, cy = (id - cx) / w, cp = ctx.compasses.get(`${cx},${cy}`);
          if(!cp) continue;
          const sides = compassSides(cx, cy, tx, ty);
          if(!sides.some(d => cp[d] != null)) continue;
          let n = 0, ea = 0, so = 0, we = 0;
          for(const m of mem){ const x = m % w, y = (m - x) / w; if(y < cy) n++; else if(y > cy) so++; if(x > cx) ea++; else if(x < cx) we++; }
          const cnt = { n, e: ea, s: so, w: we };
          if(sides.some(d => cp[d] != null && cnt[d] >= cp[d])) return true;
        }
      }
      return false;
    };
"""), 'helper')
    src = rep(src, ad("""          else if(diff.has(dk)){ e.state = 1; changes.push({ e, value: 'wall', rule: diffWhy.get(dk) }); }
"""), ad("""          else if(diff.has(dk)){ e.state = 1; changes.push({ e, value: 'wall', rule: diffWhy.get(dk) || (cmpFull(e) ? 'cmp-full' : undefined) }); }   // v173
"""), 'diffwall')
    src = rep(src, ad("""          if(pieceInfo(members.get(ra).concat(members.get(rb))) === null && why !== 'shape-fit'){ e.state = 1; changes.push({ e, value: 'wall', rule: why }); }   // v135: no shape-fit walls
"""), ad("""          if(pieceInfo(members.get(ra).concat(members.get(rb))) === null && why !== 'shape-fit'){ e.state = 1; changes.push({ e, value: 'wall', rule: why === 'compass' && cmpFull(e) ? 'cmp-full' : why }); }   // v135: no shape-fit walls; v173: cmp-full
"""), 'sizewall')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
