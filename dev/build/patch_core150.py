#!/usr/bin/env python3
"""Core v150: the edge by edge scan stops early when it has proved nothing yet (a cold scan). No deduction changes.

The scan tries each open edge one way in a narrow search (100 ms) and keeps the edge when that search fails. Until v149 it stopped
(besides its 18 s cap) after 60 tests in a row that ran out of time (v71). In the v148 corpus run every scan fell in one of two groups:
the scan proved something in its first few tests (Gemini / Delta walls, small Precision, bank, Bricky: local clues, a wrong guess fails
fast), or none of its 60 tests proved anything (area numbers with Mingling, roses, watchtowers, Loopy, size walls, one 50-tile
piece: clues that only fail once a whole piece is built), and the 6 s it spent were lost before the exhaustive search did the work.
Now, while the scan has not proved a single edge, it stops after opts.scanColdStop (default 12) tests in a row that time out; once
it has proved one, only the old rule (60) applies. 0 turns the new stop off; opts.fullScan ("Ignore edge by edge if exhaustive would be
faster" off) still runs the whole scan. On the 16 corpus puzzles that scan (plus 0956 and 0908v2, which once argued against such a
stop and no longer reach the scan), every verdict is unchanged and the total went from 211 s to 164 s (about 4 to 5 s less on each
cold puzzle, no puzzle slower). The stop only hands the open edges to the exact search sooner, so it cannot change an answer.
Usage: python3 patch_core150.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v149 (V1.1.10)",
              "// ================= SOLVER CORE (pure, unit-tested separately; v150 (V1.1.11) = v149 + a cold scan (nothing proved yet) stops after 12 time-outs in a row; v149 (V1.1.10)", 'banner')
    src = rep(src, ad("""  let scanTimeoutRun = 0;                                                       // v71: narrow tests in a row that timed out
"""), ad("""  let scanTimeoutRun = 0;                                                       // v71: narrow tests in a row that timed out
  let scanHit = false;                                                          // v150: the scan has proved an edge (a narrow test hit a contradiction)
  const scanCold = opts.scanColdStop != null ? +opts.scanColdStop : 12;         // v150: a scan that has proved nothing stops after this many time-outs in a row (0 = off)
"""), 'vars')
    src = rep(src, "scanTimeoutRun >= (opts.scanTimeoutStop || 60)) || (opts.stopScan",
              "scanTimeoutRun >= (opts.scanTimeoutStop || 60)) || (!opts.fullScan && scanCold > 0 && !scanHit && scanTimeoutRun >= scanCold) || (opts.stopScan", 'stopScan')
    src = rep(src, "stats.contradictions++; scanTimeoutRun = 0; }", "stats.contradictions++; scanTimeoutRun = 0; scanHit = true; }", 'hit')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
