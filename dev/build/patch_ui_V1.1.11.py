#!/usr/bin/env python3
"""Page V1.1.10 -> V1.1.11: core v150 (patch_core150.py): a cold edge by edge scan (no edge proved yet) stops after 12 narrow tests
in a row that time out, instead of 60, and the exhaustive search takes over sooner. No page text changes.
Usage: python3 patch_ui_V1.1.11.py glimmith_solver_V1.1.10.html glimmith_solver_V1.1.11.html --reference dev/reference/solver-core.v150.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core150 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
