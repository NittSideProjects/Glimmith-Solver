#!/usr/bin/env python3
"""Page V1.1.21 -> V1.1.22: core v162 (patch_core162.py), two-piece puzzles (the author, 6 Dec 2026, from base-game 0960):
  - the two-piece DP runs in the final search instead of the deduction (it decided the whole puzzle at once, before the deduction had
    ended; its one split now comes back one edge per step);
  - Match with two pieces: the orientation probe in the deduction (every turn / mirror / shift the board allows from one piece onto
    the other is tried; the edges every case left agrees on are decided, step "Exactly two pieces", match-iso, text unchanged).
No UI change. Usage: python3 patch_ui_V1.1.22.py glimmith_solver_V1.1.21.html glimmith_solver_V1.1.22.html --reference dev/reference/solver-core.v162.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core162 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v162 = v160 + two pieces"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v162 (V1.1.22) = v160 + two pieces")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
