#!/usr/bin/env python3
"""Page V1.1.36 -> V1.1.37: core v172 (patch_core172.py).
  * The final search's "solutions found so far" counts a solution held back for the steps (the 'held' event); a cancelled run keeps it
    (the author, 12 Dec 2026: "yes count the held-back one too").
  * Make unique's status line counts the seconds on its own (every 100 ms), not only when a version is solved ("the make unique timer
    doesn't go up between solution founds ... lets make it always count up").
No new page text.
Usage: python3 patch_ui_V1.1.37.py glimmith_solver_V1.1.36.html glimmith_solver_V1.1.37.html --reference dev/reference/solver-core.v172.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core172 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v172 = v171 + a tiling held back"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v172 (V1.1.37) = v171 + a tiling held back")
src = src[:a] + core + src[b:]

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

rep("""    const solutions = [];
    const tracker = createProgressTracker();""", """    const solutions = [], held = [];                                   // V1.1.37: held = tilings the core holds back for the steps (core v172)
    const tracker = createProgressTracker();""", 'held list')
rep("""          case 'solution':
            solutions.push(value.pieces);""", """          case 'held': held.push(value.pieces); break;                       // V1.1.37
          case 'solution':
            if(held.length) held.shift();                                    // V1.1.37: a held tiling, given now
            solutions.push(value.pieces);""", 'solution')
rep("(${st.open} edges left open) · ${solutions.length} solution${solutions.length === 1 ? '' : 's'} found so far · ${lim}",
    "(${st.open} edges left open) · ${solutions.length + held.length} solution${solutions.length + held.length === 1 ? '' : 's'} found so far · ${lim}", 'count')
rep("""    if(outcome === 'exhausted' && solutions.length === 1) dedPaintFinalSolution(solutions[0], st.shapes);
""", """    if(outcome === 'cancelled') for(const p of held.splice(0)) solutions.push(p);       // V1.1.37: a cancelled run keeps the held tilings
    if(outcome === 'exhausted' && solutions.length === 1) dedPaintFinalSolution(solutions[0], st.shapes);
""", 'cancel keeps')
# Make unique: a clock
rep("""    let done = null, err = null;
    const t0 = performance.now();
    try {""", """    let done = null, err = null;
    const t0 = performance.now();
    let muLast = { evals: 0, found: 0, best: null };                    // V1.1.37: the status counts the seconds on its own
    const muPaint = () => {
      const best = muLast.best !== null ? ` (fewest changes so far: ${muLast.best})` : '';
      muSetStatus(`Searching: ${muLast.evals} versions solved, ${muLast.found} unique found${best} · ${((performance.now() - t0) / 1000).toFixed(1)}s`);
    };
    const muClock = setInterval(muPaint, 100);
    try {""", 'mu clock')
rep("""        if(v && v.type === 'mu-progress'){
          const best = v.best !== null ? ` (fewest changes so far: ${v.best})` : '';
          muSetStatus(`Searching: ${v.evals} versions solved, ${v.found} unique found${best} · ${((performance.now() - t0) / 1000).toFixed(1)}s`);
        } else""", """        if(v && v.type === 'mu-progress'){ muLast = v; muPaint(); }
        else""", 'mu progress')
rep("""    } catch(e){ err = e; }
    try { if(muSrc) muSrc.stop(); } catch(e){}""", """    } catch(e){ err = e; }
    clearInterval(muClock);
    try { if(muSrc) muSrc.stop(); } catch(e){}""", 'mu stop clock')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
