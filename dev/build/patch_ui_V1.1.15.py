#!/usr/bin/env python3
"""Page V1.1.14 -> V1.1.15: core v154 (patch_core154.py): Loopy and Bricky together. With both rules every corner has no wall or exactly
two, so the two colours of Loopy never alternate around a corner; the edges only that settles get the new step "No wall or two" (new
title and explanation, on the rewrite list).
Usage: python3 patch_ui_V1.1.15.py glimmith_solver_V1.1.14.html glimmith_solver_V1.1.15.html --reference dev/reference/solver-core.v154.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core154 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v154 = v153 + Loopy and Bricky together"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v154 (V1.1.15) = v153 + Loopy and Bricky together")
src = src[:a] + core + src[b:]
rep('''    "loo-pal": ["Two colors in group",''', '''    "loo-bri": ["No wall or two", "With Loopy and Bricky, every corner has either no wall or exactly two walls (Loopy forbids one or three, Bricky forbids four). So the two colors of Loopy can never alternate around a corner, and with that this edge has only one possible state.", null, null],
    "loo-pal": ["Two colors in group",''', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
