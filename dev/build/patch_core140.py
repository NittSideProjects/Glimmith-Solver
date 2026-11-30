#!/usr/bin/env python3
"""Core v140: the reach cap for every group where a size maximum is read.

Since v101 a group's size is capped by the tiles it can still reach (reachCount, with its walls and the groups it must stay apart
from), but only for the groups on a size-comparing wall (relEdges), inside the relation step. A plain join never needs it (a join
stays inside what the group reaches), but the rules that compare or share sizes do: Match (the common size: every tile's maximum
is everyone's since v136), Heterogeneous (a size one piece must have is gone for the others), Size Separation / Mingle (the size
domains of touching pieces). v140 runs the reach cap for every group of 2+ tiles when one of those rules is on (relEdges groups
as before), outside the probes and the final search, before the relation bounds; the caps reach the tile sizes (keepSizes).
Usage: python3 patch_core140.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v139 =",
        "// ================= SOLVER CORE (pure, unit-tested separately; v140 = v139 + the reach cap for every group where a maximum is read; v139 =", 'banner')
    src = rep(src, ad("""        if(relOn){
          if(opts.reachCap !== false && (!searchLite || opts.reachCapSearch === true)){   // v101: a piece stays inside the tiles its group can still reach (v126: not in the final search)
            const seen = new Set(), none = new Set();
            for(const re of relEdges) for(const t of [re.a, re.b]){
              const rep = find(t); if(seen.has(rep)) continue; seen.add(rep);
"""), ad("""        if(capAllOn && !inProbe && !searchLite){                 // v140: the reach cap for every group of 2+ tiles (Match / Heterogeneous / Mingle read maximums)
          const none = new Set();
          for(const [rep, mem] of members){
            if(mem.length < 2) continue;
            const cap = capOf.get(rep), lim = Math.min(cap, 24) + 1;
            const n = reachCount(rep, mem, dmap.get(rep) || none, null, lim, cap);
            if(n >= lim) continue;
            if(n < need.get(rep)){ failWhy = 'reach'; markAt(failWhy, mem); return null; }
            capOf.set(rep, n);
          }
        }
        if(relOn){
          if(opts.reachCap !== false && (!searchLite || opts.reachCapSearch === true)){   // v101: a piece stays inside the tiles its group can still reach (v126: not in the final search)
            const seen = new Set(), none = new Set();
            for(const re of relEdges) for(const t of [re.a, re.b]){
              const rep = find(t); if(seen.has(rep)) continue; seen.add(rep);
"""), 'reach cap')
    src = rep(src, ad("""  const mingleModes = [];
"""), ad("""  const mingleModes = [];
  let capAllOn = false;                                  // v140: set below, once the rules are known
"""), 'flag decl')
    src = rep(src, ad("""  const relOn = relEdges.length > 0;
"""), ad("""  const relOn = relEdges.length > 0;
  capAllOn = opts.reachCapAll !== false && opts.reachCap !== false && (ruleMatch || ctx.heteroRule || mingleModes.length > 0);   // v140
"""), 'flag set')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
