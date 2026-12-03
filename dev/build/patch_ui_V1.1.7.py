#!/usr/bin/env python3
"""Page V1.1.6 -> V1.1.7: the grid takes a fixed square space (the author, as in the base game: "only thing that changes is the
scaling of the grid"). The puzzle's picture is always a square as wide as its column; a grid that is not square is scaled to fit it
and centred in it (the SVG's own xMidYMid meet), so the eight size buttons around it no longer move when rows or columns are added or
removed. Clicks keep their place (toSvgPoint goes through getScreenCTM, which includes the centring); a click in the empty part of
the square hits nothing (hitTestPuzzle drops points off the grid). No text change, no solver change (core v147).
Usage: python3 patch_ui_V1.1.7.py glimmith_solver_V1.1.6.html glimmith_solver_V1.1.7.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

rep("""  .grid-frame > #puzzleSvg{ grid-area:grid; }""",
    """  .grid-frame > #puzzleSvg{ grid-area:grid; aspect-ratio:1 / 1; width:100%; height:auto; margin:0; }   /* V1.1.7: a fixed square, the grid scaled and centred in it */""", 'css')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
