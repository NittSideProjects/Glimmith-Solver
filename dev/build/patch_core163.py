#!/usr/bin/env python3
"""Core v163 (on v162): "Make unique" (the author, 7 Dec 2026). A new pure function makeUnique(job, set, run) next to the solver:
from a puzzle with several solutions it finds versions with exactly one, by adding, removing or modifying clues of the types the
author allows, each change costing 1 (a move = remove + add = 2; a compass is modified one direction at a time), within a cost limit.
The search code is in make_unique_core163.js (inserted as it is, before the module exports), with its explanation at the top:
  - adds (and compass directions filled in) take their value from a target solution T, so T stays a solution (checked by the full rule
    check: solvePuzzle with every edge pinned) and the known rival solutions whose value differs are ruled out; candidates are ranked
    by the rivals they rule out;
  - modifies of single-valued clues and the puzzle borders are tried as first changes;
  - removes are tried on the unique versions found (harder versions);
  - every candidate is solved for real by deduceSolve with the page's options (up to 2 solutions, set.evalMs per solve).
A fix comes with it (found by the Make unique fuzzer): relStep 'walls' (rule area-rel) read the size domains relPassDom that relbounds
left in the same pass, but a trial run between the two (a nested propagate) replaced them with the trial's own and restore did not
bring them back, so a domain true only in the trial could wall two tiles apart (a puzzle with 53 solutions called unique, since core
v138). snapshot / restore now keep relPassDom, derived and relRaised. Test: tests/solver/test_reldom163.js.
It returns the version with the fewest changes (ties: fewer adds, fewer removes, smaller modifies, found first), the one whose solve
was the fastest and the one whose solve was the slowest. The deduction itself is unchanged.
Usage: python3 patch_core163.py <in.js> <out.js> [indent]"""
import sys, os

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    mu = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'make_unique_core163.js'), encoding='utf8').read()
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v162",
              "// ================= SOLVER CORE (pure, unit-tested separately; v163 = v162 + Make unique (makeUnique: versions of a puzzle with exactly one solution); v162", 'banner')
    # the pass's size domains survive a trial: snapshot / restore keep them (a trial between relbounds and rel left its own domains)
    src = rep(src, "tb: tBx.slice(), td: tsDirty }; }", "tb: tBx.slice(), td: tsDirty, rp: relPassDom, rd: derived, rr: relRaised }; }", 'snapshot')
    src = rep(src, ad("""    if('td' in sn) tsDirty = sn.td;                                                           // v124: a rolled-back trial leaves the pass unchanged
"""), ad("""    if('td' in sn) tsDirty = sn.td;                                                           // v124: a rolled-back trial leaves the pass unchanged
    if('rp' in sn){ relPassDom = sn.rp; derived = sn.rd; relRaised = sn.rr; }                 // v163: and the pass's size domains (a trial's pass replaced them)
"""), 'restore')
    src = rep(src, ad("if(typeof module !== 'undefined'){\n"), ad(mu) + ad("if(typeof module !== 'undefined'){\n"), 'insert')
    src = rep(src, "module.exports = { satNew,", "module.exports = { makeUnique, muApply, muValid, muTiling, muClues, muVal, muSpecial, muDescribe, MU_TYPES, satNew,", 'exports')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
