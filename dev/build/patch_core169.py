#!/usr/bin/env python3
"""Core v169 (on v168): two (or three) colours in each area closed in by walls (the author, 12 Dec 2026: "the new wall budget is
incomplete ... make sure it check every case where a closed space has low amount of pieces, specially for exactly 2 pieces").
The wall budget of v168 is a count: in an area of at most two pieces it allows one wall line from border to border, but it does not
say WHICH walls; a branching wall or a wall that stops in the middle is only caught once the budget is spent. With at most two
pieces in an area, every tile there has one of two colours (its piece), so:
  * two groups known to be in different pieces from one same group are the same piece (a link between them where they touch);
  * two groups of different colours are different pieces (a wall where they touch);
  * an odd ring of groups each apart from the next is impossible (a wall that branches or ends inside the area makes one).
That is the board-wide colour-count step (v44: on when the whole board has 2 or 3 pieces), now in every closed-in area whose most
pieces (areaCountStep's HI: roses / Solitude, Match, the sizes, e.g. 24 tiles with a Minimum of 11, the board's count, the groups
inside) is 2; for 3, its triangle rule (three groups apart from each other, a fourth apart from two of them is the third one).
And in an area of at most two pieces every inner corner (four tiles of the area round it) has no wall or two: one or three walls
end or branch there, and four make a cross (one piece going round the corner to join its two diagonal tiles would cut the other in
two). So two walls at an inner corner make its two other edges links, one wall and a single open edge make that edge a wall.
Tag region-colour. Runs after the area budget, in the probes too.
Usage: python3 patch_core169.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v168",
              "// ================= SOLVER CORE (pure, unit-tested separately; v169 = v168 + two (or three) colours in each area closed in by walls (region-colour); v168", 'banner')
    src = rep(src, "  'region-budget': `in this closed in area, the walls touching its border or branching already go over 2*(amount of pieces it holds - 1), the most its number of pieces allows`,\n",
              "  'region-budget': `in this closed in area, the walls touching its border or branching already go over 2*(amount of pieces it holds - 1), the most its number of pieces allows`,\n"
              + ind + "  'region-colour': `this closed in area holds at most two pieces, and coloring them with two colors fails: a wall branches or stops inside it, or groups known apart go round in an odd ring`,\n", 'why')
    src = rep(src, "'euler-count', 'region-budget', ", "'euler-count', 'region-budget', 'region-colour', ", 'tags')
    src = rep(src, ad("""  // v110: one count step for the areas closed in by walls (see build/patch_core110.py)
  function areaCountStep(budgetOnly){
"""), ad("""  // v169: two (or three) colours in each area closed in by walls that holds at most 2 (3) pieces (see build/patch_core169.py)
  const rcOnA = opts.regionColour !== false;
  function regionColour(regs, HI, out, dmap){
    if(!rbReg) rbReg = new Int32Array(N);
    for(let i = 0; i < regs.length; i++) for(const id of regs[i]) rbReg[id] = i;
    for(let i = 0; i < regs.length; i++){
      if(HI[i] !== 2 && HI[i] !== 3) continue;
      const tiles = regs[i], reps = new Set();
      for(const id of tiles) reps.add(find(id));
      if(reps.size < 3) continue;                                              // two groups: the budget and the count say it all
      const nb = r => { const s = dmap.get(r), o = []; if(s) for(const x of s) if(reps.has(x)) o.push(x); return o; };
      if(HI[i] === 2){
        // every inner corner (four tiles of the area round it) has no wall or two: one or three walls end or branch there, four
        // make a cross, and one piece going round the corner to join its two diagonal tiles would cut the other piece in two
        const ins = (x, y) => x >= 0 && y >= 0 && x < w && y < h && ctx.isActive(x, y) && rbReg[cid(x, y)] === i;
        for(const id of tiles){
          const x = id % w, y = (id - x) / w;
          if(!ins(x + 1, y) || !ins(x, y + 1) || !ins(x + 1, y + 1)) continue;          // the corner at the bottom right of tile (x, y)
          const es = [edgeBetween(x, y, x + 1, y), edgeBetween(x + 1, y, x + 1, y + 1), edgeBetween(x, y + 1, x + 1, y + 1), edgeBetween(x, y, x, y + 1)];
          let nw = 0, open = 0;
          for(const e of es){ if(e.state === 1) nw++; else if(e.state === 0 && find(e.a) !== find(e.b)) open++; }
          if(nw > 2 || (nw === 1 && open === 0)){ why = 'region-colour'; markAt(why, [id, cid(x + 1, y), cid(x, y + 1), cid(x + 1, y + 1)]); return false; }
          if(open === 0 || (nw !== 2 && !(nw === 1 && open === 1))) continue;
          for(const e of es){
            if(e.state !== 0 || find(e.a) === find(e.b)) continue;
            if(nw === 2){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-colour' }); }
            else { e.state = 1; out.push({ e, value: 'wall', rule: 'region-colour' }); }
          }
          return true;                                                         // the groups changed: the next pass looks again
        }
        const col = new Map(), comp = new Map(); let cn = 0;
        for(const s0 of reps){
          if(col.has(s0) || nb(s0).length === 0) continue;
          col.set(s0, 0); comp.set(s0, cn);
          const st = [s0];
          while(st.length){
            const u = st.pop();
            for(const v of nb(u)){
              if(!col.has(v)){ col.set(v, 1 - col.get(u)); comp.set(v, cn); st.push(v); }
              else if(col.get(v) === col.get(u)){ why = 'region-colour'; markAt(why, tiles); return false; }
            }
          }
          cn++;
        }
        for(const id of tiles) for(const { e } of adjE[id]){
          if(e.state !== 0 || e.a !== id) continue;
          const ra = find(e.a), rb = find(e.b);
          if(ra === rb || !col.has(ra) || !col.has(rb) || comp.get(ra) !== comp.get(rb)) continue;
          if(col.get(ra) === col.get(rb)){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-colour' }); }
          else { e.state = 1; out.push({ e, value: 'wall', rule: 'region-colour' }); }
        }
        if(out.length) return true;
        continue;
      }
      const R3 = [...reps], adj = new Map(R3.map(r => [r, new Set(nb(r))]));
      for(const a of R3) for(const b of adj.get(a)) if(b > a) for(const c of adj.get(b)) if(c > b && adj.get(a).has(c)){
        for(const g of R3){
          if(g === a || g === b || g === c) continue;
          const ng = adj.get(g), na = ng.has(a), nbb = ng.has(b), nc = ng.has(c), n = (na ? 1 : 0) + (nbb ? 1 : 0) + (nc ? 1 : 0);
          if(n === 3){ why = 'region-colour'; markAt(why, tiles); return false; }
          if(n !== 2) continue;
          const m = !na ? a : !nbb ? b : c;
          for(const id of tiles) for(const { e } of adjE[id]){
            if(e.state !== 0 || e.a !== id) continue;
            const ra = find(e.a), rb = find(e.b);
            if((ra === g && rb === m) || (ra === m && rb === g)){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-colour' }); }
          }
          if(out.length) return true;                                          // the groups changed: the next pass looks again
        }
      }
    }
    return true;
  }
  // v110: one count step for the areas closed in by walls (see build/patch_core110.py)
  function areaCountStep(budgetOnly, dmap){
"""), 'step')
    src = rep(src, ad("""    if(budgetOnly){ if(!regionBudget(regs, HI, out)) return null; return out; }
"""), ad("""    if(budgetOnly){ if(rbOn && !regionBudget(regs, HI, out)) return null; if(out.length === 0 && rcOnA && dmap && !regionColour(regs, HI, out, dmap)) return null; return out; }
"""), 'budgetOnly')
    src = rep(src, ad("""    if(rbOn && out.length === 0 && !regionBudget(regs, HI, out)) return null;   // v168
"""), ad("""    if(rbOn && out.length === 0 && !regionBudget(regs, HI, out)) return null;   // v168
    if(rcOnA && out.length === 0 && dmap && !regionColour(regs, HI, out, dmap)) return null;   // v169
"""), 'tail')
    src = rep(src, "const ac = areaCountStep(!(K > 0 || ruleMatch || (pcOn && !inProbe)));",
              "const ac = areaCountStep(!(K > 0 || ruleMatch || (pcOn && !inProbe)), dmap);", 'call')
    src = rep(src, ad("""        if(K > 0 || ruleMatch || (pcOn && !inProbe) || rbOn){
"""), ad("""        if(K > 0 || ruleMatch || (pcOn && !inProbe) || rbOn || rcOnA){
"""), 'gate')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
