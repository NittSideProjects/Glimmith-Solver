#!/usr/bin/env python3
"""Core v174 (on v173): rel-place, the rectangles on both sides of a wall that compares sizes (the author, 14 Dec 2026: "solver seems
to struggle with difference + max. when that's the case we can really reduce the possibility of size on both side and it doesn't
seem the solver does it. in this puzzle for example the diff 7 wall is a highly restricted spot and is where you should start").
With Boxy every piece is a rectangle. A wall that compares sizes (diffN, lt, gt; gemini = same size) already narrows the sizes of the
two groups beside it (area-rel: with a Maximum of 9, a diff 7 leaves 1, 2, 8 or 9 on each side). Here the solver lists, for the two
groups, every rectangle with such a size that can hold the group (inside the board, no wall inside, no link on its outline, only
whole groups inside, none known apart from it), and keeps the pairs that fit together: no overlap, the wall's comparison holds, and
every other wall that compares sizes between them holds; two rectangles that touch obey Size Separation / Mingle Shape; Heterogeneous
and Mismatch keep them different. Then every wall that compares sizes on the outline of either rectangle needs a rectangle across it
that fits with the pair (and, one level further, with its own such walls). Only pairs that pass every check are kept: an edge that
is a link in all of them (inside a rectangle) or a wall in all of them (on an outline) is decided; no pair left = impossible.
Every check is something any tiling must satisfy, so nothing is lost. Groups whose size can go above 16 are left alone (too many
rectangles), as are walls with too many pairs. Not in the probes or the final search (it costs too much there).
Tag rel-place. Runs in the 'rel' block, after the walls of area-rel.
Usage: python3 patch_core174.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v173",
              "// ================= SOLVER CORE (pure, unit-tested separately; v174 = v173 + the rectangles on both sides of a wall that compares sizes (rel-place); v173", 'banner')
    src = rep(src, "  'diff-small': `few pieces are allowed, and they cannot reach every difference wall in a mathematically correct way`,\n",
              "  'diff-small': `few pieces are allowed, and they cannot reach every difference wall in a mathematically correct way`,\n"
              + ind + "  'rel-place': `no two rectangles fit on both sides of this wall that compares sizes, with the walls around them`,\n", 'why')
    src = rep(src, "'diff-clash', 'diff-small', ", "'diff-clash', 'diff-small', 'rel-place', ", 'tags')
    src = rep(src, ad("""  function relStep(need, capOf, dmap, part){                 // v134: part 'bounds' (the sizes, no decision) | 'walls' (from the bounds of this pass) | both
"""), ad("""  // v174: rel-place (see build/patch_core174.py): with Boxy, the rectangles on both sides of a wall that compares sizes
  const rpOn = opts.relPlace !== false && !!ctx.boxyRule;
  const RP_MAX = 16, RP_PAIRS = 6000;
  let rpRel = null;                                      // tile pair (a * N + b, both ways) -> the relation edges between them
  function relPlaceStep(need, capOf, dmap){
    if(!rpRel){ rpRel = new Map(); for(const re of relEdges){ for(const k of [re.a * N + re.b, re.b * N + re.a]){ if(!rpRel.has(k)) rpRel.set(k, []); rpRel.get(k).push(re); } } }
    const relAt = new Map(); for(const re of relEdges){ for(const t of [re.a, re.b]){ if(!relAt.has(t)) relAt.set(t, []); relAt.get(t).push(re); } }
    const domOf = rep => { const d = relPassDom && relPassDom.get(rep); if(d !== undefined) return d; return ((1n << BigInt(capOf.get(rep) + 1)) - 1n) & ~((1n << BigInt(need.get(rep))) - 1n); };
    const none = new Set(), cache = new Map();
    const isWall = e => e.state === 1, isLink = e => e.state === 2;
    function places(rep){                                 // every rectangle that can be this group's piece, or null (too many to list)
      if(cache.has(rep)) return cache.get(rep);
      const d = domOf(rep); let res = null;
      if(d !== 0n && bitHi(d) <= RP_MAX){
        res = [];
        const mem = members.get(rep), apart = dmap.get(rep) || none;
        let x0 = w, x1 = -1, y0 = h, y1 = -1;
        for(const id of mem){ const x = id % w, y = (id - x) / w; if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
        for(let rw = x1 - x0 + 1; rw <= w; rw++) for(let rh = y1 - y0 + 1; rh <= h; rh++){
          const s = rw * rh; if(s > RP_MAX) break; if(!((d >> BigInt(s)) & 1n)) continue;
          for(let x = Math.max(0, x1 - rw + 1); x <= x0 && x + rw <= w; x++) for(let y = Math.max(0, y1 - rh + 1); y <= y0 && y + rh <= h; y++){
            let ok = true; const gs = new Set();
            for(let yy = y; yy < y + rh && ok; yy++) for(let xx = x; xx < x + rw && ok; xx++){
              if(!ctx.isActive(xx, yy)){ ok = false; break; }
              const t = cid(xx, yy), g = find(t);
              if(g !== rep && !gs.has(g)){
                gs.add(g);
                if(apart.has(g) || s < need.get(g) || s > capOf.get(g)) { ok = false; break; }
                const dg = relPassDom && relPassDom.get(g); if(dg !== undefined && !((dg >> BigInt(s)) & 1n)){ ok = false; break; }
                for(const m of members.get(g)){ const mx = m % w, my = (m - mx) / w; if(mx < x || mx >= x + rw || my < y || my >= y + rh){ ok = false; break; } }
                if(!ok) break;
                for(const g2 of gs) if(g2 !== g && (dmap.get(g2) || none).has(g)){ ok = false; break; }
              }
              for(const { e, o } of adjE[t]){
                const ox = o % w, oy = (o - ox) / w, inside = ox >= x && ox < x + rw && oy >= y && oy < y + rh;
                if(inside ? isWall(e) : isLink(e)){ ok = false; break; }
              }
            }
            if(ok) res.push({ x, y, w: rw, h: rh, s, rep });
          }
        }
      }
      cache.set(rep, res); return res;
    }
    const inR = (R, t) => { const x = t % w, y = (t - x) / w; return x >= R.x && x < R.x + R.w && y >= R.y && y < R.y + R.h; };
    const over = (A, B) => A.x < B.x + B.w && B.x < A.x + A.w && A.y < B.y + B.h && B.y < A.y + A.h;
    const sameDims = (A, B) => (A.w === B.w && A.h === B.h) || (A.w === B.h && A.h === B.w);
    const relHolds = (re, sa, sb) => re.kind === 'lt' ? sa < sb : re.kind === 'gt' ? sa > sb : Math.abs(sa - sb) === re.value;   // sa: the piece of re.a
    function fits(A, B){                                  // two different pieces, placed: may they stand like that?
      if(over(A, B)) return false;
      if(ctx.heteroRule && A.s === B.s) return false;
      if(ctx.mismatchRule && sameDims(A, B)) return false;
      let touch = false;
      for(let yy = A.y; yy < A.y + A.h; yy++) for(let xx = A.x; xx < A.x + A.w; xx++){
        const t = cid(xx, yy);
        for(const { o } of adjE[t]){
          if(!inR(B, o)) continue;
          touch = true;
          const rs = rpRel.get(t * N + o);
          if(rs) for(const re of rs){ const sa = re.a === t ? A.s : B.s, sb = re.a === t ? B.s : A.s; if(!relHolds(re, sa, sb)) return false; }
        }
      }
      if(touch && ctx.mingleAreaRule && A.s === B.s) return false;
      if(touch && ctx.mingleShapeRule && sameDims(A, B)) return false;
      return true;
    }
    function supported(placed, depth){                    // every wall that compares sizes on an outline has a rectangle across it
      for(const P of placed){
        for(let yy = P.y; yy < P.y + P.h; yy++) for(let xx = P.x; xx < P.x + P.w; xx++){
          const t = cid(xx, yy), rs = relAt.get(t); if(!rs) continue;
          for(const re of rs){
            const o = re.a === t ? re.b : re.a;
            if(inR(P, o) || placed.some(Q => inR(Q, o))) continue;
            const C = places(find(o)); if(C === null) continue;
            let any = false;
            for(const R of C){
              if(inR(R, t) || !placed.every(Q => fits(Q, R))) continue;
              if(depth > 0 && !supported(placed.concat([R]), depth - 1)) continue;
              any = true; break;
            }
            if(!any) return false;
          }
        }
      }
      return true;
    }
    const out = [], doneRel = new Set();
    for(const re of relEdges){
      const ra = find(re.a), rb = find(re.b);
      if(ra === rb) continue;
      const pk = ra < rb ? ra * N + rb : rb * N + ra; if(doneRel.has(pk)) continue; doneRel.add(pk);
      const A = places(ra), B = places(rb);
      if(A === null || B === null || A.length * B.length > RP_PAIRS) continue;
      const vote = new Map(); let n = 0;
      for(const PA of A) for(const PB of B){
        if(!fits(PA, PB) || !supported([PA, PB], 1)) continue;
        n++;
        const mine = new Map();
        for(const R of [PA, PB]) for(let yy = R.y; yy < R.y + R.h; yy++) for(let xx = R.x; xx < R.x + R.w; xx++){
          for(const { e, o } of adjE[cid(xx, yy)]) if(e.state === 0) mine.set(e, inR(R, o) ? 2 : 1);
        }
        if(n === 1) for(const [e, v] of mine) vote.set(e, v);
        else for(const [e, v] of vote) if(mine.get(e) !== v) vote.delete(e);
      }
      if(n === 0){ why = 'rel-place'; markAt(why, members.get(ra).concat(members.get(rb))); return null; }
      for(const [e, v] of vote){
        if(e.state !== 0) continue;
        if(v === 2){ if(find(e.a) === find(e.b)) continue; e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'rel-place' }); }
        else { e.state = 1; out.push({ e, value: 'wall', rule: 'rel-place' }); }
      }
      if(out.length > 0) return out;
    }
    return out;
  }
  function relStep(need, capOf, dmap, part){                 // v134: part 'bounds' (the sizes, no decision) | 'walls' (from the bounds of this pass) | both
"""), 'step')
    src = rep(src, ad("""          const rl = relStep(need, capOf, dmap, 'walls');
          if(rl === null){ failWhy = why; return null; }
          if(rl.length > 0) return rl;
"""), ad("""          const rl = relStep(need, capOf, dmap, 'walls');
          if(rl === null){ failWhy = why; return null; }
          if(rl.length > 0) return rl;
          if(rpOn && !inProbe && !searchLite){ const rp = relPlaceStep(need, capOf, dmap); if(rp === null){ failWhy = why; return null; } if(rp.length > 0) return rp; }   // v174
"""), 'call')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
