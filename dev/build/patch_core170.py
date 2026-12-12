#!/usr/bin/env python3
"""Core v170 (on v169): the wall ends on each border of an area of at most two pieces (the author, 12 Dec 2026, on his 15x15 puzzle:
"in the bottom left we are forced to have 2 pieces and 2 walls are already on the outline, solver should be able to do all outline
links but it doesn't").
An area closed in by walls can have holes (inactive tiles, or walls closing in a part of the board). The wall budget of v168 counts
every border (the outside and each hole: C): b + T + 2X <= 2(K + C - 2). With K = 2 and one hole that is 4 wall ends, so two
walls already touching the outside leave room for two more, and nothing is decided. But with at most two pieces:
  * going round any one border, the tiles beside it change piece at each wall that touches it: an even number of walls touch
    each border (two colours);
  * a border no wall touches lies inside one piece: filling that hole changes nothing, so it does not count in C;
  * so b <= 2 * (the borders that some wall touches), and each such border has at least 2: every border has no wall end or
    exactly two.
So a border with two wall ends makes every open edge touching it a link, and more than two is impossible. (The inner corners, T and
X, are v169's corner rule. The odd case, one wall end and a single open edge left on that border, is always decided by other rules
first in the fuzzers, so it is not here.)
Tag region-ends. Runs after the area budget, before the colours, in the probes too.
Usage: python3 patch_core170.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v169",
              "// ================= SOLVER CORE (pure, unit-tested separately; v170 = v169 + the wall ends on each border of an area of at most two pieces (region-ends); v169", 'banner')
    src = rep(src, "  'region-colour': `this closed in area holds at most two pieces, and coloring them with two colors fails: a wall branches or stops inside it, or groups known apart go round in an odd ring`,\n",
              "  'region-colour': `this closed in area holds at most two pieces, and coloring them with two colors fails: a wall branches or stops inside it, or groups known apart go round in an odd ring`,\n"
              + ind + "  'region-ends': `this closed in area holds at most two pieces, so each of its borders (the outside, or a hole) is touched by no wall or by exactly two, and here one has more`,\n", 'why')
    src = rep(src, "'euler-count', 'region-budget', 'region-colour', ", "'euler-count', 'region-budget', 'region-ends', 'region-colour', ", 'tags')
    src = rep(src, ad("""  // v169: two (or three) colours in each area closed in by walls that holds at most 2 (3) pieces (see build/patch_core169.py)
"""), ad("""  // v170: in an area of at most two pieces, every border (the outside, each hole) has no wall end or two (see build/patch_core170.py)
  const reOn = opts.regionEnds !== false;
  function regionEnds(regs, HI, out){
    const W1 = w + 1, NV = W1 * (h + 1);
    if(!rbReg) rbReg = new Int32Array(N);
    if(!rbVS){ rbVS = new Int32Array(NV); rbVP = new Int32Array(NV); rbDS = new Int32Array(NV); rbDeg = new Int32Array(NV); }
    const vf = x => { while(rbVP[x] !== x){ rbVP[x] = rbVP[rbVP[x]]; x = rbVP[x]; } return x; };
    for(let i = 0; i < regs.length; i++) for(const id of regs[i]) rbReg[id] = i;
    for(let i = 0; i < regs.length; i++){
      const tiles = regs[i];
      if(HI[i] !== 2 || tiles.length < 3) continue;
      const st = ++rbStamp;
      const seen = v => { if(rbVS[v] !== st){ rbVS[v] = st; rbVP[v] = v; } };
      for(const id of tiles){                                                   // the area's borders, as in regionBudget
        const x = id % w, y = (id - x) / w;
        for(const [ax, ay, bx, by, nx, ny] of [[x, y, x + 1, y, x, y - 1], [x, y + 1, x + 1, y + 1, x, y + 1], [x, y, x, y + 1, x - 1, y], [x + 1, y, x + 1, y + 1, x + 1, y]]){
          if(nx >= 0 && nx < w && ny >= 0 && ny < h && ctx.isActive(nx, ny) && rbReg[cid(nx, ny)] === i) continue;
          const a = ay * W1 + ax, b = by * W1 + bx; seen(a); seen(b); rbVP[vf(a)] = vf(b);
        }
      }
      const ends = new Map(), on = v => rbVS[v] === st;                       // border -> wall ends on it
      for(const id of tiles) for(const { e, o } of adjE[id]){
        if(e.state !== 1 || e.a !== id || rbReg[o] !== i) continue;             // a wall inside the area, once
        for(const v of [e.v1, e.v2]) if(on(v)){ const r = vf(v); ends.set(r, (ends.get(r) || 0) + 1); }
      }
      for(const [r, n] of ends) if(n > 2){ why = 'region-ends'; markAt(why, tiles); return false; }
      for(const id of tiles) for(const { e, o } of adjE[id]){
        if(e.state !== 0 || e.a !== id || rbReg[o] !== i || find(e.a) === find(e.b)) continue;
        const r1 = on(e.v1) ? vf(e.v1) : -1, r2 = on(e.v2) ? vf(e.v2) : -1;
        if(r1 < 0 && r2 < 0) continue;
        if((r1 >= 0 && (ends.get(r1) || 0) + (r1 === r2 ? 2 : 1) > 2) || (r2 >= 0 && r2 !== r1 && (ends.get(r2) || 0) + 1 > 2)){
          e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-ends' });
        }
      }
    }
    return true;
  }
  // v169: two (or three) colours in each area closed in by walls that holds at most 2 (3) pieces (see build/patch_core169.py)
"""), 'step')
    src = rep(src, ad("""    if(budgetOnly){ if(rbOn && !regionBudget(regs, HI, out)) return null; if(out.length === 0 && rcOnA && dmap && !regionColour(regs, HI, out, dmap)) return null; return out; }
"""), ad("""    if(budgetOnly){ if(rbOn && !regionBudget(regs, HI, out)) return null; if(out.length === 0 && reOn && !regionEnds(regs, HI, out)) return null; if(out.length === 0 && rcOnA && dmap && !regionColour(regs, HI, out, dmap)) return null; return out; }
"""), 'budgetOnly')
    src = rep(src, ad("""    if(rcOnA && out.length === 0 && dmap && !regionColour(regs, HI, out, dmap)) return null;   // v169
"""), ad("""    if(reOn && out.length === 0 && !regionEnds(regs, HI, out)) return null;   // v170
    if(rcOnA && out.length === 0 && dmap && !regionColour(regs, HI, out, dmap)) return null;   // v169
"""), 'tail')
    src = rep(src, ad("""        if(K > 0 || ruleMatch || (pcOn && !inProbe) || rbOn || rcOnA){
"""), ad("""        if(K > 0 || ruleMatch || (pcOn && !inProbe) || rbOn || rcOnA || reOn){
"""), 'gate')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
