#!/usr/bin/env python3
"""Page V1.1.23 -> V1.1.24: core v164 (patch_core164.py), Make unique keeps closer to the puzzle the author meant (the author, 7 Dec
2026, after the base-game test dev/results/make_unique_v163.md): every known solution is a target at the first level (the most
central first), and the solutions the non-unique one-change versions bring become targets too. No UI change, no new page text.
Usage: python3 patch_ui_V1.1.24.py glimmith_solver_V1.1.23.html glimmith_solver_V1.1.24.html --reference dev/reference/solver-core.v164.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core164 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v164 = v163 + Make unique"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v164 (V1.1.24) = v163 + Make unique")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
