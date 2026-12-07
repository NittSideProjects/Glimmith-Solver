#!/usr/bin/env python3
"""Page V1.1.22 -> V1.1.23: core v163 (patch_core163.py), "Make unique" (the author, 7 Dec 2026).
After a "Not unique" verdict a "Make unique…" button opens a settings dialog: the clue types the solver may change (a drop-down, chosen
types shown as chips; "Use puzzle clues" takes every type the puzzle already has, never the puzzle borders), what it may do (Add,
Remove, Modify, all on), and the max amount of changes (5). The search (makeUnique in the core) runs in the solver's worker; Stop keeps
what it found. Up to three versions go in the puzzle list right after the puzzle: "<name>-uniq1" (fewest changes), "-uniq2" (the
fastest to solve), "-uniq3" (the slowest to solve); a version that fills two roles is added once. The solve marks are not used (they
are not part of the puzzle) and the new puzzles have none.
Usage: python3 patch_ui_V1.1.23.py glimmith_solver_V1.1.22.html glimmith_solver_V1.1.23.html --reference dev/reference/solver-core.v163.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core163 import patch as core_patch

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

src = open(sys.argv[1], encoding='utf8').read()
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
core = rep(core, "v163 = v162 + Make unique", "v163 (V1.1.23) = v162 + Make unique", 'banner')
src = src[:a] + core + src[b:]

# CSS
src = rep(src, "  .credits-actions{ display:flex; justify-content:flex-end; margin-top:14px; }\n",
"""  .credits-actions{ display:flex; justify-content:flex-end; margin-top:14px; }
  .unique-dialog{ max-width:540px; }                                    /* V1.1.23: Make unique */
  .mu-row{ display:flex; flex-wrap:wrap; gap:8px 14px; align-items:center; margin:8px 0; font-size:14px; }
  .mu-chips{ display:flex; flex-wrap:wrap; gap:6px; margin:4px 0; min-height:26px; }
  .mu-chip{ display:inline-flex; align-items:center; gap:2px; padding:2px 2px 2px 10px; border:1px solid var(--seam); border-radius:13px; font-size:13px; }
  .mu-chip button{ padding:0 7px; min-height:0; line-height:18px; border:none; background:none; color:inherit; cursor:pointer; }
  .mu-row input[type=number]{ width:64px; }
  .mu-status{ font-size:13px; line-height:1.5; margin:8px 0 0; white-space:pre-line; }
  .mu-actions{ display:flex; justify-content:flex-end; gap:8px; margin-top:14px; }
""", 'css')

# dialog markup
src = rep(src, '  <dialog id="creditsDialog" class="credits-dialog" aria-labelledby="creditsTitle">',
"""  <dialog id="uniqueDialog" class="credits-dialog unique-dialog" aria-labelledby="uniqueTitle">
    <h2 id="uniqueTitle">Make unique</h2>
    <p>The solver looks for versions of this puzzle that have exactly one solution, by adding, removing or modifying clues. The best ones go in the puzzle list as new puzzles.</p>
    <div class="mu-row"><select id="muTypeSelect" aria-label="Clue types the solver may change"></select><button type="button" class="subtle" id="muUsePuzzle">Use puzzle clues</button></div>
    <div class="mu-chips" id="muTypes"></div>
    <div class="mu-row">
      <label class="checkfield"><input type="checkbox" id="muAdd" checked> Add</label>
      <label class="checkfield"><input type="checkbox" id="muRemove" checked> Remove</label>
      <label class="checkfield"><input type="checkbox" id="muModify" checked> Modify</label>
    </div>
    <div class="mu-row"><label for="muMax">Max amount of changes</label><input id="muMax" type="number" min="1" max="8" value="5"></div>
    <p class="hint">Each add, remove or modify costs 1, moving a clue costs 2 (a remove and an add). A compass is modified one direction at a time. Tiles are written (column, row), counted from the top left.</p>
    <div class="mu-status" id="muStatus" role="status"></div>
    <div class="mu-actions"><button type="button" class="primary" id="muStart">Start</button><button type="button" class="subtle" id="muStop" hidden>Stop</button><button type="button" id="muClose">Close</button></div>
  </dialog>
  <dialog id="creditsDialog" class="credits-dialog" aria-labelledby="creditsTitle">""", 'dialog')

# the button in the solver panel
src = rep(src, '    <button id="stepsBtn" class="subtle" style="display:none; margin-top:12px;">Show the step-by-step reasoning</button>',
'    <button id="stepsBtn" class="subtle" style="display:none; margin-top:12px;">Show the step-by-step reasoning</button>\n'
'    <button id="makeUniqueBtn" class="subtle" style="display:none; margin-top:12px;" title="Find versions of this puzzle that have exactly one solution">Make unique…</button>', 'button')

# the worker and the page thread run makeUnique for a job with mode 'unique'
src = rep(src, "        gen = deduceSolve(m.w, m.h, ctx, m.special, Object.assign({}, m.opts, { stopScan: () => skip }));",
"        gen = m.mode === 'unique' ? makeUnique(m, m.mu, { shouldStop: () => skip })                     // V1.1.23\n"
"          : deduceSolve(m.w, m.h, ctx, m.special, Object.assign({}, m.opts, { stopScan: () => skip }));", 'worker')
src = rep(src, "      const gen = deduceSolve(job.w, job.h, buildSolverContext(job.puzzle, job.bank, job.rules, job.hints, job.ban), job.special, Object.assign({}, job.opts, pageOpts));",
"      const gen = job.mode === 'unique' ? makeUnique(job, job.mu, { shouldStop: () => !!(pageOpts && pageOpts.stopScan && pageOpts.stopScan()) })      // V1.1.23\n"
"        : deduceSolve(job.w, job.h, buildSolverContext(job.puzzle, job.bank, job.rules, job.hints, job.ban), job.special, Object.assign({}, job.opts, pageOpts));", 'page thread')

# offered after a "Not unique" verdict, hidden with the step view
src = rep(src, "    offerSteps(solutions);\n  }\n", "    offerSteps(solutions);\n    offerUnique();                                                      // V1.1.23\n  }\n", 'offer')
src = rep(src, "    const b = document.getElementById('stepsBtn'); if(!b) return;\n",
"    const mb = document.getElementById('makeUniqueBtn'); if(mb) mb.style.display = 'none';     // V1.1.23\n"
"    const b = document.getElementById('stepsBtn'); if(!b) return;\n", 'hide')
src = rep(src, "  function offerSteps(solutions){\n",
"""  function offerUnique(){ const b = document.getElementById('makeUniqueBtn'); if(b){ b.style.display = 'inline-block'; b.disabled = false; } }      // V1.1.23
  function offerSteps(solutions){
""", 'offerUnique')

# the dialog
MU_JS = r"""
  // ================= V1.1.23: MAKE UNIQUE (core v163: makeUnique) =================
  const MU_LABEL = { wall: 'Wall', link: 'Link', delta: 'Delta wall', gemini: 'Gemini wall', ineq: 'Inequality wall', diff: 'Difference wall', rose: 'Rose', polyomino: 'Polyomino', area: 'Area number', palisade: 'Palisade', compass: 'Compass', watchtower: 'Watchtower', border: 'Puzzle borders' };
  const MU_ORDER = ['wall', 'delta', 'gemini', 'ineq', 'diff', 'link', 'rose', 'polyomino', 'area', 'palisade', 'compass', 'watchtower', 'border'];
  const MU_DIR = { n: 'north', e: 'east', s: 'south', w: 'west' };
  const muChosen = new Set();
  let muRunning = false, muStopAsked = false, muSrc = null;
  function muStoredPuzzle(pz){
    return JSON.parse(JSON.stringify({ w: pz.w, h: pz.h, active: pz.active, walls: [...pz.walls], roses: [...pz.roses], polyominoes: [...pz.polyominoes], areaNumbers: [...pz.areaNumbers],
      palisades: [...pz.palisades], compasses: [...pz.compasses], watchtowers: [...pz.watchtowers] }));
  }
  function muTile(key){ const [c, r] = key.split(',').map(Number); return `(${c + 1}, ${r + 1})`; }
  function muWhere(ch){
    if(ch.type === 'watchtower'){ const [x, y] = ch.key.split(',').map(Number); return `at the corner above left of (${x + 1}, ${y + 1})`; }
    if(/^[vh]:/.test(ch.key)){ const [c, r, c2, r2] = muEdgeTiles(ch.key); return `between (${c + 1}, ${r + 1}) and (${c2 + 1}, ${r2 + 1})`; }
    return `on ${muTile(ch.key)}`;
  }
  function muValue(type, v, dir){
    if(v === null || v === undefined) return dir ? `${MU_DIR[dir]} empty` : '';
    if(type === 'compass') return `${MU_DIR[dir]} ${v}`;
    if(type === 'polyomino') return `${v.cells.length}-tile shape`;
    if(type === 'palisade') return v === '2c' ? '2 (corner)' : v === '2s' ? '2 (straight)' : String(v);
    if(type === 'ineq') return v === 'lt' ? '<' : '>';
    if(type === 'diff') return String(v).slice(4);
    if(type === 'rose') return `type ${v}`;
    if(type === 'area' || type === 'watchtower') return String(v);
    return '';
  }
  function muChangeText(ch){
    const name = MU_LABEL[ch.type] || ch.type, val = muValue(ch.type, ch.value, ch.dir);
    if(ch.type === 'border') return ch.op === 'add' ? `Tile ${muTile(ch.key)} added to the puzzle` : `Tile ${muTile(ch.key)} removed from the puzzle`;
    if(ch.op === 'add') return `Added ${name}${val ? ' ' + val : ''} ${muWhere(ch)}`;
    if(ch.op === 'remove') return `Removed ${name} ${muWhere(ch)}`;
    return `Modified ${name} ${muWhere(ch)}: ${muValue(ch.type, ch.old, ch.dir)} to ${val}`;
  }
  function muRender(){
    const sel = document.getElementById('muTypeSelect'), box = document.getElementById('muTypes');
    const custom = document.body.classList.contains('show-custom') || [...puzzle.walls.values()].includes('link');
    sel.innerHTML = '';
    const first = document.createElement('option'); first.value = ''; first.textContent = 'Add a clue type…'; sel.appendChild(first);
    for(const t of MU_ORDER){ if(muChosen.has(t) || (t === 'link' && !custom)) continue; const o = document.createElement('option'); o.value = t; o.textContent = MU_LABEL[t]; sel.appendChild(o); }
    sel.value = '';
    box.innerHTML = '';
    for(const t of MU_ORDER){
      if(!muChosen.has(t)) continue;
      const chip = document.createElement('span'); chip.className = 'mu-chip'; chip.textContent = MU_LABEL[t];
      const x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', `Remove ${MU_LABEL[t]}`); x.disabled = muRunning;
      x.addEventListener('click', () => { muChosen.delete(t); muRender(); });
      chip.appendChild(x); box.appendChild(chip);
    }
    sel.disabled = muRunning;
    for(const id of ['muUsePuzzle', 'muAdd', 'muRemove', 'muModify', 'muMax', 'muClose']) document.getElementById(id).disabled = muRunning;
    document.getElementById('muStart').hidden = muRunning; document.getElementById('muStop').hidden = !muRunning;
  }
  function muSetStatus(t){ document.getElementById('muStatus').textContent = t; }
  async function muRun(){
    if(muRunning) return;
    if(solverRunning){ showToast('Wait for the solver to finish (or cancel it) first'); return; }
    if(!muChosen.size){ muSetStatus('Choose at least one clue type.'); return; }
    const add = document.getElementById('muAdd').checked, remove = document.getElementById('muRemove').checked, modify = document.getElementById('muModify').checked;
    if(!add && !remove && !modify){ muSetStatus('Choose at least one of Add, Remove or Modify.'); return; }
    const maxCost = clamp(parseInt(document.getElementById('muMax').value, 10) || 5, 1, 8);
    document.getElementById('muMax').value = maxCost;
    const limits = readSolverLimits(); if(!limits) return;
    const cfg = readDeduceSettings();
    const base = activeItem(); if(!base) return;
    saveActiveIntoLibrary();
    const baseName = base.name;
    const job = { mode: 'unique', w: puzzle.w, h: puzzle.h, puzzle, bank: bank.map(s => ({ id: s.id, cells: s.cells })), rules: sizeRules, hints: limits.hints, ban: banShapesData(), special: collectSpecialEdges(),
      opts: { testMs: cfg.testMs, restart: cfg.restart, order: cfg.order, focusMode: cfg.focusMode, nearShare: cfg.nearShare, useWitness: cfg.useWitness, stopAtTwo: true, nodeBudget: NODE_BUDGET, exact: cfg.exact, portfolio: cfg.portfolio, edgeSteps: true, noScan: true },
      mu: { types: [...muChosen], add, remove, modify, maxCost } };
    muRunning = true; muStopAsked = false; solverRunning = true;
    setEditorsDisabled(true); setSolveButtonsDisabled(true); document.getElementById('makeUniqueBtn').disabled = true;
    muRender(); muSetStatus('Starting…');
    let done = null, err = null;
    const t0 = performance.now();
    try {
      muSrc = solverSource(job, { stopScan: () => muStopAsked });
      let slice = performance.now();
      while(true){
        const nx = muSrc.next();
        if(nx === null){ await muSrc.wait(250); continue; }
        if(nx.done) break;
        const v = nx.value;
        if(v && v.type === 'mu-progress'){
          const best = v.best !== null ? ` (fewest changes so far: ${v.best})` : '';
          muSetStatus(`Searching: ${v.evals} versions solved, ${v.found} unique found${best} · ${((performance.now() - t0) / 1000).toFixed(1)}s`);
        } else if(v && v.type === 'mu-done'){ done = v; break; }
        if(performance.now() - slice > 30){ await new Promise(r => setTimeout(r, 0)); slice = performance.now(); }
      }
    } catch(e){ err = e; }
    try { if(muSrc) muSrc.stop(); } catch(e){}
    muSrc = null; muRunning = false; solverRunning = false;
    setEditorsDisabled(false); setSolveButtonsDisabled(false); document.getElementById('makeUniqueBtn').disabled = false;
    muRender();
    if(err || !done){ muSetStatus('Make unique stopped on an error: ' + String(err && err.message || err || 'no result')); return; }
    const secs = s => (s / 1000).toFixed(s < 10000 ? 2 : 1) + 's';
    if(!done.found){
      const why = { unique: 'This puzzle already has exactly one solution.', impossible: 'This puzzle has no solution, Make unique only works on puzzles with several solutions.',
        slow: 'The solver could not find two solutions of this puzzle in time.', stopped: 'Stopped before any unique version was found.' }[done.why]
        || `No unique version found within ${maxCost} change${maxCost === 1 ? '' : 's'} with these clue types. Try more clue types or a higher limit.`;
      muSetStatus(why);
      return;
    }
    const roles = [['least', 'fewest changes'], ['fastest', 'fastest to solve'], ['slowest', 'slowest to solve']];
    const lines = [], seenV = new Map();
    let at = library.items.indexOf(base) + 1, added = 0;
    roles.forEach(([role, what], i) => {
      const f = done[role]; if(!f) return;
      const name = `${baseName}-uniq${i + 1}`, sig = JSON.stringify(muStoredPuzzle(f.puzzle));
      if(seenV.has(sig)){ lines.push(`${name} (${what}) is ${seenV.get(sig)}, not added twice.`); return; }
      seenV.set(sig, name);
      const st = JSON.parse(JSON.stringify(base.state)); st.puzzle = muStoredPuzzle(f.puzzle); st.solveMarks = [];
      library.items.splice(at++, 0, { id: 'p' + (library.nextId++), kind: 'own', name, state: st }); added++;
      const parts = [f.adds ? `${f.adds} add${f.adds === 1 ? '' : 's'}` : '', f.removes ? `${f.removes} remove${f.removes === 1 ? '' : 's'}` : '', f.modifies ? `${f.modifies} modif${f.modifies === 1 ? 'y' : 'ies'}` : ''].filter(Boolean).join(', ');
      lines.push(`${name} (${what}): ${f.cost} change${f.cost === 1 ? '' : 's'} (${parts}), solved in ${secs(f.ms)}.\n  ` + f.changes.map(muChangeText).join('\n  '));
    });
    renderLibrary(); scheduleSave();
    const head = (done.why === 'stopped' ? 'Stopped. ' : '') + `${done.found} unique version${done.found === 1 ? '' : 's'} found (${done.evals} versions solved, ${secs(done.ms)}). Added to the puzzle list:`;
    muSetStatus(head + '\n' + lines.join('\n'));
    showToast(`${added} new puzzle${added === 1 ? '' : 's'} in the list`);
  }
  function setupMakeUnique(){
    const dlg = document.getElementById('uniqueDialog'), openBtn = document.getElementById('makeUniqueBtn');
    const show = () => { muRender(); if(!muRunning) muSetStatus(''); if(typeof dlg.showModal === 'function'){ if(!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', ''); };
    const hide = () => { if(muRunning) return; if(typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); openBtn.focus(); };
    openBtn.addEventListener('click', show);
    document.getElementById('muClose').addEventListener('click', hide);
    dlg.addEventListener('cancel', e => { if(muRunning) e.preventDefault(); });
    dlg.addEventListener('click', e => { if(e.target === dlg) hide(); });
    document.getElementById('muTypeSelect').addEventListener('change', e => { if(e.target.value){ muChosen.add(e.target.value); muRender(); } });
    document.getElementById('muUsePuzzle').addEventListener('click', () => {
      const types = new Set(muClues(puzzle).map(cl => cl.type));
      if(!types.size){ muSetStatus('This puzzle has no clues yet.'); return; }
      for(const t of types) if(t !== 'border') muChosen.add(t);
      muRender();
    });
    document.getElementById('muStart').addEventListener('click', () => { muRun(); });
    document.getElementById('muStop').addEventListener('click', () => { muStopAsked = true; if(muSrc) muSrc.skip(); muSetStatus('Stopping, keeping what was found…'); });
  }

  // ---------------- INIT ----------------"""
src = rep(src, "\n  // ---------------- INIT ----------------", MU_JS, 'mu js')
src = rep(src, "    {                                                                        // v53: credits dialog\n",
"    setupMakeUnique();                                                       // V1.1.23\n    {                                                                        // v53: credits dialog\n", 'setup call')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
