#!/usr/bin/env python3
"""Page V1.1.7 -> V1.1.8: a new puzzle (the New button, or the page opened with nothing saved) is 6x6 instead of 10x10 (the author).
Reset grid keeps the current size, as before. In dark mode the grid's + / - size buttons are dark on light (the author).
No text change, no solver change (core v147).
Usage: python3 patch_ui_V1.1.8.py glimmith_solver_V1.1.7.html glimmith_solver_V1.1.8.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

rep('<input id="puzzleW" type="number" min="1" max="20" value="10" hidden><input id="puzzleH" type="number" min="1" max="20" value="10" hidden>',
    '<input id="puzzleW" type="number" min="1" max="20" value="6" hidden><input id="puzzleH" type="number" min="1" max="20" value="6" hidden>', 'fields')
rep("let puzzle = { w:10, h:10, active: makeGrid(10,10,1),", "let puzzle = { w:6, h:6, active: makeGrid(6,6,1),", 'start puzzle')
rep("return { puzzle: { w: 10, h: 10, active: makeGrid(10, 10, 1),", "return { puzzle: { w: 6, h: 6, active: makeGrid(6, 6, 1),", 'blank state')
rep("""  .size-arrow:disabled{ opacity:.3; cursor:default; }""",
    """  .size-arrow:disabled{ opacity:.3; cursor:default; }
  /* V1.1.8: dark mode: dark on light */
  @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .size-arrow{ background:#f4efe6; color:#1d1b19; } :root:not([data-theme="light"]) .size-arrow:hover:not(:disabled){ background:#d9d0c2; } }
  :root[data-theme="dark"] .size-arrow{ background:#f4efe6; color:#1d1b19; }
  :root[data-theme="dark"] .size-arrow:hover:not(:disabled){ background:#d9d0c2; }""", 'dark css')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
