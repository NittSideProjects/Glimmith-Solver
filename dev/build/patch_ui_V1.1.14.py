#!/usr/bin/env python3
"""Page V1.1.13 -> V1.1.14: core v153 (patch_core153.py): two-piece sizes. With exactly two pieces their sizes add up to the board: a
difference wall N makes them (T - N) / 2 and (T + N) / 2, an inequality puts the bigger side above T / 2, a known size leaves the rest
to the other piece. No step of its own (it narrows the sizes the other rules read); its failure reason is in the core's WHY_TEXT (new
text, on the rewrite list).
Usage: python3 patch_ui_V1.1.14.py glimmith_solver_V1.1.13.html glimmith_solver_V1.1.14.html --reference dev/reference/solver-core.v153.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core153 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v153 = v152 + two-piece sizes"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v153 (V1.1.14) = v152 + two-piece sizes")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
