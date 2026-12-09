#!/usr/bin/env python3
"""Page V1.1.27 -> V1.1.28: "Partial to solve marks" (the author, 9 Dec 2026: "when a solve is canceled or just falls short for non
uniqueness, a 'partial to solve mark' that adds solve marks everywhere the solver found progress, to make future solves faster").
  - The page keeps every wall and link the solver proved during the run (its 'deduce' events: the rules, the proofs by
    contradiction and the "Checked by search" steps; each holds in every solution, given the solve marks already there). The tilings
    the search found are not used: they are examples, not proofs.
  - After a cancelled run (Cancel or the time limit) or a Not unique verdict, when it proved at least one edge that has no solve mark
    yet, the button "Partial to solve marks" shows beside "Make unique...". A click adds them as solve marks (walls as wall marks,
    links as link marks) and says how many; the next solve starts from them. Editing the puzzle hides the button (the edges would be
    stale). Solve marks are never exported, as before.
No core change (core v167). Usage: python3 patch_ui_V1.1.28.py glimmith_solver_V1.1.27.html glimmith_solver_V1.1.28.html"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

src = open(sys.argv[1], encoding='utf8').read()
src = rep(src, """    <button id="makeUniqueBtn" class="subtle" style="display:none; margin-top:12px;" title="Find versions of this puzzle that have exactly one solution">Make unique…</button>
""", """    <button id="makeUniqueBtn" class="subtle" style="display:none; margin-top:12px;" title="Find versions of this puzzle that have exactly one solution">Make unique…</button>
    <button id="partialMarksBtn" class="subtle" style="display:none; margin-top:12px;" title="Add a solve mark on every wall and link the solver proved, so the next solve starts from them">Partial to solve marks</button>
""", 'button')
src = rep(src, """  let stepTrace = null, stepsCtx = null, stepsList = [], stepsIdx = 0, stepsTiling = 0, lastRunHints = null;
""", """  let stepTrace = null, stepsCtx = null, stepsList = [], stepsIdx = 0, stepsTiling = 0, lastRunHints = null;
  // V1.1.28: the edges the run proved (key -> 'wall' | 'link'), offered as solve marks after a cancelled or non-unique run
  let partialMarks = null, partialSig = null;
  function hidePartialMarks(){ partialSig = null; const b = document.getElementById('partialMarksBtn'); if(b) b.style.display = 'none'; }
  function offerPartialMarks(){
    if(!partialMarks) return;
    let n = 0; for(const k of partialMarks.keys()) if(markSpotOk(k) && !solveMarks.has(k)) n++;
    if(!n) return;
    partialSig = puzzleSig();
    const b = document.getElementById('partialMarksBtn'); if(b){ b.style.display = 'inline-block'; b.disabled = false; }
  }
  function applyPartialMarks(){
    if(!partialMarks || partialSig !== puzzleSig()){ hidePartialMarks(); return; }
    let n = 0;
    for(const [k, t] of partialMarks) if(markSpotOk(k) && !solveMarks.has(k)){ solveMarks.set(k, t); n++; }
    hidePartialMarks(); renderPuzzle(); scheduleSave();
    setSolverStatus(document.getElementById('solverStatus').textContent + (n === 1 ? ' Added 1 solve mark from this solve.' : ` Added ${n} solve marks from this solve.`));
  }
""", 'state')
src = rep(src, """    if(stepsCtx && stepsCtx.sig !== puzzleSig()) hideStepsUI();            // v47: the step view draws the puzzle: an edited puzzle closes it
""", """    if(stepsCtx && stepsCtx.sig !== puzzleSig()) hideStepsUI();            // v47: the step view draws the puzzle: an edited puzzle closes it
    if(partialSig && partialSig !== puzzleSig()) hidePartialMarks();        // V1.1.28: the proved edges belong to the puzzle as it was
""", 'render')
src = rep(src, """    dedDrawnKeys = new Set(); dedShapeCells = new Set();
    document.getElementById('deduceLegend').hidden = false;
""", """    dedDrawnKeys = new Set(); dedShapeCells = new Set();
    partialMarks = new Map(); hidePartialMarks();                       // V1.1.28
    document.getElementById('deduceLegend').hidden = false;
""", 'reset')
src = rep(src, """          case 'deduce':
            if(stepTrace) stepTrace.push(value);
            st.open = value.open; st.walls = value.walls; st.links = value.links;
""", """          case 'deduce':
            if(stepTrace) stepTrace.push(value);
            if(partialMarks) partialMarks.set(value.spot.key, value.value === 'wall' ? 'wall' : 'link');      // V1.1.28: a proved edge
            st.open = value.open; st.walls = value.walls; st.links = value.links;
""", 'deduce')
src = rep(src, """    finishSolver(outcome, solutions, findAll);
    if(marksUsed && outcome !== 'cancelled')                             // V1.0.52
""", """    finishSolver(outcome, solutions, findAll);
    if(outcome === 'cancelled' || ((outcome === 'exhausted' || outcome === 'cap-reached') && solutions.length >= 2)) offerPartialMarks();   // V1.1.28
    if(marksUsed && outcome !== 'cancelled')                             // V1.0.52
""", 'offer')
src = rep(src, """    document.getElementById('clearSolveMarksBtn').addEventListener('click', () => { solveMarks = new Map(); renderPuzzle(); scheduleSave(); });
""", """    document.getElementById('clearSolveMarksBtn').addEventListener('click', () => { solveMarks = new Map(); renderPuzzle(); scheduleSave(); });
    document.getElementById('partialMarksBtn').addEventListener('click', applyPartialMarks);     // V1.1.28
""", 'click')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
