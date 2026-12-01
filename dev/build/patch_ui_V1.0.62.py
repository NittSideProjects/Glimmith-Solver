#!/usr/bin/env python3
"""Page V1.0.61 -> V1.0.62: every text on the rewrite list is one a user can see (the author's request), core v143.
A check of the 460 texts on the rewrite page (2026-12-01) found 11 that can never reach the screen; they are removed from the page,
so they leave the list:
  * step texts (STEP_INFO) of tags that never decide an edge: 'pair-apart' ("Two groups, two pieces": never produced) and
    'hetero-size' ("Heterogeneous: a size is used once": only ever the reason of a failure, whose text is WHY_TEXT);
  * reason texts (WHY_TEXT, in the core, patch_core143.py) of tags that are never a failure and whose steps have their own text.
The lines-of-the-same-length step is now always "Gemini: lines of the same length" (the author: "this doesn't need Wally", "remove
this version, add the one without Wally"): its "Wally + Gemini" entries go; the Gemini entry (same explanations) stays.
Usage: python3 patch_ui_V1.0.62.py glimmith_solver_V1.0.61.html glimmith_solver_V1.0.62.html [--reference dev/reference/solver-core.v143.js]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core143 import patch as core_patch

src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v143 = v142 - reason texts no user can see, the Gemini line step always named for Gemini;"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v143 (V1.0.62) = v142 - reason texts no user can see, the Gemini line step always named for Gemini;")
src = src[:a] + core + src[b:]

def drop_line(prefix, what):
    global src
    lines = [l for l in src.split('\n') if l.startswith(prefix)]
    if len(lines) != 1: raise SystemExit(f'{what}: {len(lines)} lines')
    src = src.replace(lines[0] + '\n', '', 1)

drop_line('    "wally-line": [', 'STEP_INFO wally-line')
drop_line('  STEP_INFO["wally-line"] = [', 'STEP_INFO wally-line (2nd)')
drop_line('    "hetero-size": [', 'STEP_INFO hetero-size')
drop_line("  STEP_INFO['pair-apart'] = [", 'STEP_INFO pair-apart')

open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
