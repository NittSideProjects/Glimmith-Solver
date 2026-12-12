#!/usr/bin/env python3
"""Core v168 (on v167): the wall budget of each area closed in by walls (the author, 12 Dec 2026: "when we know the amount of piece in
a certain closed in spot we can also use wall budget, the solver currently doesn't").
The wall budget (euler-count, v42) reads the whole board: b + T + 2X <= 2(K + C - 2), where b = wall ends on the outline, T / X =
inner corners with 3 / 4 walls, K = the most pieces on the board, C = the separate outlines (outer + holes). It is on only when the
board holds at most 16 pieces, and it uses the board's count, never what an area closed in by walls holds.
The same count holds for any area closed in by walls taken as a board of its own (the walls round it are its outline). Proof: the
walls inside the area plus its outline form a plane graph whose faces are the area's pieces and the H parts outside it, so
E - V = K + H - 1 - (its parts) <= K + H - 2; and H = C + P (P = pinch corners, where the area touches itself diagonally: the
outline alone has V - (V + P) + (1 + H) = 1 + C), while sum(deg - 2) over the corners = 2(E - V) counts 2 for each pinch, which b,
T, X leave out. So b + T + 2X <= 2(K + C - 2) for the area, with K the most pieces it can hold.
areaCountStep already knows that most (HI: roses / Solitude exactly, Match, the sizes, the board's count, and never more than the
groups it holds). Now it also counts each area's walls: over the budget = impossible (tag region-budget), and an open edge whose
wall would go over it is a link. An area with two pieces has a single wall line across it, from border to border; one with three, a
single branching point or two lines. The step runs in the probes too (that is where it saves time: a trial wall that branches in a
two-piece area fails at once).
Usage: python3 patch_core168.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v167",
              "// ================= SOLVER CORE (pure, unit-tested separately; v168 = v167 + the wall budget of each area closed in by walls (region-budget); v167", 'banner')
    # the corner numbers of every edge, whether the board-wide budget is on or not
    src = rep(src, ad("""    if(bud >= 0) eulerBudget = bud;
    {
      for(const e of edges){
        if(e.r1 === e.r2){ const c = Math.min(e.c1, e.c2); e.v1 = e.r1 * W1 + c + 1; e.v2 = (e.r1 + 1) * W1 + c + 1; }      // 'v' edge: the line x=c+1 from y=r to y=r+1
        else { const r = Math.min(e.r1, e.r2); e.v1 = (r + 1) * W1 + e.c1; e.v2 = (r + 1) * W1 + e.c1 + 1; }                   // 'h' edge: the line y=r+1 from x=c to x=c+1
      }
    }
  }
"""), ad("""    if(bud >= 0) eulerBudget = bud;
  }
  {                                                                                          // v168: corner numbers for every edge (the area budget uses them too)
    const W1 = w + 1;
    for(const e of edges){
      if(e.r1 === e.r2){ const c = Math.min(e.c1, e.c2); e.v1 = e.r1 * W1 + c + 1; e.v2 = (e.r1 + 1) * W1 + c + 1; }      // 'v' edge: the line x=c+1 from y=r to y=r+1
      else { const r = Math.min(e.r1, e.r2); e.v1 = (r + 1) * W1 + e.c1; e.v2 = (r + 1) * W1 + e.c1 + 1; }                   // 'h' edge: the line y=r+1 from x=c to x=c+1
    }
  }
"""), 'corners')
    src = rep(src, "'euler-count': `the walls touching the border or branching already go over 2*(amount of pieces - 1), the most the number of pieces allows`,\n",
              "'euler-count': `the walls touching the border or branching already go over 2*(amount of pieces - 1), the most the number of pieces allows`,\n"
              + ind + "  'region-budget': `in this closed in area, the walls touching its border or branching already go over 2*(amount of pieces it holds - 1), the most its number of pieces allows`,\n", 'why')
    src = rep(src, "'bridge-count', 'euler-count', ", "'bridge-count', 'euler-count', 'region-budget', ", 'tags')
    # the step itself, at the end of areaCountStep
    src = rep(src, ad("""  // v110: one count step for the areas closed in by walls (see build/patch_core110.py)
  function areaCountStep(){
"""), ad("""  // v168: the wall budget of each area closed in by walls (see build/patch_core168.py)
  const rbOn = opts.regionBudget !== false;
  let rbReg = null, rbVS = null, rbVP = null, rbDS = null, rbDeg = null, rbStamp = 0;
  function regionBudget(regs, HI, out){
    const W1 = w + 1, NV = W1 * (h + 1);
    if(!rbReg){ rbReg = new Int32Array(N); rbVS = new Int32Array(NV); rbVP = new Int32Array(NV); rbDS = new Int32Array(NV); rbDeg = new Int32Array(NV); }
    const vf = x => { while(rbVP[x] !== x){ rbVP[x] = rbVP[rbVP[x]]; x = rbVP[x]; } return x; };
    for(let i = 0; i < regs.length; i++) for(const id of regs[i]) rbReg[id] = i;
    for(let i = 0; i < regs.length; i++){
      const tiles = regs[i];
      if(tiles.length < 4) continue;                                            // too small for a wall to branch or end inside
      let nw = 0;                                                               // walls inside the area: each adds 2 at most
      for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 1 && e.a === id && rbReg[o] === i) nw++;
      if(2 * nw + 4 <= 2 * (HI[i] - 1)) continue;                               // the budget (C >= 1) is far away: nothing to find
      const st = ++rbStamp;
      const seen = v => { if(rbVS[v] !== st){ rbVS[v] = st; rbVP[v] = v; } };
      for(const id of tiles){                                                   // the area's outline: sides with no tile of the area beyond
        const x = id % w, y = (id - x) / w;
        for(const [ax, ay, bx, by, nx, ny] of [[x, y, x + 1, y, x, y - 1], [x, y + 1, x + 1, y + 1, x, y + 1], [x, y, x, y + 1, x - 1, y], [x + 1, y, x + 1, y + 1, x + 1, y]]){
          if(nx >= 0 && nx < w && ny >= 0 && ny < h && ctx.isActive(nx, ny) && rbReg[cid(nx, ny)] === i) continue;
          const a = ay * W1 + ax, b = by * W1 + bx; seen(a); seen(b); rbVP[vf(a)] = vf(b);
        }
      }
      const roots = new Set();                                                  // C = the separate outlines of the area (outer + holes)
      for(const id of tiles){ const x = id % w, y = (id - x) / w; for(const v of [y * W1 + x, y * W1 + x + 1, (y + 1) * W1 + x, (y + 1) * W1 + x + 1]) if(rbVS[v] === st) roots.add(vf(v)); }
      const C = roots.size;
      const budget = 2 * (HI[i] + C - 2);
      let lhs = 0;
      const end = v => { if(rbVS[v] === st) return 1; if(rbDS[v] !== st){ rbDS[v] = st; rbDeg[v] = 0; } return rbDeg[v]++ >= 2 ? 1 : 0; };
      for(const id of tiles) for(const { e, o } of adjE[id]){
        if(e.state !== 1 || e.a !== id || rbReg[o] !== i) continue;             // a wall inside the area, once
        lhs += end(e.v1) + end(e.v2);
      }
      if(lhs > budget){ why = 'region-budget'; markAt(why, tiles); return false; }
      const slack = budget - lhs, deg = v => rbDS[v] === st ? rbDeg[v] : 0;
      if(slack >= 4) continue;                                                  // every wall costs 2 at most
      for(const id of tiles) for(const { e } of adjE[id]){
        if(e.state !== 0 || e.a !== id) continue;
        const cost = (rbVS[e.v1] === st || deg(e.v1) >= 2 ? 1 : 0) + (rbVS[e.v2] === st || deg(e.v2) >= 2 ? 1 : 0);   // what a wall here would add
        if(cost > slack){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-budget' }); }
      }
    }
    return true;
  }
  // v110: one count step for the areas closed in by walls (see build/patch_core110.py)
  function areaCountStep(budgetOnly){
"""), 'step')
    src = rep(src, ad("""      if(lo > hi){ why = K > 0 ? roseTag('region') : matchS ? 'match-region' : 'piece-region'; markAt(why, tiles); return null; }
      LO[i] = lo; HI[i] = hi; loTag[i] = lt; hiTag[i] = ht;
    }
    if(useGlobal){"""), ad("""      if(lo > hi){ why = K > 0 ? roseTag('region') : matchS ? 'match-region' : 'piece-region'; markAt(why, tiles); return null; }
      LO[i] = lo; HI[i] = hi; loTag[i] = lt; hiTag[i] = ht;
    }
    if(useGlobal && !budgetOnly){"""), 'global')
    src = rep(src, ad("""    const out = []; let merged = false;
    for(let i = 0; i < R; i++){
      const tiles = regs[i];
      if(HI[i] === 1 && tiles.length > 1 && hiTag[i] !== 'size'){              // one piece: the whole area is linked
"""), ad("""    const out = []; let merged = false;
    if(budgetOnly){ if(!regionBudget(regs, HI, out)) return null; return out; }
    for(let i = 0; i < R; i++){
      const tiles = regs[i];
      if(HI[i] === 1 && tiles.length > 1 && hiTag[i] !== 'size'){              // one piece: the whole area is linked
"""), 'budgetOnly')
    src = rep(src, ad("""        const tag = loTag[i] === 'piece-region' ? 'piece-region' : 'region-apart';
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) !== find(id)){ e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
      }
    }
    if(merged) out.again = true;
    return out;
  }
"""), ad("""        const tag = loTag[i] === 'piece-region' ? 'piece-region' : 'region-apart';
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) !== find(id)){ e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
      }
    }
    if(merged){ out.again = true; return out; }                                 // the areas' groups changed: count again on the next pass
    if(rbOn && out.length === 0 && !regionBudget(regs, HI, out)) return null;   // v168
    return out;
  }
"""), 'tail')
    src = rep(src, ad("""        if(K > 0 || ruleMatch || (pcOn && !inProbe)){
          const ac = areaCountStep();
          if(ac === null){ failWhy = why; return null; }
          if(ac.length > 0 || ac.again) return ac;
        }
"""), ad("""        if(K > 0 || ruleMatch || (pcOn && !inProbe) || rbOn){
          const ac = areaCountStep(!(K > 0 || ruleMatch || (pcOn && !inProbe)));      // v168: else the area wall budget alone
          if(ac === null){ failWhy = why; return null; }
          if(ac.length > 0 || ac.again) return ac;
        }
"""), 'gate')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
