#!/usr/bin/env python3
"""Page V1.1.25 -> V1.1.26: core v166 (patch_core166.py), Mismatch compares finished pieces of any size: two
finished pieces of one shape make the puzzle impossible (the author, 9 Dec 2026: a 17x16 Mismatch puzzle where a step closed a
second 7-tile piece of a shape already used, and the step by step went on). No UI change, no new page text.
Usage: python3 patch_ui_V1.1.26.py glimmith_solver_V1.1.25.html glimmith_solver_V1.1.26.html --reference dev/reference/solver-core.v166.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core166 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v166 = v165 + Mismatch"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v166 (V1.1.26) = v165 + Mismatch")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
