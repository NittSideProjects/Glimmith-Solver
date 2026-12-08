#!/usr/bin/env python3
"""Page V1.1.24 -> V1.1.25: core v165 (patch_core165.py), Make unique can add a rose (a puzzle that lost one rose of a
single type), and between versions of the same changes the one closest to the puzzle's known solutions comes first (the author,
8 Dec 2026, after dev/results/make_unique_v164.md). No UI change, no new page text.
Usage: python3 patch_ui_V1.1.25.py glimmith_solver_V1.1.24.html glimmith_solver_V1.1.25.html --reference dev/reference/solver-core.v165.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core165 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v165 = v164 + Make unique"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v165 (V1.1.25) = v164 + Make unique")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
