#!/usr/bin/env python3
"""Page V1.1.35 -> V1.1.36 (UI only, core v171 unchanged): the status line of the final search says how many solutions it has found
so far (the author, 12 Dec 2026: "during the full solve, add a 'x solution found so far' next to the Solver: final exact solve on the
half-solved puzzle ... thing"). New text for the rewrite list.
Usage: python3 patch_ui_V1.1.36.py glimmith_solver_V1.1.35.html glimmith_solver_V1.1.36.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

rep("setSolverStatus(`Solver: final exact solve on the half-solved puzzle (${st.open} edges left open) · ${lim}",
    "setSolverStatus(`Solver: final exact solve on the half-solved puzzle (${st.open} edges left open) · ${solutions.length} solution${solutions.length === 1 ? '' : 's'} found so far · ${lim}",
    'status')     # V1.1.36
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
