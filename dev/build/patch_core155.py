#!/usr/bin/env python3
"""Core v155: the Gemini orientation probe (gemini-iso during deduction) and piece sizes from the board's area (piece-sum).
Gemini-line (v94) and gemini-anchor (v143) are off by default: the probe covers what they found (opts.gemLine / opts.gemAnchor
=== true still turn them on, for tests).

1. gemini-iso. The final search already splits on the orientation of a Gemini pair (v52 gemIsoCases: the 8 isometries times every
   translation that keeps both groups possible; a case says "a tile in A has its image in B, a tile out of A has its image out of B").
   Now, when the probes find nothing more, every case of each Gemini pair (at most opts.gemCaseCap = 120 cases, a pair is tried again
   only once more edges are decided, opts.gemCaseMs = 2000 ms in all) is assumed in turn with propagation only. No case left:
   impossible. An edge that is the same in every case left is decided ('gemini-iso'). One case left: the orientation is forced and
   propagation applies it from then on (forcedIso), so growing one piece grows its twin. On puzzles where two copies of one shape must
   fill most of the board (the author, 4 Dec 2026: "the key is knowing extending one extends all of them, but to figure that the
   solver must know the orientation is forced") the probe finds the forced orientation from 9 to 25 cases.
2. piece-sum. With an exact piece count K the sizes of the pieces add up to the active area T (the author: "when every piece is a
   known size except one then it's decided from the total area. if it's more than one but all of them have a factor in common
   (difference/gemini) that is also findable."). In ensureNeed, after two-piece sizes: groups whose size is known, pairwise
   different pieces (a wall or a forbidden pair between them, or sizes that cannot match), are K' pieces of total S. The U = K - K'
   other pieces share R = T - S; a group different from all of them is in one of those U pieces, so it has at most R - (U-1) * sizeLo
   tiles; with U = 1 exactly R; with U = 2 and a Gemini wall between two such groups R / 2 each, a difference wall N (R - N) / 2 and
   (R + N) / 2; with U > 2 and U such groups linked by Gemini walls into one class, all pairwise different pieces, R / U each.
   Anything else impossible: 'piece-sum'. opts.pieceSum === false turns it off.
opts.gemCaseFirst (tests only): the probe runs before the edge probes of each round, so the fuzzer sees it fire.
Usage: python3 patch_core155.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v154",
              "// ================= SOLVER CORE (pure, unit-tested separately; v155 = v154 + the Gemini orientation probe (every orientation case of a Gemini pair tried during deduction; gemini-line and gemini-anchor off) + piece sizes from the board's area (exact count: known sizes leave the rest to the other pieces); v154", 'banner')
    src = rep(src, "'area-sum', 'bridge-count'", "'area-sum', 'piece-sum', 'bridge-count'", 'tags')
    src = rep(src, ad("""  'two-piece-size': `with two pieces, their sizes add up to the whole board, and no size fits here`,
"""), ad("""  'two-piece-size': `with two pieces, their sizes add up to the whole board, and no size fits here`,
  'piece-sum': `the sizes of all the pieces add up to the whole board, and no size fits here`,
"""), 'why')
    # ---- 2. piece-sum
    src = rep(src, ad("""  const twoSizesOn = () =>"""), ad("""  // ---- v155: piece sizes from the board's area (piece-sum, see build/patch_core155.py) ----
  const psK = (ctx.pieceLo != null && ctx.pieceLo === ctx.pieceHi) ? ctx.pieceLo : null;
  let psEq = null;                                            // [a, b, n]: tiles on both sides of a Gemini (n = 0) or difference wall N
  function pieceSum(need, capOf, dmap){                       // false = impossible (why is set)
    if(psK == null || opts.pieceSum === false) return true;
    if(!psEq){ psEq = []; for(const g of gdAll) if(g.gem) psEq.push([g.a, g.b, 0]); for(const r of tpsRel) if(r.kind === 'diff') psEq.push([r.a, r.b, r.value]); }
    const tag = 'piece-sum', T = activeIds.length;
    const apart = (g, h) => { if(g === h) return false; const d = dmap.get(g); if(d && d.has(h)) return true; return need.get(g) > capOf.get(h) || need.get(h) > capOf.get(g); };
    const fixed = [];
    for(const rep of members.keys()) if(need.get(rep) === capOf.get(rep)) fixed.push(rep);
    fixed.sort((x, y) => capOf.get(y) - capOf.get(x));
    const clique = [];                                        // groups of known size, pairwise different pieces
    for(const g of fixed) if(clique.every(c => apart(g, c))) clique.push(g);
    let R = T; for(const c of clique) R -= capOf.get(c);
    const U = psK - clique.length;
    if(U < 0 || R < 0 || (U === 0 && R !== 0) || (U > 0 && R < U)){ why = tag; return false; }
    if(U === 0) return true;
    const inC = new Set(clique);
    const outside = g => !inC.has(g) && clique.every(c => apart(g, c));
    const set = (g, lo, hi) => {
      const a = Math.max(need.get(g), lo), b = Math.min(capOf.get(g), hi);
      if(a > b){ why = tag; markAt(tag, members.get(g)); return false; }
      need.set(g, a); capOf.set(g, b); return true;
    };
    const lo1 = Math.max(1, ctx.sizeLo || 1);
    for(const g of members.keys()) if(outside(g) && !set(g, 1, R - (U - 1) * lo1)) return false;
    if(U === 1){ for(const g of members.keys()) if(outside(g) && !set(g, R, R)) return false; return true; }
    const gemE = [];                                          // Gemini walls between two groups outside the known pieces
    for(const [a, b, n] of psEq){
      const ga = find(a), gb = find(b);
      if(ga === gb || !outside(ga) || !outside(gb)) continue;
      if(U === 2){                                            // ga and gb are the two pieces left
        const s = (R - n) / 2, t = (R + n) / 2;
        if(s !== Math.floor(s) || s < 1){ why = tag; markAt(tag, members.get(ga).concat(members.get(gb))); return false; }
        if(!set(ga, s, t) || !set(gb, s, t)) return false;
      } else if(n === 0) gemE.push([ga, gb]);
    }
    if(U > 2 && gemE.length >= U - 1){                        // U groups of one size (Gemini walls), all different pieces: R / U each
      const up = new Map(), fr = x => { while(up.has(x)) x = up.get(x); return x; };
      for(const [x, y] of gemE){ const px = fr(x), py = fr(y); if(px !== py) up.set(px, py); }
      const cls = new Map();
      for(const [x, y] of gemE) for(const g of [x, y]){ const k = fr(g); if(!cls.has(k)) cls.set(k, new Set()); cls.get(k).add(g); }
      const linked = (x, y) => gemE.some(([p, q]) => (p === x && q === y) || (p === y && q === x));
      for(const M of cls.values()){
        if(M.size !== U) continue;
        const L = [...M]; let all = true;
        for(let i = 0; i < L.length && all; i++) for(let j = i + 1; j < L.length && all; j++) if(!apart(L[i], L[j]) && !linked(L[i], L[j])) all = false;
        if(!all) continue;
        if(R % U !== 0){ why = tag; markAt(tag, L.flatMap(g => members.get(g))); return false; }
        for(const g of L) if(!set(g, R / U, R / U)) return false;
      }
    }
    return true;
  }
  const twoSizesOn = () =>"""), 'piece-sum fn')
    src = rep(src, ad("""      if(tpsOn() && !twoPieceSizes(need, capOf, dmap)){ failWhy = why; return false; }      // v153
"""), ad("""      if(tpsOn() && !twoPieceSizes(need, capOf, dmap)){ failWhy = why; return false; }      // v153
      if(psK != null && !pieceSum(need, capOf, dmap)){ failWhy = why; return false; }      // v155
"""), 'piece-sum hook')
    # ---- 1. gemini-iso during deduction
    src = rep(src, ad("""  function gemIsoCases(){
    if(ruleMatch || opts.gemIso === false) return null;
    let ge = null;
    for(const g of gdAll) if(g.gem && find(g.a) !== find(g.b)){ ge = g; break; }
    if(!ge) return null;"""), ad("""  const forcedIso = [];                                       // v155: orientations the probe found forced (one case left), applied by propagate
  function gemIsoCases(geIn){                                 // v155: geIn = the Gemini pair to split (default: the first one open)
    if(ruleMatch || opts.gemIso === false) return null;
    let ge = geIn || null;
    if(!ge) for(const g of gdAll) if(g.gem && find(g.a) !== find(g.b)){ ge = g; break; }
    if(!ge) return null;"""), 'gemIsoCases')
    src = rep(src, ad("""        if(gemIso){ const gi = gemIsoStep(dmap); if(gi === null){ failWhy = why; return null; } if(gi.length > 0 || gi.again) return gi; }      // v52
"""), ad("""        if(gemIso){ const gi = gemIsoStep(dmap); if(gi === null){ failWhy = why; return null; } if(gi.length > 0 || gi.again) return gi; }      // v52
        if(forcedIso.length){ const sv = gemIso; try { for(const fi of forcedIso){ gemIso = fi; const gi = gemIsoStep(dmap); if(gi === null){ failWhy = why; return null; } if(gi.length > 0 || gi.again) return gi; } } finally { gemIso = sv; } }      // v155
"""), 'forcedIso in propagate')
    src = rep(src, ad("""  stats.probes = 0; stats.probeDeductions = 0;
  function* probeLoop(){"""), ad("""  stats.probes = 0; stats.probeDeductions = 0;
  // ---- v155: the Gemini orientation probe (gemini-iso, see build/patch_core155.py) ----
  stats.gemCases = 0; stats.gemForced = 0;
  const gcMemo = new Map(); let gcSpent = 0;
  function* gemCaseProbe(){ const tq = nowMs(); try { return yield* gemCaseProbe0(); } finally { gcSpent += nowMs() - tq; } }
  function* gemCaseProbe0(){                                  // 'impossible', true = progress, false = nothing
    if(ruleMatch || opts.gemCaseProbe === false || !gdAll.some(g => g.gem)) return false;
    const CAP = opts.gemCaseCap != null ? +opts.gemCaseCap : 120;
    if(gcSpent > (opts.gemCaseMs != null ? +opts.gemCaseMs : 2000)) return false;
    let nDec = 0; for(const e of spots) if(e.state !== 0) nDec++;
    const seen = new Set();
    for(const g of gdAll){
      if(!g.gem) continue;
      const rA = find(g.a), rB = find(g.b); if(rA === rB) continue;
      const key = rA < rB ? rA + ',' + rB : rB + ',' + rA; if(seen.has(key)) continue; seen.add(key);
      if(gcMemo.get(key) === nDec) continue;                  // tried with these edges already
      gcMemo.set(key, nDec);
      if(forcedIso.some(f => { const a = find(f.a), b = find(f.b); return (a === rA && b === rB) || (a === rB && b === rA); })) continue;
      const cases = gemIsoCases(g);
      if(!cases || cases.length > CAP) continue;
      stats.gemCases += cases.length;
      const surv = [];
      for(const cs of cases){
        const sn = snapFull(); gemIso = cs; inProbe = true; let ok;
        try { ok = propagate() !== null; } finally { inProbe = false; }
        const s = ok ? Uint8Array.from(spots, e => e.state) : null;
        gemIso = null; restoreFull(sn);
        if(ok) surv.push({ cs, s });
      }
      if(surv.length === 0){ why = 'gemini-iso'; markAt('gemini-iso', members.get(rA).concat(members.get(rB))); return 'impossible'; }
      const dec = [];
      spots.forEach((e, i) => { if(e.state !== 0) return; const v = surv[0].s[i]; if(v !== 0 && surv.every(x => x.s[i] === v)) dec.push([e, v === 1 ? 'wall' : 'same']); });
      if(surv.length === 1){ forcedIso.push(surv[0].cs); stats.gemForced++; }
      if(dec.length){
        for(const [e, v] of dec){ if(e.state !== 0) continue; const fine = yield* apply(e, v, 'inference', 'gemini-iso'); if(!fine) return 'impossible'; }
        return true;
      }
      if(surv.length === 1) return true;                      // forced, nothing new yet: propagate applies it from now on
    }
    return false;
  }
  function* probeLoop(){"""), 'gemCaseProbe')
    src = rep(src, ad("""    let progress = true;
    while(progress){
      progress = false;
      const order = spotOrder.filter(e => e.state === 0)"""), ad("""    let progress = true;
    while(progress){
      progress = false;
      if(opts.gemCaseFirst){ const gc = yield* gemCaseProbe(); if(gc === 'impossible') return 'impossible'; if(gc){ progress = true; continue; } }      // v155: tests only
      const order = spotOrder.filter(e => e.state === 0)"""), 'gemCaseFirst')
    src = rep(src, ad("""          progress = true;
          break;
        }
      }
    }
    return null;
  }"""), ad("""          progress = true;
          break;
        }
      }
      if(!progress){ const gc = yield* gemCaseProbe(); if(gc === 'impossible') return 'impossible'; if(gc) progress = true; }      // v155
    }
    return null;
  }"""), 'probeLoop hook')
    # ---- gemini-line and gemini-anchor: only on request
    src = rep(src, "const glOn = glGems.length > 0 && (opts.gemLine === true || (!!ctx.wallyRule && opts.gemLine !== false));",
              "const glOn = glGems.length > 0 && opts.gemLine === true;      // v155: off by default (the Gemini orientation probe covers it)", 'glOn')
    src = rep(src, "const anOn = glGems.length > 0 && opts.gemAnchor !== false;",
              "const anOn = glGems.length > 0 && opts.gemAnchor === true;      // v155: off by default", 'anOn')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
