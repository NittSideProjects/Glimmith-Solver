#!/usr/bin/env python3
"""Page V1.0.60 -> V1.0.61: core v142 (see patch_core142.py): Loopy's two colours take the palisades in.
Page text (two new texts, on the rewrite list):
  * the step "Loopy: palisade colours" (loo-pal): what only the palisades' colours settle; the author's "2-colorable" step text is
    left as it is.
  * "Compass" walls had no text (STEP_INFO.compass had only the link text, so a compass wall showed the link sentence): it gets one.
Usage: python3 patch_ui_V1.0.61.py glimmith_solver_V1.0.60.html glimmith_solver_V1.0.61.html [--reference dev/reference/solver-core.v142.js]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core142 import patch as core_patch

src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v142 = v141 + Loopy's two colours take the palisades in (loo-pal);"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v142 (V1.0.61) = v141 + Loopy's two colours take the palisades in (loo-pal);")
src = src[:a] + core + src[b:]

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

rep('''    "compass": ["Compass: reach", null, null, "The compass piece needs this edge to reach enough tiles on one of its sides, so the two tiles are in one piece."]''',
    '''    "compass": ["Compass: reach", null, "Joined, these two groups would leave the compass no way to have its numbers (too many tiles on one side, or a piece bigger than the compass allows), so there is a wall between them.", "The compass piece needs this edge to reach enough tiles on one of its sides, so the two tiles are in one piece."]''',
    'compass wall text')
line = [l for l in src.split('\n') if l.startswith('    "loo-color": [')]
if len(line) != 1: raise SystemExit('loo-color line')
rep(line[0] + '\n', line[0] + '\n' + '''    "loo-pal": ["Loopy: palisade colours", "With Loopy the tiles get two colours: a wall changes the colour and an open edge keeps it. A palisade tells which of its sides are walls, so it also tells the colours of the tiles round it: across a straight 2 they have the same colour, across a corner 2 different colours. Following the palisades and the decided edges, these two tiles are known to have the same colour (one piece) or different colours (a wall).", null, null],''' + '\n', 'loo-pal')

open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
