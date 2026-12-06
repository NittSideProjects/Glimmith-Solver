#!/usr/bin/env python3
"""Page V1.1.20 -> V1.1.21: core v160 (patch_core160.py) and no edge by edge scan (the author, 6 Dec 2026). The scan tried each open
edge with a short search; its proofs are "Checked by search" steps, the same kind as the edge steps of V1.1.20 (core v159), which
take the final search's proof one edge at a time. Core v160 makes the edge steps fast without the scan (a full corpus run, see
README), and Show cases does as well on the steps either way (it checks a step again from the position before it).
  - the main run and the replay of the steps pass opts.noScan;
  - the "Skip to final solve" button goes: it cut the scan short (it would only stop the edge steps now);
  - the status line before the final search names what runs there (the rules and probes), not the narrow searches (on the rewrite list).
Usage: python3 patch_ui_V1.1.21.py glimmith_solver_V1.1.20.html glimmith_solver_V1.1.21.html --reference dev/reference/solver-core.v160.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core160 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
def rep(old, new, what, count=1):
    global src
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v160 = v159 + edge steps"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v160 (V1.1.21) = v159 + edge steps")
src = src[:a] + core + src[b:]

rep('''      <button id="skipScanBtn" class="subtle" style="display:none;">Skip to final solve</button>
''', '', 'button')
rep('''    document.getElementById('skipScanBtn').style.display = 'inline-block';
''', '', 'show')
rep('''        document.getElementById('skipScanBtn').style.display = 'none';
''', '', 'hide while searching')
rep('''    document.getElementById('skipScanBtn').style.display = 'none';
''', '', 'hide at the end')
rep('''    document.getElementById('skipScanBtn').addEventListener('click', () => { skipScanRequested = true; });
''', '', 'listener')
rep('''portfolio: cfg.portfolio, edgeSteps: true,          // V1.1.20: one edge per step (core v159)''',
    '''portfolio: cfg.portfolio, edgeSteps: true, noScan: true,          // V1.1.20: one edge per step (core v159); V1.1.21: no edge by edge scan (core v160)''', 'main run')
rep('''slices: 's18,e', edgeSteps: true } }, { stopScan: () => solverCancelled });          // V1.1.20''',
    '''slices: 's18,e', edgeSteps: true, noScan: true } }, { stopScan: () => solverCancelled });          // V1.1.20, V1.1.21: no scan''', 'replay')
rep('''setSolverStatus(`Solver: narrow searches (${cfg.testMs} ms each) · ${lim}${decided} of ${st.total} edges decided (${st.walls} walls, ${st.links} same-piece) · ${st.shapes} piece${st.shapes === 1 ? '' : 's'} complete · ${st.tests} tests: ${st.proofs} proofs, ${st.timeouts} timed out, ${st.found} found a tiling · ${(elapsed / 1000).toFixed(1)}s`);''',
    '''setSolverStatus(`Solver: rules and probes · ${lim}${decided} of ${st.total} edges decided (${st.walls} walls, ${st.links} same-piece) · ${st.shapes} piece${st.shapes === 1 ? '' : 's'} complete · ${(elapsed / 1000).toFixed(1)}s`);''', 'status')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
