#!/usr/bin/env python3
"""Page V1.1.17 -> V1.1.19: V1.1.18 rolled back (the author, 6 Dec 2026: tapping an edge during the exhaustive search was confusing
and rarely useful). The input is V1.1.17, not V1.1.18: git show 6ae57b5:glimmith_solver_V1.1.17.html > V1.1.17.html. Core v158 =
v156 (patch_core158.py: the banner only). The texts V1.1.18 added leave the rewrite list.
Usage: python3 patch_ui_V1.1.19.py glimmith_solver_V1.1.17.html glimmith_solver_V1.1.19.html --reference dev/reference/solver-core.v158.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core158 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v158 = v156 again"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v158 (V1.1.19) = v156 again")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
