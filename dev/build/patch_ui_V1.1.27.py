#!/usr/bin/env python3
"""Page V1.1.26 -> V1.1.27: core v167 (patch_core167.py), a finished piece has its own shape, whatever its size:
Mingle Shape now sees two neighbouring finished pieces of one shape of 7+ tiles (the author, 9 Dec 2026: "check other rules for
the same size limit bug"; the other rules were checked and were right). No UI change, no new page text.
Usage: python3 patch_ui_V1.1.27.py glimmith_solver_V1.1.26.html glimmith_solver_V1.1.27.html --reference dev/reference/solver-core.v167.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core167 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v167 = v166 + a finished piece"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v167 (V1.1.27) = v166 + a finished piece")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
