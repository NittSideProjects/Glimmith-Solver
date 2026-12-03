#!/usr/bin/env python3
"""Core v148: the edge by edge scan's time cap counts from the last decision, not from the start of the scan. No deduction changes.

Before (v40 to v147), with "Ignore edge by edge if exhaustive would be faster" on (the default; opts.fullScan off), the scan stopped
18 s after it started (the s18 of the slice plan), however well it was going, and the exhaustive search took the rest. A puzzle that
the logic solves at a steady pace but in a bit more than 18 s (the author's Precision 4 + Mingling puzzle: 236 edges, a decision at
least every 2 s, about 16 s of scan here, more on a slower machine) was cut off with a hundred edges open and handed to the brute
force, which then took longer than the logic would have, and the step by step ended in a search instead of reasons.
Now the cap is the time since the scan's last decision (or its start): the scan stops when it has gone 18 s without deciding an edge,
which is when it is stuck. A scan that decides nothing stops at the same time as before. The other stop (60 narrow tests in a row
that time out, v71) is unchanged, as are the exhaustive slices before the scan (e2: a puzzle the search solves in 2 s never pays for
the scan). opts.scanCap === 'total' gives the old cap back.
Usage: python3 patch_core148.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v147 (V1.1.2)",
              "// ================= SOLVER CORE (pure, unit-tested separately; v148 = v147 + the scan's time cap counts from its last decision; v147 (V1.1.2)", 'banner')
    src = rep(src, ad("""  const stopScan = () => nowMs() > scanCapAt ||"""),
              ad("""  let scanCapMs = 0, scanDecided = -1;                                           // v148: the cap counts from the scan's last decision
  const scanCapNow = () => {
    if(scanCapMs > 0 && opts.scanCap !== 'total'){
      let n = 0; for(const e of spots) if(e.state !== 0) n++;
      if(n !== scanDecided){ scanDecided = n; scanCapAt = nowMs() + scanCapMs; }
    }
    return scanCapAt;
  };
  const stopScan = () => nowMs() > scanCapNow() ||"""), 'stopScan')
    src = rep(src, ad("""    if(exactMode === 'edge' && !opts.fullScan) scanCapAt = nowMs() + slicePlan.scanMs;
"""), ad("""    if(exactMode === 'edge' && !opts.fullScan){ scanCapAt = nowMs() + slicePlan.scanMs; scanCapMs = slicePlan.scanMs; scanDecided = -1; }   // v148: scanCapMs
"""), 'cap start')
    src = rep(src, ad("""    scanCapAt = Infinity; scanTimeoutRun = 0;"""), ad("""    scanCapAt = Infinity; scanCapMs = 0; scanTimeoutRun = 0;"""), 'cap off')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
