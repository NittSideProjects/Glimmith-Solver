#!/usr/bin/env python3
"""Core v147: every exhaustive search slice is announced: { type: 'search', on: true } when it starts, { type: 'search', on: false,
result } when it ends ('timeout': the slice is over and the deduction goes on; 'done' / 'hard': the solve ends). No deduction changes.

Why: the page's "this might take longer than expected" note is to count only the time in exhaustive search (the author, V1.1.2). With
the default slice plan the first exhaustive slice (2 s) runs before the edge by edge scan, and the core announced the final stage
there; after the slice it was silent until the scan's first test (the probes can take seconds), so the page could not tell the
search from the logic after it. The final stage without slices (no portfolio, Match by SAT) is still announced by the stage event.
Usage: python3 patch_core147.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v146 (V1.1.1)",
              "// ================= SOLVER CORE (pure, unit-tested separately; v147 = v146 + each exhaustive search slice announced ({ type: 'search', on }); v146 (V1.1.1)", 'banner')
    src = rep(src, ad("""  function* runSlice(kind, ms){
    if(kind === 'edge') return yield* runEdgeSlice(ms);
"""), ad("""  function* runSlice(kind, ms){                    // v147: announced to the page (the time in exhaustive search)
    yield { type: 'search', on: true, kind };
    const r = yield* runSlice0(kind, ms);
    yield { type: 'search', on: false, result: r };
    return r;
  }
  function* runSlice0(kind, ms){
    if(kind === 'edge') return yield* runEdgeSlice(ms);
"""), 'runSlice')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
