#!/usr/bin/env python3
"""Page V1.1.32 -> V1.1.33: core v171 (patch_core171.py), "Find all solutions" shows every tiling found, also when the run is
cancelled (the author, 12 Dec 2026: "after 5 second with it, canceling it says it finds none"). No new page text.
Usage: python3 patch_ui_V1.1.33.py glimmith_solver_V1.1.32.html glimmith_solver_V1.1.33.html --reference dev/reference/solver-core.v171.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core171 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v171 = v170 + find all"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v171 (V1.1.33) = v170 + find all")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
