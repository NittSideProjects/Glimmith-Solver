#!/usr/bin/env python3
"""Core v152: two sizes. With at most two pieces (two roses of a type, the region limit, a Precision / Minimum that leaves room for two:
palTwoOn), an inequality wall (< or >) splits the board into the bigger piece and the smaller one: every tile on the bigger side of an
inequality is in the bigger piece, every tile on the smaller side in the smaller one (the author, 3 Dec 2026, on a base-game puzzle with
two roses and seven inequality walls). The two-colour union-find of v89 (pal-two, which only ran with palisades / Wally) gets every
group, decided edge and pair known apart, plus "all bigger sides one colour, all smaller sides the other". Then:
  * an open edge whose two tiles are in one colour component is decided (same colour = link, other colour = wall);
  * two groups that end up the same colour are the same piece: a far join (fact 'two-sizes').
Contradictions (a tile on both sides, a wall inside a colour...) make the step fail ('two-sizes'). Equal pieces cannot have a < wall
between them, so "two pieces, one bigger" holds as soon as one inequality wall exists. opts.twoSizes === false turns it off.
Usage: python3 patch_core152.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v151",
              "// ================= SOLVER CORE (pure, unit-tested separately; v152 = v151 + two sizes (two pieces and an inequality wall: bigger sides one piece, smaller sides the other); v151", 'banner')
    src = rep(src, ad("""  'half-turn': `the two pieces are not turned copies of each other`,
"""), ad("""  'half-turn': `the two pieces are not turned copies of each other`,
  'two-sizes': `a tile would have to be in the bigger piece and in the smaller one`,
"""), 'why')
    src = rep(src, "'half-turn', 'apart-cover', 'pal-pair'", "'half-turn', 'apart-cover', 'two-sizes', 'pal-pair'", 'tags')
    src = rep(src, ad("""  // ---- v149: half-turn (see build/patch_core149.py)"""), ad("""  // ---- v152: two sizes (see build/patch_core152.py): two pieces and an inequality wall ----
  const tsIneq = [];                                         // [smaller tile, bigger tile] of every inequality wall between two active tiles
  for(const se of (specialEdges || [])){
    if(se.kind !== 'lt' && se.kind !== 'gt') continue;
    if(!ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    const a = cid(se.c1, se.r1), b = cid(se.c2, se.r2);
    tsIneq.push(se.kind === 'lt' ? [a, b] : [b, a]);
  }
  const twoSizesOn = () => opts.twoSizes !== false && tsIneq.length > 0 && palTwoOn();
  function twoSizesStep(dmap){
    const tag = 'two-sizes';
    for(const id of activeIds){ ppar[id] = id; prel[id] = 0; }
    for(const id of activeIds){ const r = find(id); if(r !== id && !padd(id, r, 0)){ why = tag; return null; } }
    for(const e of edges){ if(e.state === 0) continue; if(!padd(e.a, e.b, e.state === 1 ? 1 : 0)){ why = tag; markAt(tag, [e.a, e.b]); return null; } }
    for(const [ra, set] of dmap) for(const rb of set) if(ra < rb && !padd(ra, rb, 1)){ why = tag; return null; }
    const [s0, b0] = tsIneq[0];
    for(const [s, b] of tsIneq){
      if(!padd(s, b, 1) || !padd(s, s0, 0) || !padd(b, b0, 0)){ why = tag; markAt(tag, [s, b]); return null; }
    }
    const out = [], link = [];
    for(const e of spots){
      if(e.state !== 0) continue;
      const ra = pfind(e.a), pa = pRel, rb = pfind(e.b), pb = pRel;
      if(ra !== rb) continue;
      if(((pa ^ pb) & 1) === 0){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: tag }); }
      else { e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
    }
    for(const e of link) union(e.a, e.b);
    if(out.length) return out;
    const g0 = members.size, h0 = farHeld.length, first = new Map();     // groups of one colour are one piece
    const join = [];
    for(const rep of members.keys()){
      const r = pfind(rep), p = pRel, k = r * 2 + p, f = first.get(k);
      if(f === undefined) first.set(k, rep); else join.push([f, rep]);
    }
    if(join.length){
      factTag = tag; try { for(const [a, b] of join) union(members.has(a) ? members.get(a)[0] : a, members.get(b)[0]); } finally { factTag = ''; }
    }
    if(members.size !== g0 || farHeld.length !== h0) out.again = true;
    return out;
  }
  // ---- v149: half-turn (see build/patch_core149.py)"""), 'step')
    src = rep(src, '"halfturn", "apartcover"]', '"halfturn", "apartcover", "twosizes"]', 'names')
    src = rep(src, ", 29, 43, 44, 30, 33,", ", 29, 43, 44, 45, 30, 33,", 'order')
    src = rep(src, "41, 42, 43, 44] :", "41, 42, 43, 44, 45] :", 'old order')
    src = rep(src, ad("""        case 30: {                                                // bankblock
"""), ad("""        case 45: {                                                // twosizes (v152)
        if(twoSizesOn()){ const tz = twoSizesStep(dmap); if(tz === null){ failWhy = why; return null; } if(tz.length > 0 || tz.again) return tz; }
        } break;
        case 30: {                                                // bankblock
"""), 'case')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
