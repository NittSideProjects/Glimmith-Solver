#!/usr/bin/env python3
"""Page V1.1.15 -> V1.1.16: core v155 (patch_core155.py): the Gemini orientation probe and piece sizes from the board's area.
The probe tries every orientation case of a Gemini pair during deduction: its step "Only some orientations" (new title and
explanation, on the rewrite list) replaces "Both contain same parts" (gemini-line and gemini-anchor, now off: their texts go).
Piece sizes from the area only narrow sizes (the edges keep the tags of the size steps); its contradiction text in "Show cases" is new.
Usage: python3 patch_ui_V1.1.16.py glimmith_solver_V1.1.15.html glimmith_solver_V1.1.16.html --reference dev/reference/solver-core.v155.js"""
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core155 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v155 = v154 + the Gemini orientation probe"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v155 (V1.1.16) = v154 + the Gemini orientation probe")
src = src[:a] + core + src[b:]
# gemini-line / gemini-anchor texts go (both steps are off)
m = re.findall(r'\n    "gemini-line": \[[^\n]*\],', src)
if len(m) != 1: raise SystemExit('gemini-line entry')
src = src.replace(m[0], '')
m = re.findall(r'\n  STEP_INFO\["gemini-line"\] = \[[^\n]*\];', src)
if len(m) != 1: raise SystemExit('gemini-line override')
src = src.replace(m[0], '')
rep(', ["gemini-anchor", "gemini-line"]]) STEP_INFO[k] = STEP_INFO[to];', ']) STEP_INFO[k] = STEP_INFO[to];', 'alias')
rep('''    "loo-bri": ["No wall or two",''', '''    "gemini-iso": ["Only some orientations", "The two pieces of a Gemini wall have the same shape: one is a copy of the other, turned, flipped or moved. The solver tried every way to lay that copy on the board that still fits, and in all of the ways that work these edges are the same. Once only one way is left, the two pieces copy each other: a tile added to one adds its twin to the other.", "The two pieces of a Gemini wall have the same shape: one is a copy of the other, turned, flipped or moved. The solver tried every way to lay that copy on the board that still fits, and in all of the ways that work this edge is a wall. Once only one way is left, the two pieces copy each other: a tile added to one adds its twin to the other.", "The two pieces of a Gemini wall have the same shape: one is a copy of the other, turned, flipped or moved. The solver tried every way to lay that copy on the board that still fits, and in all of the ways that work this edge is a link. Once only one way is left, the two pieces copy each other: a tile added to one adds its twin to the other."],
    "loo-bri": ["No wall or two",''', 'step info')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
