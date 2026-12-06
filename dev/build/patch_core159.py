#!/usr/bin/env python3
"""Core v159: edge steps (opts.edgeSteps). The author's rule (6 Dec 2026, CLAUDE.md "Step by step: every step, never the rest at
once"): the step by step shows every decision; a search may prove one edge as one step ("Checked by search"), then the rules take
over again; it never decides the rest of the puzzle at once, and the exhaustive search is only a last resort.

With opts.edgeSteps:
  - the deduction runs to the end first, as with opts.fullScan: no exhaustive slice before the edge by edge scan, the scan is not cut
    short by its time cap or by its time-outs in a row (fullScan below = opts.fullScan || opts.edgeSteps);
  - the final exact search then runs as before, but its tilings are held back. Not exactly one tiling (none, two or more, the hard
    deadline): they are yielded as before and the run ends (a puzzle that is not unique cannot be decided edge by edge);
  - exactly one tiling S: the edge steps. First the path of the edge search that ended the final search (it looked at everything):
    at each edge on its way down to S it searched the other value to the end and found no tiling, so each such edge is proven
    once the edges above it on the path hold. In path order, each still open edge is one step (apply, source 'search'), then the
    rules again. Not when a case split sits above the path (common size of Match, isometry cases, Gemini cases: the path is
    proven inside that case only). A clue case on the path (clue search: two clues in one piece, or apart) is a fact step
    the same way (clue-join / clue-apart, as the clue pair probes). opts.edgeStepsGiven === false: off (tests). Then, for what is left:
    An open edge is tried with the value S does not have, by a deeper search (narrowDeep:
    the edge search from the deduction's own position plus that value, at most B ms; then the narrow search of the scan at B / 2).
    Which edges: the edge search records the path of its first tiling (the edges it chose on the way down, with their values); the
    other value of each was searched to the end there, so those edges are the likely cheap proofs, and the search counted the nodes
    it spent on that other value (pathCost). The three open edges of that path with the smallest count are tried; when none is
    left, every open edge in the scan's order. B starts at 4 x testMs and grows 4 x after
    a round with nothing proved. The first search that runs dry proves its edge: one step (apply, source 'search'), then the rules
    again (the probes and the pair probes; the scan is not run again: its steps are search steps too), and B starts low again.
    When every edge is decided, S is yielded.
  opts.noProbes (tests only) turns the probes off.
  The edge search keeps its path (a stack of { e, v, on } and clue cases { clue, kind }); at its first tiling it also keeps a copy on
  its box (box.path, with cond = a case split is on), and runEdgeSlice marks a search that ran to its end (SS.done).
  The edge search keeps its path (a stack of { e, v, on }); at its first tiling it marks the stack and copies it (firstPath), and a node
  of that path notes the nodes of its other value (pathCost); nothing else changes in it.
  - opts.stopScan() (the page's skip and cancel) or the hard deadline stop the steps: S is yielded, the rest of the edges stay to
    the search as before.
  An event { type: 'edge-steps', result, steps, ms } closes the stage (tests).
Sound: a step is only made when a search under the other value ran dry (the edge search is the exhaustive final search, from a
position of proven edges; the narrow search is the scan's). The verdict is the final search's, as before. A tiling met by a
step search, or a contradiction after a step, would contradict that verdict: the run then yields what it found (both tilings, or S)
and says so in the edge-steps event (result 'two' / 'impossible'); the fuzzer (fuzz_steps159.js) counts those as errors.
narrow() takes an optional time (ms), as in v157.
Usage: python3 patch_core159.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v158",
              "// ================= SOLVER CORE (pure, unit-tested separately; v159 = v158 + edge steps (opts.edgeSteps: the final search decides one edge per step, then the rules again); v158", 'banner')
    src = rep(src, ad("""  const finalOnly = !!opts.finalOnly;                           // v40: skip probes + scan (comparison of the exact searches)
"""), ad("""  const finalOnly = !!opts.finalOnly;                           // v40: skip probes + scan (comparison of the exact searches)
  const fullScan = !!(opts.fullScan || opts.edgeSteps);         // v159: edge steps run the deduction to the end first
"""), 'fullScan')
    n = src.count('opts.fullScan')
    if n != 8: raise SystemExit(f'opts.fullScan found {n} times')
    src = src.replace('!!(opts.fullScan || opts.edgeSteps)', '@@KEEP@@').replace('opts.fullScan', 'fullScan').replace('@@KEEP@@', '!!(opts.fullScan || opts.edgeSteps)')
    src = rep(src, ad("""    const seenSol = new Set();                                          // v46: a tiling met in two isometry cases counts once
"""), ad("""    const seenSol = new Set();                                          // v46: a tiling met in two isometry cases counts once
    const path = [];                                                    // v159: the edges chosen on the way down (edge steps)
"""), 'path')
    src = rep(src, ad("""      const vals = firstVal === 'wall' ? ['wall', 'same'] : ['same', 'wall'];
      for(const v of vals){
        const sn = snapshot();
"""), ad("""      const vals = firstVal === 'wall' ? ['wall', 'same'] : ['same', 'wall'];
      let onV = null; const cost = {};                                  // v159: the value on the first tiling's path, the nodes of each value
      for(const v of vals){
        const n0 = stats2.nodes;
        const sn = snapshot();
"""), 'path costs')
    src = rep(src, ad("""        focusCell = e.a;
        let r = null;
        if(ok) r = yield* rec(depth + 1);
        restore(sn);
        if(r === 'timeout' || r === 'stop') return r;
      }
      return null;
    }
"""), ad("""        focusCell = e.a;
        let r = null;
        if(ok){ const fr = { e, v, on: false }; path.push(fr); try { r = yield* rec(depth + 1); } finally { path.pop(); } if(fr.on) onV = v; }
        cost[v] = stats2.nodes - n0;
        restore(sn);
        if(r === 'timeout' || r === 'stop') return r;
      }
      if(onV !== null) pathCost.set(e.idx, cost[onV === 'wall' ? 'same' : 'wall']);
      return null;
    }
"""), 'path push')
    src = rep(src, ad("""        if(pieces){ yield { type: 'solution', pieces }; stats2.sols"""),
              ad("""        if(pieces && !firstPath){ for(const fr of path) fr.on = true; firstPath = path.filter(fr => fr.e).map(fr => [fr.e, fr.v]); }     // v159
        if(pieces && box && !box.path) box.path = { frames: path.slice(), cond: !!(matchRestrict || isoCase || isoK || gemIso || matchBase !== matchBase0) };
        if(pieces){ yield { type: 'solution', pieces }; stats2.sols"""), 'first path')
    src = rep(src, ad("""  function* probeLoop(){
"""), ad("""  function* probeLoop(){
    if(opts.noProbes) return null;                    // v159: tests only (fuzz_steps159: weaker deduction, more work for the edge steps)
"""), 'noProbes')
    src = rep(src, ad("""          let r = null;
          if(ok) r = yield* rec(depth + 1);
          restore(sn);
"""), ad("""          let r = null;
          if(ok){ path.push({ clue: [cp.a, cp.b], kind }); try { r = yield* rec(depth + 1); } finally { path.pop(); } }     // v159
          restore(sn);
"""), 'clue frame')
    src = rep(src, ad("""        if(nx.done){ edgeFinished = true; return 'done'; }"""), ad("""        if(nx.done){ edgeFinished = true; SS.done = true; return 'done'; }          // v159: this search looked at everything"""), 'search done')
    src = rep(src, ad("""  let edgeStats = null;
"""), ad("""  let edgeStats = null;
  let firstPath = null;                             // v159: the edge search's path to its first tiling
  const pathCost = new Map();                        // v159: edge idx -> nodes the search spent on the other value of a path edge
"""), 'firstPath')
    src = rep(src, ad("""  function narrow(e, assume){"""), ad("""  function narrow(e, assume, ms){                // v159: ms = a time for this test (edge steps)"""), 'narrow ms')
    src = rep(src, ad("""                  deadline: testNodes ? null : nowMs() + testMs * share };
      let result = 'contradiction';
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, testNodes ? Math.max(1, Math.round(testNodes * share)) : 0, o)){"""),
              ad("""                  deadline: ms != null ? nowMs() + ms * share : testNodes ? null : nowMs() + testMs * share };
      let result = 'contradiction';
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, (testNodes && ms == null) ? Math.max(1, Math.round(testNodes * share)) : 0, o)){"""), 'narrow deadline')
    # the pair probes after the scan become a function (the edge steps run them again)
    src = rep(src, ad("""  if(farLate && !ended && !finalOnly && opts.pairProbe !== false && spots.some(e => e.state === 0)){      // v146: the pair probes, after the scan
"""), ad("""  const lateStage = function*(){                    // v159: a function (the edge steps run it again)
  if(farLate && !ended && !finalOnly && opts.pairProbe !== false && spots.some(e => e.state === 0)){      // v146: the pair probes, after the scan
"""), 'late stage open')
    src = rep(src, ad("""    if(!ended && scanOn && !scanStopped && openCount() < open0 && openCount() > 0) yield* scanStage();     // what they decided can open new edges
  }
  stats.scanMs = nowMs() - scanStart;
"""), ad("""    if(!ended && scanOn && !scanStopped && openCount() < open0 && openCount() > 0) yield* scanStage();     // what they decided can open new edges
  }
  };
  yield* lateStage();
  stats.scanMs = nowMs() - scanStart;
"""), 'late stage close')
    src = rep(src, ad("""  // ---- final stage: the exact solver on the half-solved puzzle ----
  const finalWalls = new Set(), finalLinks = [];
"""), ad("""  // ---- final stage: the exact solver on the half-solved puzzle ----
  const finalStage = function*(){                   // v159: a function (the edge steps hold its tilings back)
  const finalWalls = new Set(), finalLinks = [];
"""), 'final open')
    src = rep(src, ad("""  else yield* solvePuzzle(w, h, ctx, specialEdges, finalBudget, { extraWalls: finalWalls, links: finalLinks });
}
"""), ad("""  else yield* solvePuzzle(w, h, ctx, specialEdges, finalBudget, { extraWalls: finalWalls, links: finalLinks });
  };
  if(!opts.edgeSteps || finalOnly){ yield* finalStage(); return; }
  // ---- v159: edge steps (see patch_core159.py) ----
  const caught = []; let cut = false;
  for(const ev of finalStage()){
    if(ev.type === 'solution'){ caught.push(ev); continue; }
    if(ev.type === 'timeout' || ev.type === 'budget-exceeded') cut = true;
    yield ev;
  }
  if(caught.length !== 1 || cut || openCount() === 0 || (opts.stopScan && opts.stopScan())){ for(const ev of caught) yield ev; return; }
  setWitness(caught[0].pieces);
  const hard = opts.deadline != null ? opts.deadline : Infinity, t0s = nowMs();
  function narrowDeep(e, assume, ms){               // the edge search from the position reached plus one value, at most ms
    const t0 = nowMs(), sn = snapFull();
    let outcome = 'contradiction', pieces = null;
    try {
      e.state = assume === 'wall' ? 1 : 2; if(assume === 'same') union(e.a, e.b);
      let ok; inProbe = true; try { ok = propagate() !== null; } finally { inProbe = false; }
      if(ok){
        const gen = edgeSearch(Math.min(hard, t0 + ms), null, false);
        try {
          for(const ev of gen){
            if(ev.type === 'solution'){ outcome = 'solution'; pieces = ev.pieces; break; }
            if(ev.type === 'timeout'){ outcome = 'timeout'; break; }
          }
        } finally { gen.return(); }
      }
    } finally { restoreFull(sn); }
    return { outcome, pieces, ms: nowMs() - t0 };
  }
  const deduceAgain = function*(){                  // after a step: the probes, the pair probes
    const pr = yield* probeLoop(); if(pr === 'impossible') return 'impossible';
    ended = null; scanStopped = false; scanTimeoutRun = 0;
    yield* lateStage();
    return ended;
  };
  let level = 1, steps = 0, res = 'done', given = 0;
  // the path of the search that looked at everything: each of its edges is proven by that search (the other value had no tiling, below
  // the edges before it on the path), so they are steps in path order, the rules in between. A case split above the path (common size,
  // isometry case) or a clue case the position does not hold yet ends it.
  const doneS = [plainSearch, clueSearch].find(x => x.done && x.box && x.box.path);
  if(doneS && !doneS.box.path.cond && opts.edgeStepsGiven !== false){
    for(const fr of doneS.box.path.frames){
      if(openCount() === 0) break;
      if(opts.stopScan && opts.stopScan()){ res = 'stopped'; break; }
      if(fr.clue){                                  // a clue case on the path: the other case had no tiling, a fact step
        const [a, b] = fr.clue, ra = find(a), rb = find(b);
        if(fr.kind === 'join' ? ra === rb : forbidden.some(([x, y]) => { const fx = find(x), fy = find(y); return (fx === ra && fy === rb) || (fx === rb && fy === ra); })) continue;
        if(fr.kind === 'join' ? ra === rb || witness.pieceOf[a] !== witness.pieceOf[b] : ra === rb || witness.pieceOf[a] === witness.pieceOf[b]) break;
        steps++; given++;
        const ok = yield* applyFact(fr.kind, a, b, fr.kind === 'join' ? 'clue-join' : 'clue-apart');
        if(!ok){ res = 'impossible'; break; }
        const r = yield* deduceAgain();
        if(r === 'impossible' || r === 'two'){ res = r; break; }
        continue;
      }
      const e = fr.e;
      if(e.state !== 0){ if((e.state === 1 ? 'wall' : 'same') === fr.v) continue; break; }
      if(witnessValue(e) !== fr.v) break;
      steps++; given++;
      const ok = yield* apply(e, fr.v, 'search');
      if(!ok){ res = 'impossible'; break; }
      const r = yield* deduceAgain();
      if(r === 'impossible' || r === 'two'){ res = r; break; }
    }
  }
  stepLoop:
  while(res === 'done' && openCount() > 0){
    const pc = e => pathCost.has(e.idx) ? pathCost.get(e.idx) : Infinity;
    const pathOpen = firstPath ? firstPath.filter(([e, v]) => e.state === 0 && witnessValue(e) === v).map(x => x[0]).sort((a, b) => pc(a) - pc(b)) : [];
    const list = pathOpen.length ? pathOpen.slice(0, 3) : spotOrder;
    const B = testMs * Math.pow(4, level);
    let hit = false;
    for(let k = 0; k < list.length; k++){
      const e = list[k];
      if(e.state !== 0) continue;
      if(opts.stopScan && opts.stopScan()){ res = 'stopped'; break stepLoop; }
      if(nowMs() > hard){ res = 'hard'; break stepLoop; }
      const want = witnessValue(e), assume = want === 'wall' ? 'same' : 'wall';
      const c = counts();
      yield { type: 'testing', spot: spotView(e), assume, index: k, open: c.open, walls: c.walls, links: c.links, deep: B };
      yield { type: 'search', on: true, kind: 'step' };
      let r = narrowDeep(e, assume, B);
      if(r.outcome === 'timeout'){ const r2 = narrow(e, assume, B / 2); if(r2.outcome !== 'timeout') r = r2; }
      yield { type: 'search', on: false, result: r.outcome };
      stats.tests++;
      if(r.outcome === 'contradiction') stats.contradictions++; else if(r.outcome === 'timeout') stats.timeouts++; else stats.solutionsSeen++;
      yield { type: 'tested', spot: spotView(e), assume, outcome: r.outcome, ms: r.ms, deep: B };
      if(r.outcome === 'solution'){ twoSolutions = [witness.pieces, r.pieces]; res = 'two'; break stepLoop; }
      if(r.outcome === 'contradiction'){
        steps++;
        const ok = yield* apply(e, want, 'search');
        if(!ok){ res = 'impossible'; break stepLoop; }
        hit = true; break;
      }
    }
    if(!hit){ level++; continue; }
    level = 1;
    const r = yield* deduceAgain();
    if(r === 'impossible' || r === 'two'){ res = r; break; }
    if(scanStopped && opts.stopScan && opts.stopScan()){ res = 'stopped'; break; }
  }
  yield { type: 'edge-steps', result: res, steps, given, ms: nowMs() - t0s };
  yield caught[0];
  if(res === 'two') yield { type: 'solution', pieces: twoSolutions[1] };
}
"""), 'edge steps')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
