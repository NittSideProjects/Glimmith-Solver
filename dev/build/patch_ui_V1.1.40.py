#!/usr/bin/env python3
"""Page V1.1.39 -> V1.1.40: core v175 (patch_core175.py), the pieces on both sides of a wall that compares sizes, without Boxy (rel-shape)
(the author, 14 Dec 2026: "still add the rule as a version without boxy as well, it can always be useful in some other cases with
shape banks or stuff that reduces possible shapes on both sides").
The step view gets the new step (rel-shape) and its reason when it fails (new texts for the rewrite list).
Usage: python3 patch_ui_V1.1.40.py glimmith_solver_V1.1.39.html glimmith_solver_V1.1.40.html --reference dev/reference/solver-core.v175.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core175 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v175 = v174 + the pieces"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v175 (V1.1.40) = v174 + the pieces")
src = src[:a] + core + src[b:]

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

anchor = '    "rel-place": [`Rectangles on both sides of a size wall`, '
i = src.index(anchor); j = src.index('\n', i)
rep(src[i:j + 1], src[i:j + 1] + '    "rel-shape": [`Pieces on both sides of a size wall`, null, `This edge is a wall. This wall in the board says how the sizes of the two pieces beside it compare, and few shapes can stand on its two sides. The solver tried every pair of pieces that could stand there, each with a size and a shape that fit it and each leaving room across its other size walls for pieces that fit them too. In every pair that works, this edge is on the edge of a piece.`, `This edge is a link. This wall in the board says how the sizes of the two pieces beside it compare, and few shapes can stand on its two sides. The solver tried every pair of pieces that could stand there, each with a size and a shape that fit it and each leaving room across its other size walls for pieces that fit them too. In every pair that works, this edge is inside a piece.`],   // V1.1.40\n', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
