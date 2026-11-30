#!/usr/bin/env python3
"""Core v139: roses (and Solitude symbols) give a group a minimum size by distance.

A piece holds one rose of every type. A group that already holds a rose but still lacks a type has to reach a rose of that type: its
piece holds a path from the group to such a rose, through edges that are not walls, and every tile on that path outside the group
is a new tile. So
    need >= group size + max over the lacking types of (the fewest new tiles on a way to a rose of that type)
(a breadth-first walk from the group's tiles; the distance of a tile = the new tiles on the shortest way, the rose tile included).
Run once per propagation pass for the groups that hold a rose (not inside the probes or the final search: a walk per group), after
the per-group bounds; it only raises need, so forced growth, reach, the size walls, the tile sizes (tLo) and Match all see it.
A type with no rose left in reach is left to rose-reach (its own contradiction).
Usage: python3 patch_core139.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v138 =",
        "// ================= SOLVER CORE (pure, unit-tested separately; v139 = v138 + roses give a group a minimum size by distance; v138 =", 'banner')
    src = rep(src, ad("""      if(ruleMatch && !matchRefine(need, capOf)){ failWhy = why; return false; }          // v25: every group gets the common size range
"""), ad("""      if(K > 0 && opts.roseDist !== false && !inProbe && !searchLite && !roseDistNeed(need, capOf)){ failWhy = why; return false; }   // v139
      if(ruleMatch && !matchRefine(need, capOf)){ failWhy = why; return false; }          // v25: every group gets the common size range
"""), 'call')
    src = rep(src, ad("""  function matchRefine(need, capOf){
"""), ad("""  // v139: a group with a rose that lacks a type needs the tiles of the shortest way to a rose of that type (see build/patch_core139.py)
  const rdDist = new Int32Array(N), rdQ = new Int32Array(N);
  function roseDistNeed(need, capOf){
    const FULLK = (1 << K) - 1;
    for(const [rep, mem] of members){
      let m = 0; for(let i = 0; i < mem.length; i++) m |= roseMask[mem[i]];
      if(!m) continue;
      let lack = FULLK & ~m; if(!lack) continue;
      rdDist.fill(-1); let qh = 0, qt = 0;
      for(let i = 0; i < mem.length; i++){ rdDist[mem[i]] = 0; rdQ[qt++] = mem[i]; }
      const best = new Int32Array(K).fill(-1);
      while(qh < qt && lack){
        const t = rdQ[qh++], d = rdDist[t];
        if(d > 0){ const rm = roseMask[t] & lack; if(rm){ for(let q = 0; q < K; q++) if(rm & (1 << q)) best[q] = d; lack &= ~rm; } }
        for(const { e, o } of adjE[t]){ if(e.state === 1 || rdDist[o] >= 0) continue; rdDist[o] = d + 1; rdQ[qt++] = o; }
      }
      let far = 0; for(let q = 0; q < K; q++) if(best[q] > far) far = best[q];
      const lb = mem.length + far;
      if(lb > need.get(rep)){
        if(lb > capOf.get(rep)){ why = roseTag('reach'); markAt(why, mem); return false; }
        need.set(rep, lb);
      }
    }
    return true;
  }
  function matchRefine(need, capOf){
"""), 'function')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
