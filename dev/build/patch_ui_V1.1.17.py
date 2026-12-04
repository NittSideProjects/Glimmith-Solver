#!/usr/bin/env python3
"""Page V1.1.16 -> V1.1.17: core v156 (patch_core156.py): rose-join. Rose groups that are together in every way of splitting the roses
into pieces are one piece (a far link, or links when they touch). New texts (on the rewrite list): the far-link step "Grouping the roses"
and the step info of rose-join (links).
Usage: python3 patch_ui_V1.1.17.py glimmith_solver_V1.1.16.html glimmith_solver_V1.1.17.html --reference dev/reference/solver-core.v156.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core156 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v156 = v155 + rose-join"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v156 (V1.1.17) = v155 + rose-join")
src = src[:a] + core + src[b:]
rep('''    "rose-cover": [`Grouping the roses`,''', '''    "rose-join": [`Grouping the roses`, null, null, `There are multiple types of roses here, and we tried every grouping. In all of those, these roses are in the same piece.`],
    "rose-cover": [`Grouping the roses`,''', 'step info')
rep('''      if(st.rule === 'split-cut') return { kicker: 'Rule', title: `The only path`,''', '''      if(st.rule === 'rose-join') return { kicker: 'Rule', title: `Grouping the roses`,          // V1.1.17: core v156
        text: `There are multiple types of roses here, and we tried every grouping. In all of those, these roses are in the same piece, even if they don’t touch yet. We’ll mark them with the same color.`, meta };
      if(st.rule === 'split-cut') return { kicker: 'Rule', title: `The only path`,''', 'far link text')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
