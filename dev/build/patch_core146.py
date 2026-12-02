#!/usr/bin/env python3
"""Core v146: far joins come last (the author, 3 Dec 2026: "edge by edge is always faster / easier to see, so far away should be last
in the deduction list").

1. In the propagation, a join of two groups that do not touch (tiles far apart known to be one piece: labels, two area numbers,
   the only path, shapes pinned across Gemini walls, ...) waits until no other rule has anything left. A pass first runs every
   block with such joins held back (union() notes them instead of joining); when a pass decides nothing, the joins held back go in
   (with the rule each was found by, so the step names it) and the passes go on. Every held join is a true deduction (its rule
   found it from what is known), so the end of a propagation is the same; only the order changes. A block that runs once per
   propagation (a budget) keeps its joins this way. Not inside probes or the search (their order shows nowhere): opts.farLast
   = false turns it off.
2. The pair probes ("these two far tiles are one piece / two pieces", pairProbeStage, cluePairStage) run after the edge by edge
   scan instead of before it, and the first clue search slice with them (the clue pairs feed it: without them a puzzle of several
   rose types solved in 44 s by v145 was not solved in 300 s). When they decide something and the scan had finished on its own (not stopped by its time cap or by
   the user), the scan runs once more on what is still open.
Usage: python3 patch_core146.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v145 (V1.0.66)",
        "// ================= SOLVER CORE (pure, unit-tested separately; v146 = v145 + far joins last (held back in a pass until nothing else applies; pair probes after the edge by edge scan); v145 (V1.0.66)", 'banner')
    # 1. far joins held back
    src = rep(src, ad("""  let factRec = false; const factLog = [];               // v93: facts about tiles that do not touch (see patch_core93.py)
"""), ad("""  let factRec = false; const factLog = [];               // v93: facts about tiles that do not touch (see patch_core93.py)
  let farGate = false, farPass = false, farHeld = [];    // v146: while farGate, union() holds back joins of groups that do not touch: [a, b, tag];
                                                         // farPass: this pass holds them (each block starts with farGate = farPass; a snapshot, the start of a trial, ends it)
"""), 'gate vars')
    src = rep(src, ad("""    if(ra === rb) return;
    unionGen++;                                                                                                                            // v99
"""), ad("""    if(ra === rb) return;
    if(farGate && !inProbe && !searchLite && Math.abs(a % w - b % w) + Math.abs(((a - a % w) - (b - b % w)) / w) !== 1 && !groupsTouch(ra, rb)){ farHeld.push([a, b, factTag]); return; }   // v146
    unionGen++;                                                                                                                            // v99
"""), 'union')
    src = rep(src, ad("""        let part; try { part = propagateOnce(); } finally { passFrames.pop(); }
"""), ad("""        let part; const gate0 = farGate, pass0 = farPass;
        try {
          farGate = farPass = opts.farLast !== false && !inProbe && !searchLite;                    // v146: the blocks run without far joins
          const g1 = members.size;
          part = propagateOnce();
          // when that pass decided and joined nothing, the far joins it held back go in (the tag each was found with); counted by
          // groups, as a block can ask to go again for a join it was refused, and the probes inside a block join and undo
          if(farGate && farHeld.length && part !== null && part.length === 0 && members.size === g1){
            farGate = farPass = false; const held = farHeld; farHeld = [];
            for(const [a, b, tag] of held){ factTag = tag; try { union(a, b); } finally { factTag = ''; } }
            if(members.size !== g1){ part = []; part.again = true; }
          }
        } finally { passFrames.pop(); farGate = gate0; farPass = pass0; }
"""), 'propagate')
    src = rep(src, "for(const v of must){ const fr = factRec; if(fr) factLog.push([mem[0], members.get(gOf[v - np])[0], 'split-cut', propPos]); factRec = false; union(rep, gOf[v - np]); factRec = fr; }",
        "for(const v of must){ const y = members.get(gOf[v - np])[0];\n" + ind + "              if(farGate && !inProbe && !searchLite && !groupsTouch(find(rep), find(y))){ farHeld.push([mem[0], y, 'split-cut']); continue; }   // v146: held back too\n" + ind + "              const fr = factRec; if(fr) factLog.push([mem[0], y, 'split-cut', propPos]); factRec = false; union(rep, gOf[v - np]); factRec = fr; }", 'split-cut')
    src = rep(src, ad("""      lastBlock = STEP_ORDER[bi];
"""), ad("""      lastBlock = STEP_ORDER[bi]; farGate = farPass;                    // v146
"""), 'block gate')
    src = rep(src, "  function snapshot(){ return {", "  function snapshot(){ farGate = false; return {", 'snapshot')     # v146: a trial joins for real
    src = rep(src, ad("""  function propagate(){
    const all = [], pos0 = propPos;
"""), ad("""  function propagate(){
    const all = [], pos0 = propPos, held0 = farHeld; farHeld = [];          // v146: each call its own held far joins
"""), 'propagate held')
    src = rep(src, ad("""      return all;
    } finally { propPos = pos0; }
"""), ad("""      return all;
    } finally { propPos = pos0; farHeld = held0; }
"""), 'propagate held end')
    # 2. pair probes after the scan
    src = rep(src, ad("""  if(!finalOnly && !ended && opts.pairProbe !== false && !(exactMode === 'edge' && opts.portfolio !== false && !opts.fullScan) && spots.some(e => e.state === 0)){
"""), ad("""  const farLate = opts.farLast !== false;                  // v146: the pair probes run after the edge by edge scan
  if(!farLate && !finalOnly && !ended && opts.pairProbe !== false && !(exactMode === 'edge' && opts.portfolio !== false && !opts.fullScan) && spots.some(e => e.state === 0)){
"""), 'pair early')
    src = rep(src, ad("""    if(tpLate && !ended && opts.pairProbe !== false && spots.some(e => e.state === 0)){ const r = yield* pairProbeStage(); if(r === 'impossible') ended = 'impossible'; }   // v87b
    if(tpLate && !ended && clueOn && spots.some(e => e.state === 0)){ const r = yield* cluePairStage(); if(r === 'impossible') ended = 'impossible'; }   // v92a
"""), ad("""    if(!farLate && tpLate && !ended && opts.pairProbe !== false && spots.some(e => e.state === 0)){ const r = yield* pairProbeStage(); if(r === 'impossible') ended = 'impossible'; }   // v87b
    if(!farLate && tpLate && !ended && clueOn && spots.some(e => e.state === 0)){ const r = yield* cluePairStage(); if(r === 'impossible') ended = 'impossible'; }   // v92a
"""), 'pair late')
    src = rep(src, ad("""    if(tpLate && !ended && clueOn && opts.clueBranch !== false && spots.some(e => e.state === 0)){                                     // v92e: first clue search slice
"""), ad("""    if(!farLate && tpLate && !ended && clueOn && opts.clueBranch !== false && spots.some(e => e.state === 0)){                         // v92e: first clue search slice (v146: after the pair probes)
"""), 'clue slice early')
    src = rep(src, ad("""  scanLoop:
  if(!ended && !finalOnly && !opts.noScan && (opts.scan || exactMode === 'old' || (usePortfolio && slicePlan.scan)) && spots.length > 0){
"""), ad("""  let scanStopped = false;                                  // v146: the scan was stopped (time cap, the user) rather than finished
  const scanOn = !finalOnly && !opts.noScan && (opts.scan || exactMode === 'old' || (usePortfolio && slicePlan.scan)) && spots.length > 0;
  const scanStage = function*(){
  scanLoop:
  if(!ended && scanOn){
"""), 'scan start')
    src = src.replace(ad("""          if(stopScan()) break scanLoop;
"""), ad("""          if(stopScan()){ scanStopped = true; break scanLoop; }
"""), 1)
    src = rep(src, ad("""        if(stopScan()) break scanLoop;
"""), ad("""        if(stopScan()){ scanStopped = true; break scanLoop; }
"""), 'stop 2')
    if src.count(ad("""          if(stopScan()){ scanStopped = true; break scanLoop; }
""")) != 1: raise SystemExit('stop 1')
    src = rep(src, ad("""  stats.scanMs = nowMs() - scanStart;
"""), ad("""  };
  yield* scanStage();
  if(farLate && !ended && !finalOnly && opts.pairProbe !== false && spots.some(e => e.state === 0)){      // v146: the pair probes, after the scan
    const open0 = openCount();
    scanCapAt = Infinity; scanTimeoutRun = 0;              // the scan's own limits do not stop the probes (they ran before it until v145)
    const r = yield* pairProbeStage(); if(r === 'impossible') ended = 'impossible';
    if(!ended && clueOn && spots.some(e => e.state === 0)){ const r2 = yield* cluePairStage(); if(r2 === 'impossible') ended = 'impossible'; }
    if(tpLate && preDone && !ended && clueOn && opts.clueBranch !== false && spots.some(e => e.state === 0)){      // the first clue search slice, which the clue pairs feed
      const first = opts.clueFirstMs != null ? +opts.clueFirstMs : (roseTypeList.length >= 2 ? 40000 : 20000);
      if(first > 0){ const r = yield* runSlice('clue', first); if(r !== 'timeout') return; }
    }
    if(!ended && scanOn && !scanStopped && openCount() < open0 && openCount() > 0) yield* scanStage();     // what they decided can open new edges
  }
  stats.scanMs = nowMs() - scanStart;
"""), 'after scan')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
