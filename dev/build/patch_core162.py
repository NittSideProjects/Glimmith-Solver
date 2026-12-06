#!/usr/bin/env python3
"""Core v162 (on v160; v161 was the rose passage experiment, never released): two changes for Match with two pieces, from base-game
0960 (13.6 s, 45 of its decisions by search; the author, 6 Dec 2026).

1. The two-piece DP moves from the deduction to the final search (opts.edgeSteps). The DP (v78) lists every way to split the board
   in two connected parts and, when one way is left, decided every edge at once: an exhaustive search before the deduction has ended,
   and the whole puzzle in one step, against the author's rule (CLAUDE.md, "Step by step"). It used to run after the first edge search
   slice, which solves most of these puzzles first; with the edge steps it ran at once, and on 0960 it spent its 8 s limit without an
   answer (it knows nothing of Match, and with no clues there are far too many splits). Now it runs first in the final search, once
   the deduction has nothing left: no split left = no tiling; one split left = checked by the full rule checker (solvePuzzle, every
   edge pinned) and given as the tiling, whose edges then come back one per step (the edge steps of v159/v160); else (or over its
   limit) the usual final search. On base-game 1138 (area numbers and watchtowers, two pieces) it finds the split in 3 s where the
   edge and clue searches need 64 s. (opts.twoPiece === true: the v160 behaviour.)

2. The Match orientation probe ('match-iso', as in the final search since v46, now in the deduction). With Match and exactly two
   pieces (one common size, half of the board), the second piece is the first one turned, mirrored and moved: one isometry of the
   plane maps piece A onto piece B. isoCases() lists the isometries the board allows (tiles that the map sends off the board or onto a
   hole are A; following the map from them, the tiles alternate A, B, A, ...: chains of odd length are impossible), each with the
   tiles it labels A or B and the pairs of edges it maps onto each other. The probe tries every case like a trial (labels joined,
   A and B apart, mapped edges equal, the rules run), drops the cases that break, and decides the edges every case left agrees on
   (rule 'match-iso': "every way the copy can sit gives this"). No case left: impossible. It runs with the Gemini case probe, when
   the probes have nothing left, once for each new count of decided edges, within opts.matchCaseMs (3 s per solve) and
   opts.matchCaseCap cases (200). opts.matchCaseProbe === false turns it off; opts.matchCaseFirst (tests only) runs it before the
   probes, so the fuzzer sees it decide more.
Usage: python3 patch_core162.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v160",
              "// ================= SOLVER CORE (pure, unit-tested separately; v162 = v160 + two pieces: the two-piece DP in the final search (not the deduction), the Match orientation probe in the deduction (match-iso); v160", 'banner')
    # 1. no two-piece DP with edge steps
    src = rep(src, ad("""    if(finalOnly || opts.twoPiece === false || !spots.some(e => e.state === 0) || !twoPieceK2()) return null;"""),
              ad("""    if(finalOnly || opts.twoPiece === false || (opts.edgeSteps && opts.twoPiece !== true) || !spots.some(e => e.state === 0) || !twoPieceK2()) return null;      // v162: not in the step by step"""), 'two-piece')
    src = rep(src, ad("""  if(!finalAnnounced) yield { type: 'stage', stage: 'final', stats: Object.assign({}, stats), counts: counts() };
"""), ad("""  if(!finalAnnounced) yield { type: 'stage', stage: 'final', stats: Object.assign({}, stats), counts: counts() };
  if(opts.edgeSteps && opts.twoPiece !== false && opts.twoPiece !== true && spots.some(e => e.state === 0) && twoPieceK2()){      // v162: the two-piece DP as a final search
    const tp = twoPieceDP();
    if(opts.onTwoPiece) opts.onTwoPiece(tp ? tp.sols : null);                 // tests only
    if(tp && tp.sols === 0) return;                                           // no split at all: no tiling
    if(tp && tp.sols === 1){
      const W = new Set(), links = [];
      for(const e of edges){ if(e.fixed || tp.col[e.a] !== tp.col[e.b]) W.add(e.key); else links.push([e.c1, e.r1, e.c2, e.r2]); }
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, 0, { extraWalls: W, links })) if(ev.type === 'solution'){ yield ev; return; }
      return;                                                                 // the one split breaks a rule the DP does not check: no tiling
    }
  }
"""), 'two-piece final')
    # 2. the orientation probe
    src = rep(src, ad("""  function* gemCaseProbe(){ const tq = nowMs(); try { return yield* gemCaseProbe0(); } finally { gcSpent += nowMs() - tq; } }
"""), ad("""  function* gemCaseProbe(){ const tq = nowMs(); try { return yield* gemCaseProbe0(); } finally { gcSpent += nowMs() - tq; } }
  // v162: Match with two pieces: try every isometry the board allows from piece A onto piece B (see patch_core162.py)
  let mcSpent = 0, mcLast = -1, mcCases = null;
  function* matchCaseProbe(){ const tq = nowMs(); try { return yield* matchCaseProbe0(); } finally { mcSpent += nowMs() - tq; } }
  function* matchCaseProbe0(){                                // 'impossible', true = progress, false = nothing
    if(!ruleMatch || opts.matchCaseProbe === false || isoCase || opts.matchIso === false) return false;
    if(!(matchS0 && matchS0.length === 1 && ctx.totalActive === 2 * matchS0[0])) return false;
    if(mcSpent > (opts.matchCaseMs != null ? +opts.matchCaseMs : 3000)) return false;
    let nDec = 0; for(const e of spots) if(e.state !== 0) nDec++;
    if(mcLast === nDec) return false;                         // tried with these edges already
    mcLast = nDec;
    if(!mcCases) mcCases = isoCases();
    if(mcCases.length > (opts.matchCaseCap != null ? +opts.matchCaseCap : 200)) return false;
    const surv = [];
    for(const cs of mcCases){
      const sn = snapFull(), sMR = matchRestrict; let ok = true;
      inProbe = true;
      try {
        const A = [], Bq = [];
        for(const id of activeIds){ if(cs.lab[id] === 1) A.push(id); else if(cs.lab[id] === 2) Bq.push(id); }
        for(let i = 1; i < A.length; i++) union(A[0], A[i]);
        for(let i = 1; i < Bq.length; i++) union(Bq[0], Bq[i]);
        if(A.length && Bq.length){ if(find(A[0]) === find(Bq[0])) ok = false; else forbidden.push([A[0], Bq[0], 'match-iso']); }
        if(ok){ isoCase = cs; matchRestrict = [matchS0[0]]; ok = propagate() !== null; }
      } finally { inProbe = false; isoCase = null; matchRestrict = sMR; }
      const s = ok ? Uint8Array.from(spots, e => e.state) : null;
      restoreFull(sn);
      if(ok) surv.push(s);
    }
    if(surv.length === 0){ why = 'match-iso'; return 'impossible'; }
    const dec = [];
    spots.forEach((e, i) => { if(e.state !== 0) return; const v = surv[0][i]; if(v !== 0 && surv.every(x => x[i] === v)) dec.push([e, v === 1 ? 'wall' : 'same']); });
    if(!dec.length) return false;
    for(const [e, v] of dec){ if(e.state !== 0) continue; const fine = yield* apply(e, v, 'inference', 'match-iso'); if(!fine) return 'impossible'; }
    return true;
  }
"""), 'probe')
    src = rep(src, ad("""      if(opts.gemCaseFirst){ const gc = yield* gemCaseProbe(); if(gc === 'impossible') return 'impossible'; if(gc){ progress = true; continue; } }      // v155: tests only
"""), ad("""      if(opts.gemCaseFirst){ const gc = yield* gemCaseProbe(); if(gc === 'impossible') return 'impossible'; if(gc){ progress = true; continue; } }      // v155: tests only
      if(opts.matchCaseFirst){ const mc = yield* matchCaseProbe(); if(mc === 'impossible') return 'impossible'; if(mc){ progress = true; continue; } }      // v162: tests only
"""), 'first')
    src = rep(src, ad("""      if(!progress && !local){ const gc = yield* gemCaseProbe(); if(gc === 'impossible') return 'impossible'; if(gc) progress = true; }      // v155
"""), ad("""      if(!progress && !local){ const gc = yield* gemCaseProbe(); if(gc === 'impossible') return 'impossible'; if(gc) progress = true; }      // v155
      if(!progress && !local){ const mc = yield* matchCaseProbe(); if(mc === 'impossible') return 'impossible'; if(mc) progress = true; }      // v162
"""), 'call')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
