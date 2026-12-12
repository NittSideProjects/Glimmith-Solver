#!/usr/bin/env python3
"""Core v171 (on v170): "Find all solutions" gives every tiling at once (the author, 12 Dec 2026: "I think the 'find all solutions'
is broken. on this puzzle it finds two solutions very fast without it, but after 5 second with it, canceling it says it finds none").
Since v159 (edge steps) the tilings of the final search are held back until that search ends: with one tiling, the steps that prove
it come first, and the tiling after them. With stopAtTwo off (find all), the search goes on to look for every tiling, which can take
long; a run cancelled before it ends lost every tiling it had found. Now, with stopAtTwo off, each tiling is yielded as soon as it
is found (the edge steps still run when the search ends with exactly one, without yielding it again).
Usage: python3 patch_core171.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v170",
              "// ================= SOLVER CORE (pure, unit-tested separately; v171 = v170 + find all: every tiling of the final search given at once; v170", 'banner')
    src = rep(src, ad("""  for(const ev of finalStage()){
    if(ev.type === 'solution'){ caught.push(ev); continue; }
"""), ad("""  for(const ev of finalStage()){
    if(ev.type === 'solution'){ if(!stopAtTwo) yield ev; caught.push(ev); continue; }       // v171: find all: at once (a cancelled run keeps them)
"""), 'catch')
    src = rep(src, ad("""  if(caught.length !== 1 || cut || openCount() === 0 || (opts.stopScan && opts.stopScan())){ for(const ev of caught) yield ev; return; }
"""), ad("""  if(caught.length !== 1 || cut || openCount() === 0 || (opts.stopScan && opts.stopScan())){ if(stopAtTwo) for(const ev of caught) yield ev; return; }
"""), 'flush')
    src = rep(src, ad("""  yield { type: 'edge-steps', result: res, steps, given, ms: nowMs() - t0s };
  yield caught[0];
"""), ad("""  yield { type: 'edge-steps', result: res, steps, given, ms: nowMs() - t0s };
  if(stopAtTwo) yield caught[0];
"""), 'last')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
