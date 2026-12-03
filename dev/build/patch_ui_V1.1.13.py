#!/usr/bin/env python3
"""Page V1.1.12 -> V1.1.13: core v152 (patch_core152.py): two sizes. With at most two pieces, an inequality wall says which piece is
the bigger one: every tile on the bigger side of an inequality is in the bigger piece, every tile on the smaller side in the smaller
one. The step-by-step gets the step's title and explanation and a text for its far links (new texts, on the rewrite list); the failure
reason is in the core's WHY_TEXT.
Usage: python3 patch_ui_V1.1.13.py glimmith_solver_V1.1.12.html glimmith_solver_V1.1.13.html --reference dev/reference/solver-core.v152.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core152 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v152 = v151 + two sizes"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v152 (V1.1.13) = v151 + two sizes")
src = src[:a] + core + src[b:]
rep('''    "half-turn": ["Turned copies",''', '''    "two-sizes": ["The bigger and the smaller piece", "There are only two pieces, and the inequality walls say which one is bigger: every tile on the bigger side of an inequality is in the bigger piece, every tile on the smaller side is in the smaller one. With that, this edge has only one possible state.", null, null],
    "half-turn": ["Turned copies",''', 'step info')
rep('''      if(st.rule === 'apart-cover') return {''', '''      if(st.rule === 'two-sizes') return { kicker: 'Rule', title: `The bigger and the smaller piece`,          // V1.1.13: core v152
        text: `There are only two pieces, and the inequality walls say which one is bigger: every tile on the bigger side of an inequality is in the bigger piece, every tile on the smaller side is in the smaller one. So ${n > 1 ? 'these tiles are' : 'this tile is'} in the same piece.`, meta };
      if(st.rule === 'apart-cover') return {''', 'fact text')
rep('''key === 'fact:apart-cover' ? 'Not enough room outside' :''', '''key === 'fact:apart-cover' ? 'Not enough room outside' : key === 'fact:two-sizes' ? 'The bigger and the smaller piece' :''', 'example title')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
