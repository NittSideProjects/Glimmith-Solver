#!/usr/bin/env python3
"""Page V1.1.9 -> V1.1.10: core v149 (patch_core149.py): half-turn. When two congruent pieces (Match, or a Gemini wall) are the only
pieces and they fill a rectangle, one is the other turned half a turn about the centre (Theorem 28 of the author's notes), so a tile
and its turned copy are always in different pieces. The step-by-step gets the step's title and explanation (new texts, on the rewrite
list); the failure reason is in the core's WHY_TEXT.
Usage: python3 patch_ui_V1.1.10.py glimmith_solver_V1.1.9.html glimmith_solver_V1.1.10.html --reference dev/reference/solver-core.v149.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core149 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v149 = v148 + half-turn"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v149 (V1.1.10) = v148 + half-turn")
src = src[:a] + core + src[b:]
rep('''    "wally-two": [''', '''    "half-turn": ["Turned copies", "The two pieces have the same shape and fill a rectangle, so one is the other turned half a turn around the centre. A tile and its turned copy are always in different pieces: an edge is a wall exactly when its turned copy is one. With that, this edge has only one possible state.", null, null],
    "wally-two": [''', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
