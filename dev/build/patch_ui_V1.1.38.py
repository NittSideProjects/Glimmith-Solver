#!/usr/bin/env python3
"""Page V1.1.37 -> V1.1.38: core v173 (patch_core173.py), a compass that already has its number on one side walls off that side
(the author, 13 Dec 2026: "when a compass with the number satisfied is already done, the solver rule to wall the rest is 'already
known'. that doesn't sit right with me lets put a rule specifically for that").
The step view gets the new step (cmp-full): its title and explanation (new texts for the rewrite list).
Usage: python3 patch_ui_V1.1.38.py glimmith_solver_V1.1.37.html glimmith_solver_V1.1.38.html --reference dev/reference/solver-core.v173.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core173 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v173 = v172 + a compass that"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v173 (V1.1.38) = v172 + a compass that")
src = src[:a] + core + src[b:]

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

anchor = '    "cmp-excl": [`This tile stays out`, '
i = src.index(anchor); j = src.index('\n', i)
rep(src[i:j + 1], src[i:j + 1] + '    "cmp-full": [`Compass side full`, null, `This compass already has as many tiles on this side as its number asks for (none, for a 0). This tile is on that side, so it would be one too many: it is walled off.`, null],   // V1.1.38\n', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
