#!/usr/bin/env python3
"""Page V1.1.28 -> V1.1.29: core v168 (patch_core168.py), the wall budget of each area closed in by walls (the author, 12 Dec 2026:
"when we know the amount of piece in a certain closed in spot we can also use wall budget, the solver currently doesn't").
The step view gets the new step (region-budget): its title and explanation (new texts for the rewrite list).
Usage: python3 patch_ui_V1.1.29.py glimmith_solver_V1.1.28.html glimmith_solver_V1.1.29.html --reference dev/reference/solver-core.v168.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core168 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v168 = v167 + the wall budget"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v168 (V1.1.29) = v167 + the wall budget")
src = src[:a] + core + src[b:]

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

anchor = '    "euler-count": ["Wall budget", null, null, '
i = src.index(anchor); j = src.index('\n', i)
rep(src[i:j + 1], src[i:j + 1] + '    "region-budget": ["Wall budget of a closed in area", null, null, `This area is closed in by walls, and we know the most pieces it can hold. Inside it, the walls touching its border or branching add up to at most 2*(amount of pieces - 1), as in the wall budget of the whole board. Putting a wall here would go over that total, so it must be a link.`],   // V1.1.29\n', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
