#!/usr/bin/env python3
"""Page V1.1.31 -> V1.1.32: core v170 (patch_core170.py), the wall ends on each border of a closed-in area of at most two pieces
(the author, 12 Dec 2026, on his 15x15 puzzle: "in the bottom left we are forced to have 2 pieces and 2 walls are already on the
outline, solver should be able to do all outline links but it doesn't": that area has a hole, so the plain budget allowed 4 ends).
The step view gets the new step (region-ends): its title and explanation (new texts for the rewrite list).
Usage: python3 patch_ui_V1.1.32.py glimmith_solver_V1.1.31.html glimmith_solver_V1.1.32.html --reference dev/reference/solver-core.v170.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core170 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v170 = v169 + the wall ends"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v170 (V1.1.32) = v169 + the wall ends")
src = src[:a] + core + src[b:]

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

anchor = '    "region-budget": ["Wall budget of a closed in area", null, null, '
i = src.index(anchor); j = src.index('\n', i)
rep(src[i:j + 1], src[i:j + 1] + '    "region-ends": ["Wall ends on each border of a closed in area", `This area is closed in by walls and holds at most two pieces. Going round one of its borders (its outside, or a hole in it), the tiles change piece at each wall touching that border, so an even number of walls touch it. A border that no wall touches lies inside one piece and adds nothing to the wall budget, so each border is touched by no wall or by exactly two. This border is already touched by two walls, so a wall here would be a third: it must be a link.`, null, null],   // V1.1.32\n', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
