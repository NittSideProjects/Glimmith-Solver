#!/usr/bin/env python3
"""Page V1.1.38 -> V1.1.39: core v174 (patch_core174.py), the rectangles on both sides of a wall that compares sizes (rel-place)
(the author, 14 Dec 2026: "solver seems to struggle with difference + max. when that's the case we can really reduce the
possibility of size on both side and it doesn't seem the solver does it ... the diff 7 wall is a highly restricted spot and is
where you should start").
The step view gets the new step (rel-place) and its reason when it fails (new texts for the rewrite list).
Usage: python3 patch_ui_V1.1.39.py glimmith_solver_V1.1.38.html glimmith_solver_V1.1.39.html --reference dev/reference/solver-core.v174.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core174 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v174 = v173 + the rectangles"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v174 (V1.1.39) = v173 + the rectangles")
src = src[:a] + core + src[b:]

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

anchor = '    "cmp-full": [`Compass side full`, '
i = src.index(anchor); j = src.index('\n', i)
rep(src[i:j + 1], src[i:j + 1] + '    "rel-place": [`Rectangles on both sides of a size wall`, null, `This edge is a wall. Every piece is a rectangle, and this wall in the board says how the sizes of the two pieces beside it compare. The solver tried every pair of rectangles that could stand on its two sides, each with a size that fits it and each leaving room across its other size walls for pieces that fit them too. In every pair that works, this edge is on the edge of a rectangle.`, `This edge is a link. Every piece is a rectangle, and this wall in the board says how the sizes of the two pieces beside it compare. The solver tried every pair of rectangles that could stand on its two sides, each with a size that fits it and each leaving room across its other size walls for pieces that fit them too. In every pair that works, this edge is inside a rectangle.`],   // V1.1.39\n', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
