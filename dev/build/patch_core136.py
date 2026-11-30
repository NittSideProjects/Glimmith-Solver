#!/usr/bin/env python3
"""Core v136: compass maximums on every puzzle, and for Match every tile's size range narrows the common size.

1. Compass maximum (compassMaxAt). A compass with known numbers caps the size of its piece, from the board alone:
     * all four numbers known: 1 + n + e + s + w;
     * one number known, e.g. S = 2: the piece has its 2 tiles south of the compass, plus at most every tile of the rows from the
       compass's row up;
     * two or more numbers known, e.g. N = 2 and W = 2: the piece has exactly 2 + 2 tiles in those half-boards (a tile both north and
       west counts in both, so at most 4), plus at most every tile that is neither north nor west of the compass.
   Before v136 this was only worked out for Match, once, to remove common sizes (matchS0). Now pieceInfo caps every group that holds
   a compass with it, so the bound reaches the tile sizes (tLo / tHi), the size walls, reach and the placements on every puzzle.
   A join that would make a compass group bigger than its maximum fails with the tag 'compass' (as the other compass checks there).
2. Match: every piece has the one common size, so a size range or size set known for any tile (tLo / tHi / tSet: what earlier
   passes found for its piece) is a range for every piece. matchPrepare intersects the common sizes with all of them at the start of
   each pass. No size left: contradiction, tag 'match-size'.
Both only add necessary conditions: they can leave fewer possibilities, never remove a real tiling.
Usage: python3 patch_core136.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v135 (V1.0.59)",
        "// ================= SOLVER CORE (pure, unit-tested separately; v136 = v135 + compass maximums on every puzzle, Match takes every tile's size range; v135 (V1.0.59)", 'banner')
    # 1. pieceInfo: the compass maximum caps the group (the minimum loop now runs first; compassPartialOk gets the smaller cap)
    src = rep(src, ad("""    if(hasCompass){
      const xy = ids.map(id => { const x = id % w; return [x, (id - x) / w]; });
      if(!compassPartialOk(ctx, xy, cap)){ why = 'compass'; return null; }
      for(const [x, y] of xy){ const cp = ctx.compasses.get(`${x},${y}`); if(cp) need = Math.max(need, compassMinSize(cp)); }
      if(ids.length > cap || need > cap){ why = 'compass'; return null; }
    }
"""), ad("""    if(hasCompass){
      const xy = ids.map(id => { const x = id % w; return [x, (id - x) / w]; });
      for(const [x, y] of xy){ const cp = ctx.compasses.get(`${x},${y}`); if(cp){ need = Math.max(need, compassMinSize(cp)); if(cmpMaxOn) cap = Math.min(cap, compassMaxAt(x, y, cp)); } }   // v136: + the maximum
      if(!compassPartialOk(ctx, xy, cap)){ why = 'compass'; return null; }
      if(ids.length > cap || need > cap){ why = 'compass'; return null; }
    }
"""), 'pieceInfo compass')
    # the shared maximum (a function declaration: hoisted, pieceInfo is defined above it)
    src = rep(src, ad("""  let matchCompShapes = null;                           // v82: size -> allowed shapes (Map key -> cells) | null
"""), ad("""  let matchCompShapes = null;                           // v82: size -> allowed shapes (Map key -> cells) | null
  // v136: the largest piece a compass allows, from the board alone (was inline in the Match setup, v69b / v82b); memo per tile
  const cmpMaxOn = opts.compassMax !== false && hasCompass && !!ctx.activeRows;
  const cmpMaxMemo = new Map();
  function compassMaxAt(x, y, cp){
    const key = x + ',' + y; let hi = cmpMaxMemo.get(key);
    if(hi !== undefined) return hi;
    hi = Infinity;
    const R = ctx.activeRows, C = ctx.activeCols;
    let t;
    if(cp.n != null && cp.s != null && cp.e != null && cp.w != null) hi = Math.min(hi, 1 + cp.n + cp.s + cp.e + cp.w);
    if(cp.s != null){ t = cp.s; for(let r = 0; r <= y; r++) t += R[r]; hi = Math.min(hi, t); }
    if(cp.n != null){ t = cp.n; for(let r = y; r < R.length; r++) t += R[r]; hi = Math.min(hi, t); }
    if(cp.e != null){ t = cp.e; for(let c = 0; c <= x; c++) t += C[c]; hi = Math.min(hi, t); }
    if(cp.w != null){ t = cp.w; for(let c = x; c < C.length; c++) t += C[c]; hi = Math.min(hi, t); }
    if(opts.matchCompCap !== false){                                          // two or more known sides at once
      const known = ['n', 's', 'e', 'w'].filter(d => cp[d] != null);
      for(let m = 3; m < (1 << known.length); m++){
        if(!(m & (m - 1))) continue;
        const ds = known.filter((d, i) => (m >> i) & 1); let t2 = 0;
        for(const d of ds) t2 += cp[d];
        for(const id of activeIds){ const X = id % w, Y = (id - X) / w;
          if(!ds.some(d => d === 'n' ? Y < y : d === 's' ? Y > y : d === 'w' ? X < x : X > x)) t2++; }
        hi = Math.min(hi, t2);
      }
    }
    cmpMaxMemo.set(key, hi);
    return hi;
  }
"""), 'compassMaxAt')
    # the Match setup uses the shared function (same numbers as before)
    src = rep(src, ad("""        lo = Math.max(lo, compassMinSize(cp));
        let t;
        if(cp.n != null && cp.s != null && cp.e != null && cp.w != null) hi = Math.min(hi, 1 + cp.n + cp.s + cp.e + cp.w);
        if(cp.s != null){ t = cp.s; for(let r = 0; r <= y; r++) t += R[r]; hi = Math.min(hi, t); }
        if(cp.n != null){ t = cp.n; for(let r = y; r < R.length; r++) t += R[r]; hi = Math.min(hi, t); }
        if(cp.e != null){ t = cp.e; for(let c = 0; c <= x; c++) t += C[c]; hi = Math.min(hi, t); }
        if(cp.w != null){ t = cp.w; for(let c = x; c < C.length; c++) t += C[c]; hi = Math.min(hi, t); }
        if(opts.matchCompCap !== false){                                          // v82b: two or more known sides at once
          const known = ['n', 's', 'e', 'w'].filter(d => cp[d] != null);
          for(let m = 3; m < (1 << known.length); m++){
            if(!(m & (m - 1))) continue;
            const ds = known.filter((d, i) => (m >> i) & 1); let t2 = 0;
            for(const d of ds) t2 += cp[d];
            for(const id of activeIds){ const X = id % w, Y = (id - X) / w;
              if(!ds.some(d => d === 'n' ? Y < y : d === 's' ? Y > y : d === 'w' ? X < x : X > x)) t2++; }
            hi = Math.min(hi, t2);
          }
        }
"""), ad("""        lo = Math.max(lo, compassMinSize(cp));
        hi = Math.min(hi, compassMaxAt(x, y, cp));                                // v136: the shared maximum
"""), 'match setup')
    # 2. Match: every tile's size range / set narrows the common size
    src = rep(src, ad("""    let S = (matchRestrict || matchS0).filter(s => s >= big && regs.every(r => r.length % s === 0));
    if(S.length === 0){ why = 'match-size'; return false; }
"""), ad("""    let S = (matchRestrict || matchS0).filter(s => s >= big && regs.every(r => r.length % s === 0));
    if(tsOn && opts.matchTileSizes !== false && S.length){                    // v136: one common size, so every tile's range is everyone's
      let lo = 0, hi = 32767, set = -1;
      for(const id of activeIds){ if(tLo[id] > lo) lo = tLo[id]; if(tHi[id] < hi) hi = tHi[id]; set &= tSet[id]; }
      S = S.filter(s => s >= lo && s <= hi && (set & tsBit(s)) !== 0);
    }
    if(S.length === 0){ why = 'match-size'; return false; }
"""), 'matchPrepare')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
