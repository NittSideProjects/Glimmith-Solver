#!/usr/bin/env python3
"""Page V1.1.5 -> V1.1.6: the grid's size buttons look like the base game's (the author: the arrows were too big, and the game uses
+ and - ). Each is a small dark rectangle with a + (add a row / column on that side) or a - (remove it): wide and flat above and
below the grid, tall and narrow on its left and right. Same places, same tooltips, same behaviour as V1.1.5.
No solver change (core v147). Usage: python3 patch_ui_V1.1.6.py glimmith_solver_V1.1.5.html glimmith_solver_V1.1.6.html"""
import sys, re
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

# the eight buttons: + / - instead of the arrow picture
pat = re.compile(r'(<button type="button" class="size-arrow" data-side="\w+" data-d="(-?1)" title="[^"]*">)'
                 r'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2 L18 10 L13 10 L13 18 L7 18 L7 10 L2 10 Z" transform="rotate\(\d+ 10 10\)"/></svg>(</button>)')
src, n = pat.subn(lambda m: m.group(1) + ('<span aria-hidden="true">+</span>' if m.group(2) == '1' else '<span aria-hidden="true">&minus;</span>') + m.group(3), src)
if n != 8: raise SystemExit(f'buttons: {n} found')
rep("""<!-- V1.1.5: the size arrows around the grid -->""", """<!-- V1.1.5: the size buttons around the grid (+ / - since V1.1.6) -->""", 'comment')

# the CSS: small dark rectangles
a = src.index("  .size-side{ display:flex; gap:4px; }")
b = src.index("  @media (max-width:520px){ .size-arrow{")
b = src.index("\n", b) + 1
src = src[:a] + """  .size-side{ display:flex; gap:3px; }
  .size-top{ grid-area:top; flex-direction:column; } .size-bottom{ grid-area:bottom; flex-direction:column; }
  .size-left{ grid-area:left; } .size-right{ grid-area:right; }
  /* V1.1.6: + / - rectangles as in the base game, flat above and below the grid, tall beside it */
  .size-arrow{ display:inline-flex; align-items:center; justify-content:center; padding:0; background:#1d1b19; border:none; border-radius:2px; color:#f4efe6; font:700 15px/1 system-ui, sans-serif; cursor:pointer; }
  .size-top .size-arrow, .size-bottom .size-arrow{ width:46px; height:15px; }
  .size-left .size-arrow, .size-right .size-arrow{ width:15px; height:46px; }
  .size-arrow:hover:not(:disabled){ background:#3a332c; }
  .size-arrow:focus-visible{ outline:2px solid var(--accent); outline-offset:1px; }
  .size-arrow:disabled{ opacity:.3; cursor:default; }
""" + src[b:]
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
