#!/usr/bin/env python3
"""Core v149: half-turn. Two congruent pieces that fill a rectangle are turned copies of each other (a half turn about the centre of
the rectangle). This is Theorem 28 of the author's notes on tiling a square with four congruent pieces ("a side result: rectangles cut in
two"): each piece holds two adjacent corners, both boxes are W x h, and every congruence between them that tiles the rectangle is the
180-degree turn (the flip-plus-shift case forces a staircase that is itself symmetric, so the turn works too).

When it applies (checked once, all of it must hold):
  * the active tiles fill their bounding box (no hole, no missing tile), and that box has an even number of tiles;
  * at most two pieces (the count of palTwoOn: Precision / Minimum that leaves room for two, the region limit, two roses of a type);
  * at least two pieces: a drawn wall between two tiles, or the largest allowed size below the number of tiles;
  * the two pieces are congruent: the Match rule, or a Gemini wall (with two pieces it separates exactly those two).
What it decides: with two pieces every tile has one of two colours (the parity union-find of v89, pal-two / wally-two). The turn adds
"a tile and its turned copy have different colours" for every tile. So an edge is a wall exactly when its turned copy is, a group can
never hold a tile and its turned copy, two groups known apart put each one in the piece of the other's turned copy, and the edges between a
tile and its turned copy (at the centre) are walls. Any edge whose two tiles end up in one colour component is decided ('half-turn').
The palisade parities of v89 are added in the same union-find when the puzzle has palisades. opts.halfTurn === false turns it off.
Usage: python3 patch_core149.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v148 (V1.1.9)",
              "// ================= SOLVER CORE (pure, unit-tested separately; v149 = v148 + half-turn (two congruent pieces filling a rectangle are turned copies); v148 (V1.1.9)", 'banner')
    src = rep(src, ad("""  'pal-two': `a palisade is forced to break its wall requirement`,
"""), ad("""  'pal-two': `a palisade is forced to break its wall requirement`,
  'half-turn': `the two pieces are not turned copies of each other`,
"""), 'why')
    src = rep(src, "'pal-count', 'pal-wall', 'pal-link', 'pal-pair'", "'pal-count', 'pal-wall', 'pal-link', 'half-turn', 'pal-pair'", 'tags')
    src = rep(src, ad("""    return [];                                                  // v135: no pal-pair window step
  }
"""), ad("""    return [];                                                  // v135: no pal-pair window step
  }
  // ---- v149: half-turn (see build/patch_core149.py): two congruent pieces filling a rectangle are turned copies of each other ----
  let htRho = null, htChecked = false;
  function htOn(){
    if(htChecked) return htRho !== null;
    htChecked = true;
    if(opts.halfTurn === false || activeIds.length < 2 || activeIds.length % 2 !== 0 || !palTwoOn()) return false;
    let x0 = w, x1 = -1, y0 = h, y1 = -1;
    for(const id of activeIds){ const x = id % w, y = (id - x) / w; if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
    if((x1 - x0 + 1) * (y1 - y0 + 1) !== activeIds.length) return false;                 // not a full rectangle
    let gem = false, wall = false;
    for(const se of (specialEdges || [])) if(se.kind === 'gemini' && ctx.isActive(se.c1, se.r1) && ctx.isActive(se.c2, se.r2)) gem = true;
    for(const e of edges) if(e.fixed){ wall = true; break; }
    if(!(ctx.matchRule || gem)) return false;                                              // congruent pieces
    if(!(wall || gem || ctx.sizeHi < activeIds.length)) return false;                      // at least two pieces
    htRho = new Int32Array(N).fill(-1);
    for(const id of activeIds){ const x = id % w, y = (id - x) / w; htRho[id] = cid(x0 + x1 - x, y0 + y1 - y); }
    return true;
  }
  function halfTurnStep(dmap){
    const tag = 'half-turn';
    for(const id of activeIds){ ppar[id] = id; prel[id] = 0; }
    for(const id of activeIds){ const r = find(id); if(r !== id && !padd(id, r, 0)){ why = tag; markAt(tag, members.get(find(id)) || [id]); return null; } }
    for(const e of edges){ if(e.state === 0) continue; if(!padd(e.a, e.b, e.state === 1 ? 1 : 0)){ why = tag; markAt(tag, [e.a, e.b]); return null; } }
    for(const [ra, set] of dmap) for(const rb of set) if(ra < rb && !padd(ra, rb, 1)){ why = tag; return null; }
    for(const id of activeIds){ const t = htRho[id]; if(id < t && !padd(id, t, 1)){ why = tag; markAt(tag, [id, t]); return null; } }   // a tile and its turned copy: different pieces
    for(const t of palList){
      const ms = palMasksNow(t);
      if(ms.length === 0){ why = t.wally ? 'wally-count' : 'pal-count'; return null; }
      for(let i = 0; i < 4; i++) for(let j = i + 1; j < 4; j++){
        const a = t.sd[i], b = t.sd[j]; if(!a || !b) continue;
        const x = ((ms[0] >> i) ^ (ms[0] >> j)) & 1;
        let same = true; for(const m of ms) if((((m >> i) ^ (m >> j)) & 1) !== x){ same = false; break; }
        if(same && !padd(a.o, b.o, x)){ why = tag; return null; }
      }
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
    return out;
  }
"""), 'step')
    src = rep(src, '"compassplace", "areaplace"]', '"compassplace", "areaplace", "halfturn"]', 'names')
    src = rep(src, ", 29, 30, 33,", ", 29, 43, 30, 33,", 'order')
    src = rep(src, "41, 42] :", "41, 42, 43] :", 'old order')
    src = rep(src, ad("""        case 30: {                                                // bankblock
"""), ad("""        case 43: {                                                // halfturn (v149)
        if(htOn()){ const ht = halfTurnStep(dmap); if(ht === null){ failWhy = why; return null; } if(ht.length > 0) return ht; }
        } break;
        case 30: {                                                // bankblock
"""), 'case')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
