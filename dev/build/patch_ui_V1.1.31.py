#!/usr/bin/env python3
"""Page V1.1.30 -> V1.1.31: core v169 (patch_core169.py), two colours in each closed-in area of at most two pieces (and the triangle
rule for three), and no wall or two at its inner corners (the author, 12 Dec 2026: "the new wall budget is incomplete ... make sure
it check every case where a closed space has low amount of pieces, specially for exactly 2 pieces").
The step view gets the new step (region-colour): its title and explanation (new texts for the rewrite list).
Usage: python3 patch_ui_V1.1.31.py glimmith_solver_V1.1.30.html glimmith_solver_V1.1.31.html --reference dev/reference/solver-core.v169.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core169 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v169 = v168 + two (or three) colours"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v169 (V1.1.31) = v168 + two (or three) colours")
src = src[:a] + core + src[b:]

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

anchor = '    "region-budget": ["Wall budget of a closed in area", null, null, '
i = src.index(anchor); j = src.index('\n', i)
rep(src[i:j + 1], src[i:j + 1] + '    "region-colour": ["Two colors in a closed in area", `This area is closed in by walls and holds at most two pieces (or three). Give each piece a color: tiles known to be in different pieces have different colors. With two colors, two tiles apart from the same tile share a color and are one piece, and tiles of different colors are different pieces; a corner inside the area has no wall or two, as a wall never stops, branches or crosses another one inside it. With three, a tile apart from two tiles that are apart from each other has the third color.`, null, null],   // V1.1.31\n', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
