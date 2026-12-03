#!/usr/bin/env python3
"""Page V1.1.11 -> V1.1.12: core v151 (patch_core151.py): apart cover. Two tiles known to be in different pieces cannot both be in one
piece, so the tiles outside a piece hold one of every such pair: a piece that needs most of the board decides walls and far links.
The step-by-step gets the step's title and explanation and a text for its far links (new texts, on the rewrite list); the failure
reason is in the core's WHY_TEXT.
Usage: python3 patch_ui_V1.1.12.py glimmith_solver_V1.1.11.html glimmith_solver_V1.1.12.html --reference dev/reference/solver-core.v151.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core151 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v151 = v150 + apart cover"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v151 (V1.1.12) = v150 + apart cover")
src = src[:a] + core + src[b:]
rep('''    "half-turn": ["Turned copies",''', '''    "apart-cover": ["Not enough room outside", "Two tiles known to be in different pieces can’t both be in this piece, so one tile of every such pair is outside it. This piece needs so much of the board that the tiles left outside are only just enough for that. With that, this edge has only one possible state.", null, null],
    "half-turn": ["Turned copies",''', 'step info')
rep('''      if(st.rule === 'split-cut') return { kicker: 'Rule', title: `The only path`,''', '''      if(st.rule === 'apart-cover') return { kicker: 'Rule', title: `Not enough room outside`,          // V1.1.12: core v151
        text: `Two tiles known to be in different pieces can’t both be in this piece, so one tile of every such pair is outside it. This piece needs so much of the board that the tiles left outside are only just enough for that, so ${n > 1 ? 'these tiles belong' : 'this tile belongs'} to the piece as well.`, meta };
      if(st.rule === 'split-cut') return { kicker: 'Rule', title: `The only path`,''', 'fact text')
rep('''(key === 'fact:split-cut' ? 'The only path' :''', '''(key === 'fact:split-cut' ? 'The only path' : key === 'fact:apart-cover' ? 'Not enough room outside' :''', 'example title')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
