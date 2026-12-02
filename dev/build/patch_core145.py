#!/usr/bin/env python3
"""Core v145: three answers of the author on the rewrite list (3 Dec 2026).

1. Gemini / Delta placements are named for the wall that decided them (his choice (b) on T0722). gemini-place narrows the
   placements of the groups on both sides of every Gemini wall (same shape: only shapes both sides can have) and every Delta wall
   (different shapes: a side left with one shape takes it from the other). The groups whose list only Delta walls narrowed now give
   their decisions the tag 'delta-place' (a failure across a Delta wall too); Gemini, or both, stay 'gemini-place'.
2. Heterogeneous: "never three walls at a corner" goes (his answer on T0943 / T0944): with every size different, two possible sizes
   mean at most two pieces, and the two-piece logic already covers the corners. Tested before removal (see the release notes).
3. Solitude: the count reason (T0348) is split into the two texts he wrote: a tile with two symbols, or more symbols than pieces,
   is 'solitude-pair' (two symbols in one piece); fewer symbols than pieces is 'solitude-grow' (a piece with no symbol). The
   'solitude-count' reason text goes (never used any more).
Usage: python3 patch_core145.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v144 (V1.0.65)",
        "// ================= SOLVER CORE (pure, unit-tested separately; v145 = v144 + delta-place (placements across Delta walls named apart), no Heterogeneous corner step, the Solitude count reason split in two; v144 (V1.0.65)", 'banner')
    # 1. delta-place
    src = rep(src, ad("""    let changed = true, rounds = 0;
    const shrunk = new Set();
"""), ad("""    let changed = true, rounds = 0;
    const shrunk = new Set(), byGem = new Set();                 // v145: byGem = groups a Gemini wall narrowed (the others: Delta only)
"""), 'shrunk')
    src = rep(src, ad("""        if(!LA.length || !LB.length){ why = 'gemini-place'; return null; }
"""), ad("""        if(!LA.length || !LB.length){ why = g.gem ? 'gemini-place' : 'delta-place'; return null; }
"""), 'fail 1')
    src = rep(src, ad("""        if(!NA.length || !NB.length){ why = 'gemini-place'; return null; }
        if(NA.length !== LA.length){ lists.set(ra, NA); shrunk.add(ra); changed = true; }
        if(NB.length !== LB.length){ lists.set(rb, NB); shrunk.add(rb); changed = true; }
"""), ad("""        if(!NA.length || !NB.length){ why = g.gem ? 'gemini-place' : 'delta-place'; return null; }
        if(NA.length !== LA.length){ lists.set(ra, NA); shrunk.add(ra); if(g.gem) byGem.add(ra); changed = true; }
        if(NB.length !== LB.length){ lists.set(rb, NB); shrunk.add(rb); if(g.gem) byGem.add(rb); changed = true; }
"""), 'fail 2')
    src = rep(src, ad("""      placeDecide(V, 'gemini-place', out, -1, link);      // v109
"""), ad("""      placeDecide(V, byGem.has(r) ? 'gemini-place' : 'delta-place', out, -1, link);      // v109; v145: named for the wall
"""), 'decide')
    src = rep(src, "'gemini-place', 'region-merge',", "'gemini-place', 'delta-place', 'region-merge',", 'RULE_TAGS')
    src = rep(src, "'gemini-place': ['place', 'gemini'],", "'gemini-place': ['place', 'gemini'], 'delta-place': ['place', 'delta'],", 'RULE_FAMILY')
    a = src.index(ind + "  'gemini-place': "); b = src.index('\n', a)
    line = src[a:b]
    src = src[:b + 1] + line.replace("'gemini-place': ", "'delta-place': ", 1) + '\n' + src[b + 1:]      # the same reason text
    # 2. no Heterogeneous corner step
    src = rep(src, ad("""    // exactly two values: no corner where three walls meet (three pieces that all touch each other need three values)
    if(U.count === 2){
"""), ad("""    // exactly two values: no corner where three walls meet (three pieces that all touch each other need three values)
    if(U.count === 2 && !(heteroAlias && area)){              // v145: not for Heterogeneous (two sizes = two pieces at most: covered)
"""), 'hetero corner')
    # 3. Solitude count -> pair / grow
    src = rep(src, ad("""    if(solDouble){ failWhy = 'solitude-count'; return null; }
"""), ad("""    if(solDouble){ failWhy = 'solitude-pair'; return null; }                          // v145: two symbols on one tile = two in one piece
"""), 'solDouble')
    src = rep(src, "failWhy = (solBit >= 0 && realBalanced) ? 'solitude-count' : roseTag('count'); return null;",
                   "failWhy = (solBit >= 0 && realBalanced) ? (roseCount[solBit] > roseCount[0] ? 'solitude-pair' : 'solitude-grow') : roseTag('count'); return null;   // v145", 'unbalanced')
    a = src.index(ind + "  'solitude-count': "); b = src.index('\n', a) + 1
    src = src[:a] + src[b:]
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
