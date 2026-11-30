#!/usr/bin/env python3
"""Core v141: forced growth and reach name the clue that raised the group's minimum.

v138 (a compass group's minimum counts its tiles) and v139 (roses by distance) raise `need` earlier than before, so the generic
steps fire first: on the campaign about 165 edges went from "Compass: the piece has to go this way" (cmp-wrap) to "Forced growth"
(grow), and about 116 from "Roses: reach" to "Reach". The step text then no longer says which clue asks for the tiles.
v141 keeps, per pass, the source of each group's need when a clue set it (needSrc, the same idea as relRaised for the size-comparing
walls since v26):
    pieceInfo returns src = 'compass' when the compass group bound (v138) is the final need;
    roseDistNeed (v139) sets roseTag('reach') for the groups whose need it is (also when an earlier pass kept it in the tile sizes).
forced growth then tags 'cmp-wrap' for a compass need; a reach failure tags 'cmp-reach' / the rose tag. Same deductions as v140,
only the names.
Usage: python3 patch_core141.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v140 =",
        "// ================= SOLVER CORE (pure, unit-tested separately; v141 = v140 + forced growth and reach name the clue that raised the minimum; v140 =", 'banner')
    # pieceInfo: remember the compass group bound
    src = rep(src, ad("""          if(lb > need) need = lb;
"""), ad("""          if(lb > need){ need = lb; cmpLb = lb; }
"""), 'cmp lb')
    src = rep(src, ad("""      if(opts.compassGroupMin !== false && ids.length > 1){   // v138: the tiles still missing on opposite sides are all new tiles
"""), ad("""      if(opts.compassGroupMin !== false && ids.length > 1){   // v138: the tiles still missing on opposite sides are all new tiles (v141: cmpLb = the bound, for the names)
"""), 'cmp comment')
    src = rep(src, ad("""    let clueTag = '', need0 = need, cap0 = cap;"""), ad("""    let cmpLb = 0;                                       // v141: the compass group bound when it raised need (forced growth / reach name the compass)
    let clueTag = '', need0 = need, cap0 = cap;"""), 'cmpLb decl')
    src = rep(src, ad("""    return { need: nd, cap: cp, mask };
"""), ad("""    return { need: nd, cap: cp, mask, src: cmpLb && nd === cmpLb ? 'compass' : '' };
"""), 'return src')
    # ensureNeed: needSrc per pass
    src = rep(src, ad("""    let need = null, capOf = null, maskOf = null, needBase = null, needOk = 0, exits = null;"""),
                   ad("""    let need = null, capOf = null, maskOf = null, needBase = null, needOk = 0, exits = null, needSrc = null;"""), 'decl')
    src = rep(src, ad("""      need = new Map(); capOf = new Map(); maskOf = new Map();
      if(passFrames.length)"""), ad("""      need = new Map(); capOf = new Map(); maskOf = new Map(); needSrc = new Map();      // v141: needSrc = the clue that set a group's need
      if(passFrames.length)"""), 'init')
    src = rep(src, ad("""        need.set(rep, nd.need); capOf.set(rep, nd.cap); maskOf.set(rep, nd.mask);
"""), ad("""        need.set(rep, nd.need); capOf.set(rep, nd.cap); maskOf.set(rep, nd.mask); if(nd.src) needSrc.set(rep, nd.src);
"""), 'set src')
    src = rep(src, ad("""      if(K > 0 && opts.roseDist !== false && !inProbe && !searchLite && !roseDistNeed(need, capOf)){"""),
                   ad("""      if(K > 0 && opts.roseDist !== false && !inProbe && !searchLite && !roseDistNeed(need, capOf, needSrc)){"""), 'call')
    src = rep(src, ad("""  function roseDistNeed(need, capOf){
"""), ad("""  function roseDistNeed(need, capOf, needSrc){
"""), 'sig')
    src = rep(src, ad("""      if(lb > need.get(rep)){
        if(lb > capOf.get(rep)){ why = roseTag('reach'); markAt(why, mem); return false; }
        need.set(rep, lb);
      }
    }
    return true;
  }
"""), ad("""      if(lb > need.get(rep)){
        if(lb > capOf.get(rep)){ why = roseTag('reach'); markAt(why, mem); return false; }
        need.set(rep, lb);
      }
      if(needSrc && lb > mem.length && lb === need.get(rep)) needSrc.set(rep, roseTag('reach'));   // v141: the rose distance is the need (also when an earlier pass kept it in the tile sizes)
    }
    return true;
  }
"""), 'rose src')
    # forced growth
    src = rep(src, ad("""            return relRaised.has(rep) ? 'area-rel' : 'grow';
"""), ad("""            return relRaised.has(rep) ? 'area-rel' : needSrc.get(rep) === 'compass' ? 'cmp-wrap' : 'grow';      // v141
"""), 'grow')
    # reach
    src = rep(src, ad("""            if(reachWhy !== 'reach' || nd === baseNd) return reachWhy;
"""), ad("""            if(reachWhy === 'reach' && needSrc.has(rep) && !relRaised.has(rep)){ const s = needSrc.get(rep); return s === 'compass' ? 'cmp-reach' : s; }   // v141
            if(reachWhy !== 'reach' || nd === baseNd) return reachWhy;
"""), 'reach')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
