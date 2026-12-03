#!/usr/bin/env python3
"""Page V1.1.8 -> V1.1.9: core v148 (patch_core148.py): with "Ignore edge by edge if exhaustive would be faster" on, the edge by edge
scan stops after 18 s WITHOUT A DECISION instead of 18 s after it started, so a puzzle the logic solves at a steady pace is no longer
handed to the exhaustive search half-way (the author's Precision 4 + Mingling puzzle). No UI or text change.
Usage: python3 patch_ui_V1.1.9.py glimmith_solver_V1.1.8.html glimmith_solver_V1.1.9.html --reference dev/reference/solver-core.v148.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core148 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()

a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v148 = v147 + the scan's"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v148 (V1.1.9) = v147 + the scan's")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
