#!/usr/bin/env python3
"""Core v137: the clue size table. What each tile's clue says about the size of its piece is kept in one place.

Before v137 every clue that bounds the size of a piece had its own lines in pieceInfo (palisades: a minimum from the open sides, a 4
alone, the 3-3 domino; compasses: the exact minimum, and since v136 the maximum), and each place that wanted those bounds (the Match
common size, ...) had to know every clue again. v137 builds, once per solve, a table over the tiles:
    cLo[t] / cHi[t]        the smallest / largest piece the clue on tile t allows (0 / 32767 = nothing known)
    cLoTag[t] / cHiTag[t]  the rule tag of that bound (what the step and "Show example" name when it decides something)
filled by:
    palisade   k open sides -> at least k + 1 tiles; a 4 -> exactly 1; a 3 whose only possible open sides lead to 3s -> at most 2   ('pal-size')
    compass    the exact minimum (compassMinSize) and the maximum from the board (compassMaxAt, v136)                           ('compass')
pieceInfo folds the table over the tiles of the group (one loop, before the shapes, so the shape and bank checks already see the
bound) and fails with the tag of the bound that is broken; the Match common size (matchPrepare) folds it over every tile, as it does
the tile sizes since v136 (a palisade 0 anywhere means every piece has at least 5 tiles).
A new clue that bounds sizes adds one call to clueBound() here; every reader gets it.
Same deductions as v136 apart from which tag a few contradictions carry (a compass minimum is now seen before the shape checks).
compassMaxAt moves up to the table (it was defined in the Match setup, after pieceInfo's first possible use).
Usage: python3 patch_core137.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v136 =",
        "// ================= SOLVER CORE (pure, unit-tested separately; v137 = v136 + the clue size table (palisade / compass size bounds per tile, read by pieceInfo and Match); v136 =", 'banner')
    # move compassMaxAt out of the Match setup
    a = src.index(ad("  // v136: the largest piece a compass allows, from the board alone"))
    b = src.index(ad("    cmpMaxMemo.set(key, hi);\n    return hi;\n  }\n"), a) + len(ad("    cmpMaxMemo.set(key, hi);\n    return hi;\n  }\n"))
    cmpMax = src[a:b]
    src = src[:a] + src[b:]
    # the table, after the palisade setup
    src = rep(src, ad("""  const palOn = palList.length > 0;
"""), ad("""  const palOn = palList.length > 0;
""") + cmpMax + ad("""  // v137: THE CLUE SIZE TABLE (see build/patch_core137.py): per tile, the smallest / largest piece its clue allows, and the tag of that bound
  const cLo = new Int16Array(N), cHi = new Int16Array(N).fill(32767), cLoTag = new Array(N).fill(''), cHiTag = new Array(N).fill('');
  let clueSizeOn = false;
  function clueBound(id, lo, hi, tag){
    if(lo > cLo[id]){ cLo[id] = lo; cLoTag[id] = tag; clueSizeOn = true; }
    if(hi < cHi[id]){ cHi[id] = hi; cHiTag[id] = tag; clueSizeOn = true; }
  }
  if(palMin) for(const id of activeIds){                         // palisade: k open sides -> >= k + 1; a 4 -> 1; the 3-3 domino -> <= 2
    const pm = palMin[id]; if(!pm) continue;
    clueBound(id, pm, pm === 1 ? 1 : (palCap && palCap[id]) ? palCap[id] : 32767, 'pal-size');
  }
  if(hasCompass) for(const [key, cp] of ctx.compasses){          // compass: the exact minimum, the maximum from the board
    const [x, y] = key.split(',').map(Number); if(!ctx.isActive(x, y)) continue;
    clueBound(cid(x, y), compassMinSize(cp), cmpMaxOn ? compassMaxAt(x, y, cp) : 32767, 'compass');
  }
"""), 'table')
    # pieceInfo: the palisade block -> the table
    src = rep(src, ad("""    if(palMin){                                          // v35: a palisade tile with k open sides sits in a piece of >= k + 1 tiles; a 4 is a piece of one
      for(let i = 0; i < ids.length; i++){
        const pm = palMin[ids[i]]; if(!pm) continue;
        if(pm > cap || (pm === 1 && ids.length > 1)){ why = 'pal-size'; return null; }
        if(pm === 1) cap = 1;
        if(pm > need) need = pm;
        if(palCap && palCap[ids[i]]){ const pc2 = palCap[ids[i]]; if(ids.length > pc2 || need > pc2){ why = 'pal-size'; return null; } if(pc2 < cap) cap = pc2; }
      }
    }
"""), ad("""    let clueTag = '', need0 = need, cap0 = cap;          // v137: need / cap before the clue table (a shape failure that only the table causes is the clue's)
    if(clueSizeOn){                                      // v137: the clue size table (palisades, compasses)
      let needTag = '', capTag = '';
      for(let i = 0; i < ids.length; i++){
        const t = ids[i];
        if(cLo[t] > need){ need = cLo[t]; needTag = cLoTag[t]; }
        if(cHi[t] < cap){ cap = cHi[t]; capTag = cHiTag[t]; }
      }
      clueTag = capTag || needTag;
      if(ids.length > cap || need > cap){ why = clueTag; return null; }
    }
"""), 'pieceInfo palisade')
    src = rep(src, ad("""    if(hasCompass){
      const xy = ids.map(id => { const x = id % w; return [x, (id - x) / w]; });
      for(const [x, y] of xy){ const cp = ctx.compasses.get(`${x},${y}`); if(cp){ need = Math.max(need, compassMinSize(cp)); if(cmpMaxOn) cap = Math.min(cap, compassMaxAt(x, y, cp)); } }   // v136: + the maximum
      if(!compassPartialOk(ctx, xy, cap)){ why = 'compass'; return null; }
      if(ids.length > cap || need > cap){ why = 'compass'; return null; }
    }
"""), ad("""    if(hasCompass){                                      // (the minimum and maximum are in the clue size table, v137)
      const xy = ids.map(id => { const x = id % w; return [x, (id - x) / w]; });
      if(!compassPartialOk(ctx, xy, cap)){ why = 'compass'; return null; }
    }
"""), 'pieceInfo compass')
    src = rep(src, ad("""      if(pick < 0){ why = notNow ? 'shape-range' : stamp ? 'shape-fit' : 'bank-fit'; return null; }
"""), ad("""      if(pick < 0){
        if(clueTag){ const lo0 = Math.max(need0, ids.length); for(const s of sizes) if(s >= lo0 && s <= cap0){ why = clueTag; return null; } }   // v137: only the clue's bound breaks it
        why = notNow ? 'shape-range' : stamp ? 'shape-fit' : 'bank-fit'; return null;
      }
"""), 'shapes failure')
    # Match: fold the table with the tile sizes
    src = rep(src, ad("""    if(tsOn && opts.matchTileSizes !== false && S.length){                    // v136: one common size, so every tile's range is everyone's
      let lo = 0, hi = 32767, set = -1;
      for(const id of activeIds){ if(tLo[id] > lo) lo = tLo[id]; if(tHi[id] < hi) hi = tHi[id]; set &= tSet[id]; }
"""), ad("""    if((tsOn || clueSizeOn) && opts.matchTileSizes !== false && S.length){    // v136: one common size, so every tile's range is everyone's (v137: + the clue table)
      let lo = 0, hi = 32767, set = -1;
      for(const id of activeIds){
        if(cLo[id] > lo) lo = cLo[id]; if(cHi[id] < hi) hi = cHi[id];
        if(tsOn){ if(tLo[id] > lo) lo = tLo[id]; if(tHi[id] < hi) hi = tHi[id]; set &= tSet[id]; }
      }
"""), 'matchPrepare')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
