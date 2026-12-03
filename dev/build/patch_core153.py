#!/usr/bin/env python3
"""Core v153: two-piece sizes. When there are exactly two pieces (at most two: palTwoOn; at least two: a drawn wall of any kind), their
sizes add up to the number of tiles T, so the walls that compare sizes pin them (the author, 3 Dec 2026: "a difference wall with two
pieces tells the size of the two pieces exactly, T/2 + or - N/2"):
  * a difference wall N: each piece is (T - N) / 2 or (T + N) / 2 (T - N odd: impossible; N = 0: both T / 2);
  * an inequality wall: the piece on its bigger side has more than T / 2 tiles, the one on its smaller side fewer;
  * a group whose size is known (lowest = highest, e.g. an area number) leaves T - size to the groups known to be the other piece.
These narrow the lowest / highest size of every group in the bounds of each pass (need / capOf), which forced growth, reach, room and
the other size rules read; a group that can no longer have any size fails ('two-piece-size'). opts.twoPieceSize === false turns it off.
Usage: python3 patch_core153.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v152",
              "// ================= SOLVER CORE (pure, unit-tested separately; v153 = v152 + two-piece sizes (two pieces: the walls that compare sizes pin them); v152", 'banner')
    src = rep(src, ad("""  'two-sizes': `a tile would have to be in the bigger piece and in the smaller one`,
"""), ad("""  'two-sizes': `a tile would have to be in the bigger piece and in the smaller one`,
  'two-piece-size': `with two pieces, their sizes add up to the whole board, and no size fits here`,
"""), 'why')
    src = rep(src, "'apart-cover', 'two-sizes', 'pal-pair'", "'apart-cover', 'two-sizes', 'two-piece-size', 'pal-pair'", 'tags')
    src = rep(src, ad("""  const twoSizesOn = () =>"""), ad("""  // ---- v153: two-piece sizes (see build/patch_core153.py) ----
  const tpsRel = [];                                         // { a, b, kind, value } of every size-comparing wall between two active tiles
  for(const se of (specialEdges || [])){
    if(se.kind !== 'lt' && se.kind !== 'gt' && se.kind !== 'diff') continue;
    if(!ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    tpsRel.push({ a: cid(se.c1, se.r1), b: cid(se.c2, se.r2), kind: se.kind, value: se.value || 0 });
  }
  let tpsOnC = null;
  const tpsOn = () => {
    if(tpsOnC === null) tpsOnC = opts.twoPieceSize !== false && activeIds.length >= 2 && palTwoOn() && edges.some(e => e.fixed);
    return tpsOnC;
  };
  function twoPieceSizes(need, capOf, dmap){                 // false = impossible (why is set)
    const tag = 'two-piece-size', T = activeIds.length;
    const ok = new Uint8Array(T + 1); for(let s = 1; s < T; s++) ok[s] = 1;      // the sizes a piece can have
    for(const r of tpsRel){
      if(r.kind !== 'diff') continue;
      const lo = (T - r.value) / 2, hi = (T + r.value) / 2;
      for(let s = 1; s < T; s++) if(s !== lo && s !== hi) ok[s] = 0;
    }
    const clamp = (rep, lo, hi) => {                         // narrow rep to sizes in [lo, hi] that are ok
      let a = Math.max(lo, need.get(rep)), b = Math.min(hi, capOf.get(rep));
      while(a <= b && !ok[a]) a++;
      while(b >= a && !ok[b]) b--;
      if(a > b){ why = tag; markAt(tag, members.get(rep)); return false; }
      need.set(rep, a); capOf.set(rep, b); return true;
    };
    for(const rep of members.keys()) if(!clamp(rep, 1, T - 1)) return false;
    const half = T / 2;
    for(const r of tpsRel){
      if(r.kind === 'diff') continue;
      const [s, b] = r.kind === 'lt' ? [r.a, r.b] : [r.b, r.a];
      if(!clamp(find(b), Math.floor(half) + 1, T - 1)) return false;
      if(!clamp(find(s), 1, Math.ceil(half) - 1)) return false;
    }
    for(let round = 0; round < 2; round++) for(const [rep, set] of dmap){                // the other piece takes what is left
      if(!members.has(rep)) continue;
      const lo = need.get(rep), hi = capOf.get(rep);
      for(const o of set){ if(!members.has(o)) continue; if(!clamp(o, T - hi, T - lo)) return false; }
    }
    return true;
  }
  const twoSizesOn = () =>"""), 'fn')
    src = rep(src, ad("""      if(heteroOn && !heteroStep(need, capOf)){ failWhy = why; return false; }            // v90
"""), ad("""      if(heteroOn && !heteroStep(need, capOf)){ failWhy = why; return false; }            // v90
      if(tpsOn() && !twoPieceSizes(need, capOf, dmap)){ failWhy = why; return false; }      // v153
"""), 'hook')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
