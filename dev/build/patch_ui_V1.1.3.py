#!/usr/bin/env python3
"""Page V1.1.2 -> V1.1.3: Ctrl+Z (undo) and Ctrl+Y / Ctrl+Shift+Z (redo) while making a puzzle (the author: "it will go to the last
thing that was done (and always remember)": placing / removing clues, walls, ..., the Reset grid button, solve marks).

Every change of the puzzle already ends in scheduleSave(). 250 ms after the last one (a drag or a typed number is one step), the
whole puzzle state (liveSnapshot: grid, walls, clues, solve marks, shape bank, Omits, rules, limits) is compared with the one before;
if it differs, the one before goes on the puzzle's undo list. Each puzzle of the list keeps its own history, for as long as the page
is open, every step (up to 5000). Undo / redo puts a state back (applyState, as switching puzzles does) and clears the solver's
results. In a text field the browser's own undo is left alone. While the solver runs it does nothing (the editors are locked).
No solver change (core v147). Usage: python3 patch_ui_V1.1.3.py glimmith_solver_V1.1.2.html glimmith_solver_V1.1.3.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

rep("""        <span><kbd>Ctrl</kbd>pocket size</span>
""", """        <span><kbd>Ctrl</kbd>pocket size</span>
        <span><kbd>Ctrl</kbd><kbd>Z</kbd>undo</span>
        <span><kbd>Ctrl</kbd><kbd>Y</kbd>redo</span>
""", 'keys')
rep("""  function scheduleSave(){
    setSavedIndicator('saving');""", """  function scheduleSave(){
    clearTimeout(undoTimer); undoTimer = setTimeout(undoRecord, 250);   // V1.1.3: one undo step per burst of changes
    setSavedIndicator('saving');""", 'scheduleSave')
rep("""  function activeItem(){ return library.items.find(i => i.id === library.activeId) || null; }""",
    """  function activeItem(){ return library.items.find(i => i.id === library.activeId) || null; }
  // V1.1.3: undo / redo. Per puzzle of the list: past states, future states (after an undo), the state now (as JSON text)
  const undoHist = new Map(), UNDO_MAX = 5000;
  let undoTimer = null;
  const undoNow = () => JSON.stringify(liveSnapshot());
  function undoOf(){ let h = undoHist.get(library.activeId); if(!h){ h = { past: [], future: [], cur: null }; undoHist.set(library.activeId, h); } return h; }
  function undoBase(){ undoOf().cur = undoNow(); }                    // the state now, with no step (a switch, the start, an undo)
  function undoRecord(){
    clearTimeout(undoTimer); undoTimer = null;
    const h = undoOf(), s = undoNow();
    if(h.cur === null){ h.cur = s; return; }
    if(s === h.cur) return;
    h.past.push(h.cur); if(h.past.length > UNDO_MAX) h.past.shift();
    h.cur = s; h.future = [];
  }
  function undoStep(dir){                                             // -1 undo, +1 redo
    if(solverRunning) return;
    if(undoTimer !== null) undoRecord();                              // a change not recorded yet is the last step
    const h = undoOf(), from = dir < 0 ? h.past : h.future, to = dir < 0 ? h.future : h.past;
    if(!from.length || h.cur === null) return;
    to.push(h.cur);
    applyState(JSON.parse(from.pop()));
    refreshAfterSwitch();                                             // draws it all again, clears the solver's results, sets h.cur
    scheduleSave(); clearTimeout(undoTimer); undoTimer = null;
  }""", 'undo')
rep("""    renderPuzzle(); renderBank(); renderBan(); renderRuleChips(); updateRuleValueVisibility(); renderLibrary(); updateDebug();
  }
  function switchPuzzle(id){""", """    renderPuzzle(); renderBank(); renderBan(); renderRuleChips(); updateRuleValueVisibility(); renderLibrary(); updateDebug();
    undoBase();                                                         // V1.1.3
  }
  function switchPuzzle(id){""", 'refresh')
rep("""    window.addEventListener('keydown', e => {
      if(solverRunning) return;
      let tag = document.activeElement && document.activeElement.tagName;""", """    window.addEventListener('keydown', e => {                          // V1.1.3: Ctrl+Z undo, Ctrl+Y / Ctrl+Shift+Z redo (not in a text field)
      if(!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const k = e.key.toLowerCase(), a = document.activeElement, tg = a && a.tagName;
      if(k !== 'z' && k !== 'y') return;
      if(tg === 'INPUT' || tg === 'TEXTAREA' || (a && a.isContentEditable)) return;
      e.preventDefault();
      undoStep(k === 'y' || e.shiftKey ? 1 : -1);
    });
    window.addEventListener('keydown', e => {
      if(solverRunning) return;
      let tag = document.activeElement && document.activeElement.tagName;""", 'keys handler')
rep("""    renderRuleChips();
    renderLibrary();
  }

  window.addEventListener('DOMContentLoaded', init);""", """    renderRuleChips();
    renderLibrary();
    undoBase();                                                         // V1.1.3: the puzzle as loaded is where undo stops
  }

  window.addEventListener('DOMContentLoaded', init);""", 'init')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
