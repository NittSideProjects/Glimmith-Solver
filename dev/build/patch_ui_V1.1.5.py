#!/usr/bin/env python3
"""Page V1.1.4 -> V1.1.5: the grid is resized with eight arrows around it (the author: "when you want more space to the left, it
forces you to move everything manually"). Two arrows on each side: the one pointing outward adds a row / column on that side, the one
pointing inward removes the row / column on that side. Everything on the grid moves with it (empty tiles, walls and wall rules, roses,
polyominoes, area numbers, palisades, compasses, watchtowers, solve marks); what was on a removed row / column goes. 1 to 20 tiles a
side, as before. Ctrl+Z undoes it (V1.1.3: it goes through scheduleSave). The Width / Height fields are gone from view (kept hidden:
the page tests set the size through them). The shape editor keeps its fields.
A puzzle imported with its solution keeps that solution when it is changed (resized or anything else), but says so (the author):
the stored solution's card is titled "... (the puzzle has been modified since)", and after a solve the status line says the puzzle was
modified since it was imported instead of comparing (the ✓ / ⚠ against the file meant nothing then). "Modified" = the grid, clues, shape
bank, Omits or rules differ from the file (fileSig: solve marks and solver limits do not count; undoing back to the file's state
clears it). Puzzles imported before V1.1.5 take their state at the first load as the file's.
No solver change (core v147). Usage: python3 patch_ui_V1.1.5.py glimmith_solver_V1.1.4.html glimmith_solver_V1.1.5.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

# the fields: out of view
a = src.index("""        <div class="field">
          <label for="puzzleW">Width</label>""")
b = src.index("""        <button id="resetPuzzleBtn" class="subtle">Reset grid</button>""")
src = src[:a] + """        <input id="puzzleW" type="number" min="1" max="20" value="10" hidden><input id="puzzleH" type="number" min="1" max="20" value="10" hidden>
""" + src[b:]
ARROW = {  # an outlined block arrow pointing up, turned for the other directions
  'up': 0, 'right': 90, 'down': 180, 'left': 270 }
def btn(side, d, label):
    point = {('top', 1): 'up', ('top', -1): 'down', ('bottom', 1): 'down', ('bottom', -1): 'up',
             ('left', 1): 'left', ('left', -1): 'right', ('right', 1): 'right', ('right', -1): 'left'}[(side, d)]
    return (f'<button type="button" class="size-arrow" data-side="{side}" data-d="{d}" title="{label}">'
            f'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2 L18 10 L13 10 L13 18 L7 18 L7 10 L2 10 Z" transform="rotate({ARROW[point]} 10 10)"/></svg></button>')
rep("""      <svg id="puzzleSvg" class="grid-svg" xmlns="http://www.w3.org/2000/svg">""",
    f"""      <div class="grid-frame">                                          <!-- V1.1.5: the size arrows around the grid -->
        <div class="size-side size-top">{btn('top', 1, 'Add a row at the top')}{btn('top', -1, 'Remove the top row')}</div>
        <div class="size-side size-left">{btn('left', 1, 'Add a column on the left')}{btn('left', -1, 'Remove the left column')}</div>
        <div class="size-side size-right">{btn('right', -1, 'Remove the right column')}{btn('right', 1, 'Add a column on the right')}</div>
        <div class="size-side size-bottom">{btn('bottom', -1, 'Remove the bottom row')}{btn('bottom', 1, 'Add a row at the bottom')}</div>
      <svg id="puzzleSvg" class="grid-svg" xmlns="http://www.w3.org/2000/svg">""", 'frame open')
rep("""        <rect id="puzzleGhost" pointer-events="none" display="none"></rect>
      </svg>
""", """        <rect id="puzzleGhost" pointer-events="none" display="none"></rect>
      </svg>
      </div>
""", 'frame close')
rep("""  .stepper{ display:inline-flex; align-items:stretch; gap:4px; }""",
    """  .stepper{ display:inline-flex; align-items:stretch; gap:4px; }
  /* V1.1.5: the size arrows */
  .grid-frame{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; grid-template-rows:auto auto auto; grid-template-areas:". top ." "left grid right" ". bottom ."; align-items:center; justify-items:center; gap:4px; margin-top:6px; }
  .grid-frame > #puzzleSvg{ grid-area:grid; }
  .size-side{ display:flex; gap:4px; }
  .size-top{ grid-area:top; flex-direction:column; } .size-bottom{ grid-area:bottom; flex-direction:column; }
  .size-left{ grid-area:left; } .size-right{ grid-area:right; }
  .size-arrow{ width:30px; height:30px; padding:4px; display:inline-flex; align-items:center; justify-content:center; background:var(--panel-2); border:1px solid var(--seam); border-radius:6px; color:var(--ink); cursor:pointer; }
  .size-arrow svg{ width:100%; height:100%; fill:none; stroke:currentColor; stroke-width:1.6; stroke-linejoin:round; }
  .size-arrow:hover:not(:disabled){ border-color:var(--accent); color:var(--accent); }
  .size-arrow:disabled{ opacity:.35; cursor:default; }
  @media (max-width:520px){ .size-arrow{ width:26px; height:26px; padding:3px; } .size-left, .size-right{ flex-direction:column; } }""", 'css')
rep("""  // ---------------- SHAPE EDITOR ----------------""", """  // V1.1.5: one row / column more or less on one side; what is on the grid moves with it (what was on a removed row / column goes)
  function resizeSide(side, d){
    if(solverRunning){ showToast('Wait for the solver to finish (or cancel it) first'); return; }
    const across = side === 'left' || side === 'right';
    const nw = puzzle.w + (across ? d : 0), nh = puzzle.h + (across ? 0 : d);
    if(nw < 1 || nw > 20 || nh < 1 || nh > 20) return;
    const dx = side === 'left' ? d : 0, dy = side === 'top' ? d : 0;
    const cellIn = (c, r) => c >= 0 && r >= 0 && c < nw && r < nh;
    const at = k => { const [c, r] = k.split(',').map(Number); return [c + dx, r + dy]; };
    const cells = m => { const o = new Map(); m.forEach((v, k) => { const [c, r] = at(k); if(cellIn(c, r)) o.set(`${c},${r}`, v); }); return o; };
    const edges = m => { const o = new Map(); m.forEach((v, k) => {
      const [orient, rest] = k.split(':'); const [c, r] = at(rest);
      if(orient === 'v' ? (c >= 0 && r >= 0 && c + 1 < nw && r < nh) : (c >= 0 && r >= 0 && c < nw && r + 1 < nh)) o.set(`${orient}:${c},${r}`, v); }); return o; };
    const active = Array.from({ length: nh }, (_, r) => Array.from({ length: nw }, (_, c) => {
      const oc = c - dx, or = r - dy; return (oc >= 0 && or >= 0 && oc < puzzle.w && or < puzzle.h) ? puzzle.active[or][oc] : 1; }));
    const towers = new Map(); puzzle.watchtowers.forEach((v, k) => { const [c, r] = at(k); if(c >= 0 && r >= 0 && c <= nw && r <= nh) towers.set(`${c},${r}`, v); });
    puzzle = { w: nw, h: nh, active, walls: edges(puzzle.walls), roses: cells(puzzle.roses), polyominoes: cells(puzzle.polyominoes),
               areaNumbers: cells(puzzle.areaNumbers), palisades: cells(puzzle.palisades), compasses: cells(puzzle.compasses), watchtowers: towers };
    solveMarks = edges(solveMarks);
    resetNumberEntry(); lastPuzzleHit = null; puzzleGhost.setAttribute('display', 'none');
    document.getElementById('puzzleW').value = nw; document.getElementById('puzzleH').value = nh;
    clearSolverPanel();
    renderPuzzle();
    scheduleSave();
  }
  function updateSizeArrows(){
    document.querySelectorAll('.size-arrow').forEach(b => {
      const across = b.dataset.side === 'left' || b.dataset.side === 'right', n = (across ? puzzle.w : puzzle.h) + Number(b.dataset.d);
      b.disabled = n < 1 || n > 20;
    });
  }

  // ---------------- SHAPE EDITOR ----------------""", 'resizeSide')
rep("""  function renderPuzzle(){
""", """  function renderPuzzle(){
    updateSizeArrows();                                                 // V1.1.5
""", 'render hook')
rep("""    document.getElementById('resetPuzzleBtn').addEventListener('click', () => {""",
    """    document.querySelectorAll('.size-arrow').forEach(b => b.addEventListener('click', () => resizeSide(b.dataset.side, Number(b.dataset.d))));   // V1.1.5
    document.getElementById('resetPuzzleBtn').addEventListener('click', () => {""", 'listeners')
# an internal error, never shown (not page text)
rep("if(!window.indexedDB) throw new Error('no IndexedDB');", "if(!window.indexedDB) throw 0;                               // no IndexedDB", 'idb')

# the stored solution of a modified puzzle
rep("""                               solutionWalls: it.solutionWalls, state: it.state });
        });""", """                               solutionWalls: it.solutionWalls, state: it.state, origSig: it.solutionWalls ? fileSig(it.state) : undefined });   // V1.1.5
        });""", 'origSig at import')
rep("""  const stateSig = state => { const n = normalizeState(state); return n.state ? 'gx:' + hashText(canonJson(n.state)) : null; };""",
    """  const stateSig = state => { const n = normalizeState(state); return n.state ? 'gx:' + hashText(canonJson(n.state)) : null; };
  // V1.1.5: the puzzle itself (grid, clues, shape bank, Omits, rules; not the solve marks or the solver limits), to see if it changed since its import
  const fileSig = state => state ? stateSig(Object.assign({}, state, { solverLimits: {} })) : null;
  const modifiedSinceImport = it => !!(it && it.origSig && fileSig(liveSnapshot()) !== it.origSig);""", 'fileSig')
rep("""  async function loadLibrary(){
    const l = await window.storage.get(K_LIBRARY, false);""", """  async function loadLibrary(){
    try{ await loadLibrary0(); } finally { for(const it of library.items) if(it.solutionWalls && !it.origSig && it.state) it.origSig = fileSig(it.state); }   // V1.1.5: before V1.1.5, the state at the first load
  }
  async function loadLibrary0(){
    const l = await window.storage.get(K_LIBRARY, false);""", 'migration')
rep("""      const lab = card.querySelector('.solution-label'); if(lab && lab.textContent === FILE_SOLUTION_LABEL) card.remove();
    });
    addSolutionCard(fileSolutionPieces(it), FILE_SOLUTION_LABEL, 420);""", """      const lab = card.querySelector('.solution-label'); if(lab && lab.textContent.startsWith(FILE_SOLUTION_LABEL)) card.remove();
    });
    addSolutionCard(fileSolutionPieces(it), FILE_SOLUTION_LABEL + (modifiedSinceImport(it) ? ` (the puzzle has been modified since)` : ''), 420);   // V1.1.5""", 'card label')
rep("""    if(!it || it.kind !== 'imported' || !it.solutionWalls || !solutions.length) return '';
""", """    if(!it || it.kind !== 'imported' || !it.solutionWalls || !solutions.length) return '';
    if(modifiedSinceImport(it)) return ` The puzzle has been modified since it was imported, so it is not compared with the solution stored in the file.`;   // V1.1.5
""", 'note')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
