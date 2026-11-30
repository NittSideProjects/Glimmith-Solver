#!/usr/bin/env python3
"""Page V1.0.59 -> V1.0.60: cores v136 to v141, what the clues say about piece sizes, clue by clue (see build/size_sources.md).
  v136  compass maximums on every puzzle; Match narrows the common size with every tile's size range
  v137  the clue size table: per tile, the size bounds of its clue (palisade, compass) with their tag, read by pieceInfo and Match
  v138  a compass group's minimum counts the tiles it already has
  v139  roses / Solitude give a group a minimum size by distance (the shortest way to each type it lacks)
  v140  the reach cap for every group where a size maximum is read (Match, Heterogeneous, Mingle)
  v141  forced growth and reach name the clue that raised the minimum (compass, roses)
No page text changes: every step these give already has its title and explanation.
Usage: python3 patch_ui_V1.0.60.py glimmith_solver_V1.0.59.html glimmith_solver_V1.0.60.html [--reference dev/reference/solver-core.v141.js]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import patch_core136, patch_core137, patch_core138, patch_core139, patch_core140, patch_core141

src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = src[a:b]
for m in (patch_core136, patch_core137, patch_core138, patch_core139, patch_core140, patch_core141):
    core = m.patch(core, '  ')
old = "v141 = v140 + forced growth and reach name the clue that raised the minimum;"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v141 (V1.0.60) = v140 + forced growth and reach name the clue that raised the minimum;")
src = src[:a] + core + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
