#!/usr/bin/env python3
"""Core v157: the asked edge (opts.focusTest = { key, ms }). The author's idea (5 Dec 2026): when the solver goes to the exhaustive
search too early, the user taps an edge and the solver looks at that edge alone for a short time. The page runs this as a second,
short job from the position the main run has reached (opts.preAssume / preJoin / preApart, as "Show cases" does), so the main
search goes on meanwhile. After the replay and the first propagation, the job tries the edge both ways with the narrow exhaustive
search (narrow(), the same as the edge by edge scan), at most `ms` in all (default 2000: half for the first side, the rest for the
other), after a probe of each value (the value, the rules, a contradiction: no search). It yields one event, { type: 'focus', key, value, outcome, ms }, then stops:
  value 'wall' | 'same': the other value breaks the rules (outcome 'probe'), has no tiling (outcome 'search'), or the rules decided the edge after the replay ('rules');
  value null: nothing proved in time (outcome 'open'), or the edge is not open ('not-open').
Sound for the same reasons as the probes and the scan: a value is only given when the other one breaks the rules, or an exhaustive search of it found no tiling.
narrow() takes an optional time (ms): with it, the search is timed even when the run counts nodes (opts.testNodes).
Usage: python3 patch_core157.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v156",
              "// ================= SOLVER CORE (pure, unit-tested separately; v157 = v156 + the asked edge (opts.focusTest: one edge tried both ways for a short time, for the page); v156", 'banner')
    src = rep(src, ad("""  function narrow(e, assume){"""), ad("""  function narrow(e, assume, ms){                // v157: ms = a time for this test (the asked edge)"""), 'narrow ms')
    src = rep(src, ad("""                  deadline: testNodes ? null : nowMs() + testMs * share };
      let result = 'contradiction';
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, testNodes ? Math.max(1, Math.round(testNodes * share)) : 0, o)){"""),
              ad("""                  deadline: ms != null ? nowMs() + ms * share : testNodes ? null : nowMs() + testMs * share };
      let result = 'contradiction';
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, (testNodes && ms == null) ? Math.max(1, Math.round(testNodes * share)) : 0, o)){"""), 'narrow deadline')
    src = rep(src, ad("""  for(const cells of completeShapes(activeIds)) yield { type: 'shape', cells, cause: 0 };
"""), ad("""  for(const cells of completeShapes(activeIds)) yield { type: 'shape', cells, cause: 0 };
  if(opts.focusTest){                              // v157: the asked edge (see patch_core157.py)
    const ft = opts.focusTest, fe = edgeByKey.get(ft.key), t0 = nowMs(), total = ft.ms != null ? +ft.ms : 2000;
    if(!fe || !spots.includes(fe)){ yield { type: 'focus', key: ft.key, value: null, outcome: 'not-open', ms: 0 }; return; }
    if(fe.state !== 0){ yield { type: 'focus', key: ft.key, value: fe.state === 1 ? 'wall' : 'same', outcome: 'rules', ms: nowMs() - t0 }; return; }
    for(const assume of ['wall', 'same']){         // the probe first: the value, the rules, a contradiction (no search)
      const sn = snapshot(), ok = assumeOk(fe, assume); restore(sn);
      if(!ok){ yield { type: 'focus', key: ft.key, value: assume === 'wall' ? 'same' : 'wall', outcome: 'probe', ms: nowMs() - t0 }; return; }
    }
    for(const assume of ['wall', 'same']){
      const left = total - (nowMs() - t0), ms = assume === 'wall' ? total / 2 : left;
      if(ms <= 0) break;
      const r = narrow(fe, assume, ms);
      if(r.outcome === 'contradiction'){ yield { type: 'focus', key: ft.key, value: assume === 'wall' ? 'same' : 'wall', outcome: 'search', ms: nowMs() - t0 }; return; }
    }
    yield { type: 'focus', key: ft.key, value: null, outcome: 'open', ms: nowMs() - t0 };
    return;
  }
"""), 'focus test')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
