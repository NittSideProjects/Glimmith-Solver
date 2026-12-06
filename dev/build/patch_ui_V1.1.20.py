#!/usr/bin/env python3
"""Page V1.1.19 -> V1.1.20: core v159 (patch_core159.py): edge steps. The author's rule (6 Dec 2026): the step by step shows every
decision, one edge per step; the exhaustive search only comes once the deduction has nothing left, and it never decides the rest at
once. The page runs the solver with opts.edgeSteps (the main run and the replay of the steps), so:
  - the deduction always runs to the end first (as the old "Ignore edge by edge if exhaustive would be faster" unticked): that
    checkbox goes (it has no use any more);
  - after the exhaustive search, the edges it decided come back one at a time, each a "Checked by search" step (with Show cases),
    the rules running again after each;
  - the replay of the steps no longer stops at the final stage.
The last step "The rest is found by search" now only comes when the run was stopped (Skip to final solve, the time limit): its text
no longer points at the checkbox (on the rewrite list).
Usage: python3 patch_ui_V1.1.20.py glimmith_solver_V1.1.19.html glimmith_solver_V1.1.20.html --reference dev/reference/solver-core.v159.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core159 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
def rep(old, new, what, count=1):
    global src
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v159 = v158 + edge steps"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v159 (V1.1.20) = v158 + edge steps")
src = src[:a] + core + src[b:]

rep('''      <label class="checkfield" title="Off: solve becomes slower as the solver doesn't skip when it reallze exhaustive would finish it fast. However in some case can lead to step by step being clearer"><input type="checkbox" id="quickFinalChk" checked> Ignore edge by edge if exhaustive whould be faster</label>
''', '', 'checkbox')
rep('''portfolio: cfg.portfolio, fullScan: !document.getElementById('quickFinalChk').checked,''',
    '''portfolio: cfg.portfolio, edgeSteps: true,          // V1.1.20: one edge per step (core v159)''', 'main run')
rep('''slices: 's18,e', fullScan: !document.getElementById('quickFinalChk').checked } }, { stopScan: () => solverCancelled });''',
    '''slices: 's18,e', edgeSteps: true } }, { stopScan: () => solverCancelled });          // V1.1.20''', 'replay opts')
rep('''        else if(value.type === 'stage' || value.type === 'solution' || value.type === 'budget-exceeded') break outer;''',
    '''        else if(value.type === 'solution' || value.type === 'budget-exceeded') break outer;          // V1.1.20: the edge steps come after the final stage''', 'replay end')
rep('''text: `The rules before settled ${logicN} out of ${spots.length} edges. For the other ${rest} the solver switched to an exhaustive search, drawn in purple. If you think it didn’t need it you can untick the checkmark next to the find uniqueness button that forces the solver to not go exhaustive unless it has to.`, meta: '' };''',
    '''text: `The rules before settled ${logicN} out of ${spots.length} edges. The solver was stopped before it could decide the other ${rest} one by one, so they come from its exhaustive search, drawn in purple.`, meta: '' };''', 'final text')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
