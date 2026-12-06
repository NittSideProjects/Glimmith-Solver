#!/usr/bin/env python3
"""Core v160: edge steps without the edge by edge scan (the page passes opts.noScan since V1.1.21). A full corpus run with the scan off
(v159) was slower on 37 puzzles, three past 120 s, because the final search's proof could not be reused there and the slow per-edge
fallback ran. Five changes, all in the edge steps (opts.edgeSteps):
  1. The path of the search that ran to its end is used even when a case split sits above it (common size of Match, isometry cases,
     Gemini cases, shape cases). Sound: the search looked at every case and found one tiling, so the other cases have no tiling at
     all, and in the case of the tiling each path edge's other value was searched to the end below the path edges before it.
  2. The final search keeps the slice order the page had with the scan: the first edge slice, the first clue search slice (when the
     clue search is on), then the rest. (Without the scan the clue search came after 31 s of other slices: 1434 needed far longer.)
  3. What the path does not decide: no search again. The final search looked at everything and found exactly one tiling, so every
     open edge is proven to have the tiling's value (the other value has no tiling at all). v159 searched each edge again (a narrow
     search with a growing time limit); that re-proof made Match puzzles (SAT final search, no path) and others slow. Now each open
     edge is one step in the scan's order (nearest a clue first), the rules running again after each. Show cases is unchanged: it
     checks each step again from the position before it.
  4. Match: the first edge slice (2 s) runs before the SAT search, as it did with the scan (the SAT search took 11 s on a puzzle the
     edge slice solves in under 1 s).
  5. After each step the probes look only at the open edges next to what that step decided (opts.esRadius, default 1 tile; a probe
     that decides an edge widens the look around it). v159 probed every open edge and ran the pair probes after each step: about
     1 s per step on some puzzles (40 steps: 40 s). A probe far from the step was already tried before it and failed then; the step
     can still change it, so a few of those edges are now decided by a search step where a probe would have done. opts.esFull: v159.
Usage: python3 patch_core160.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v159",
              "// ================= SOLVER CORE (pure, unit-tested separately; v160 = v159 + edge steps without the scan (the search path under case splits, the clue slice early, no second search per edge, the edge slice before the Match SAT search, the probes near each step); v159", 'banner')
    # 2. slice order
    src = rep(src, ad("""    let post = preDone ? (slicePlan.post.length ? slicePlan.post : []) : slicePlan.pre.concat(slicePlan.post);
"""), ad("""    const esOrder = opts.edgeSteps && !preDone && slicePlan.post.length > 0;      // v160: edge steps keep the order the page had with the scan
    let post = (preDone || esOrder) ? (slicePlan.post.length ? slicePlan.post : []) : slicePlan.pre.concat(slicePlan.post);
"""), 'post')
    src = rep(src, ad("""      post = fin.concat([{ kind: 'clue', ms: 30000 }, { kind: 'edge', ms: 30000 }, { kind: 'clue', ms: 120000 }, { kind: 'edge', ms: 120000 }, { kind: 'clue', ms: Infinity }]);
    }
"""), ad("""      post = fin.concat([{ kind: 'clue', ms: 30000 }, { kind: 'edge', ms: 30000 }, { kind: 'clue', ms: 120000 }, { kind: 'edge', ms: 120000 }, { kind: 'clue', ms: Infinity }]);
    }
    if(esOrder){                                    // v160: the first edge slice, the first clue slice, then the rest
      const first = (clueOn && opts.clueBranch !== false && opts.portfolio !== false) ? (opts.clueFirstMs != null ? +opts.clueFirstMs : (roseTypeList.length >= 2 ? 40000 : 20000)) : 0;
      post = (preRan ? [] : slicePlan.pre).concat(first > 0 ? [{ kind: 'clue', ms: first }] : [], post);
    }
"""), 'post order')
    # 4. the first edge slice before the Match SAT search
    src = rep(src, ad("""  if(ruleMatch && opts.matchSat !== false && matchS0 && matchS0.length){                  // v123: the SAT final search for Match
"""), ad("""  let preRan = false;
  if(opts.edgeSteps && !preDone && usePortfolio && slicePlan.post.length > 0 && ruleMatch && opts.matchSat !== false && matchS0 && matchS0.length){
    preRan = true;                                  // v160: the first edge slice before the SAT search, as the page had with the scan
    for(const sl of slicePlan.pre){ const r = yield* runSlice(sl.kind, sl.ms); if(r !== 'timeout') return; }
  }
  if(ruleMatch && opts.matchSat !== false && matchS0 && matchS0.length){                  // v123: the SAT final search for Match
"""), 'pre before sat')
    # 5. local probes after a step
    src = rep(src, ad("""  function* probeLoop(){
    if(opts.noProbes) return null;                    // v159: tests only (fuzz_steps159: weaker deduction, more work for the edge steps)
"""), ad("""  function* probeLoop(local){
    if(opts.noProbes) return null;                    // v159: tests only (fuzz_steps159: weaker deduction, more work for the edge steps)
    let mark = null, seen = null;
    const grow = () => {                              // v160: local probes: the open edges near the edges decided since the last look
      const fr = [];
      for(const e of spots) if(e.state !== 0 && !seen[e.idx]){ seen[e.idx] = 1; fr.push(e.a, e.b); }
      let lay = fr; for(const t of lay) mark[t] = 1;
      for(let d = 0; d < local.radius; d++){
        const nx = [];
        for(const t of lay) for(const { e: f } of adjE[t]) for(const u of [f.a, f.b]) if(!mark[u]){ mark[u] = 1; nx.push(u); }
        lay = nx;
      }
    };
    if(local){ mark = new Uint8Array(N); seen = local.seen; grow(); }
"""), 'probeLoop local')
    src = rep(src, ad("""      const order = spotOrder.filter(e => e.state === 0).map("""),
              ad("""      if(local) grow();
      const order = spotOrder.filter(e => e.state === 0 && (!local || mark[e.a] || mark[e.b])).map("""), 'probe order')
    src = rep(src, ad("""      if(!progress){ const gc = yield* gemCaseProbe();"""), ad("""      if(!progress && !local){ const gc = yield* gemCaseProbe();"""), 'gem case')
    src = rep(src, ad("""  const deduceAgain = function*(){                  // after a step: the probes, the pair probes
    const pr = yield* probeLoop(); if(pr === 'impossible') return 'impossible';"""), ad("""  const esSeen = new Uint8Array(edges.length);
  for(const e of spots) if(e.state !== 0) esSeen[e.idx] = 1;
  const deduceAgain = function*(){                  // after a step: the probes, the pair probes
    if(!opts.esFull){                               // v160: the probes near what the step decided (opts.esFull: every edge, then the pair probes)
      const pr = yield* probeLoop({ radius: opts.esRadius != null ? +opts.esRadius : 1, seen: esSeen });
      return pr === 'impossible' ? 'impossible' : null;
    }
    const pr = yield* probeLoop(); if(pr === 'impossible') return 'impossible';"""), 'deduceAgain')
    # 1. the path under case splits
    src = rep(src, ad("""  if(doneS && !doneS.box.path.cond && opts.edgeStepsGiven !== false){"""),
              ad("""  if(doneS && opts.edgeStepsGiven !== false){       // v160: also under a case split (the search looked at every case)"""), 'cond')
    # 3. the rest: no search again, the final search proved every edge
    i = src.index(ad("""  stepLoop:
  while(res === 'done' && openCount() > 0){"""))
    j = src.index(ad("""  yield { type: 'edge-steps', result: res, steps, given, ms: nowMs() - t0s };"""))
    src = src[:i] + ad("""  // v160: the rest. The final search looked at everything and found this one tiling, so every open edge has the tiling's value (the
  // other value has no tiling). One edge per step in the scan's order (nearest a clue first), the rules again after each.
  // (v159 searched each edge again: a narrow search with a growing time limit; that is what made some puzzles slow.)
  while(res === 'done' && openCount() > 0){
    let e = null; for(const x of spotOrder) if(x.state === 0){ e = x; break; }
    if(!e) break;
    if(opts.stopScan && opts.stopScan()){ res = 'stopped'; break; }
    steps++;
    const ok = yield* apply(e, witnessValue(e), 'search');
    if(!ok){ res = 'impossible'; break; }
    const r = yield* deduceAgain();
    if(r === 'impossible' || r === 'two'){ res = r; break; }
  }
""") + src[j:]
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
