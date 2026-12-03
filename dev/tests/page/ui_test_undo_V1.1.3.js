// V1.1.3: Ctrl+Z undoes the last change of the puzzle (walls, clues, Reset grid, solve marks, rules), Ctrl+Y / Ctrl+Shift+Z redo it;
// a burst of changes (a drag, a typed number) is one step; each puzzle of the list keeps its own history; a text field keeps its own undo.
// node tests/page/ui_test_undo_V1.1.3.js [page.html]
const fs = require('fs');
const { JSDOM } = require('jsdom');
const file = process.argv[2] || require('../../pagepath.js')();
let pass = 0, fail = 0;
const check = (name, cond, extra) => { if(cond) pass++; else { fail++; console.log('FAIL:', name, extra !== undefined ? '-> ' + JSON.stringify(extra) : ''); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const dom = new JSDOM(fs.readFileSync(file, 'utf8'), { runScripts: 'dangerously', pretendToBeVisual: true, url: 'http://localhost/' });
  const { window } = dom; const store = new Map();
  window.storage = { get: async k => store.has(k) ? { key: k, value: store.get(k) } : null, set: async (k, v) => { store.set(k, v); return { key: k, value: v }; },
                     delete: async k => { store.delete(k); return { key: k, deleted: true }; }, list: async () => ({ keys: [...store.keys()] }) };
  window.SVGSVGElement.prototype.createSVGPoint = function(){ return { x: 0, y: 0, matrixTransform(){ return { x: this.x, y: this.y }; } }; };
  window.SVGSVGElement.prototype.getScreenCTM = function(){ return { inverse(){ return this; } }; };
  const errors = []; window.addEventListener('error', e => errors.push(String(e.message)));
  await sleep(300);
  const doc = window.document, $ = id => doc.getElementById(id);
  const raw = () => JSON.parse($('debugJson').textContent);
  const walls = () => Object.fromEntries(raw().puzzle.walls), areas = () => Object.fromEntries(raw().puzzle.areaNumbers);
  const move = (x, y) => $('puzzleSvg').dispatchEvent(new window.MouseEvent('pointermove', { clientX: x, clientY: y, bubbles: true }));
  const key = (k, o = {}) => { window.dispatchEvent(new window.KeyboardEvent('keydown', Object.assign({ key: k, bubbles: true, cancelable: true }, o))); window.dispatchEvent(new window.KeyboardEvent('keyup', Object.assign({ key: k, bubbles: true }, o))); };
  const undo = () => key('z', { ctrlKey: true }), redo = () => key('y', { ctrlKey: true }), redo2 = () => key('Z', { ctrlKey: true, shiftKey: true });
  const CS = 42, seamV = (c, r) => move((c + 1) * CS + 0.5, r * CS + CS / 2), cell = (c, r) => move(c * CS + CS / 2, r * CS + CS / 2);
  const settle = () => sleep(320);
  check('page loaded without script errors', errors.length === 0, errors);
  const start = JSON.stringify(raw().puzzle);
  undo(); check('nothing to undo at the start', JSON.stringify(raw().puzzle) === start);

  seamV(2, 1); key('d'); await settle();
  cell(4, 4); key('5'); await settle();
  check('delta and area number placed', walls()['v:2,1'] === 'delta' && areas()['4,4'] === 5, [walls(), areas()]);
  undo(); check('undo: the area number goes', !('4,4' in areas()) && walls()['v:2,1'] === 'delta', [walls(), areas()]);
  undo(); check('undo again: the delta goes', !('v:2,1' in walls()) && JSON.stringify(raw().puzzle) === start);
  redo(); check('Ctrl+Y: the delta again', walls()['v:2,1'] === 'delta');
  redo2(); check('Ctrl+Shift+Z: the area number again', areas()['4,4'] === 5);
  redo(); check('nothing more to redo', areas()['4,4'] === 5 && walls()['v:2,1'] === 'delta');
  // a change not yet recorded (within 250 ms) is undone at once
  seamV(6, 6); key('g'); undo(); check('a change undone before its pause', !('v:6,6' in walls()) && walls()['v:2,1'] === 'delta', walls());
  await settle();
  // Reset grid
  const before = JSON.stringify(raw().puzzle);
  $('resetPuzzleBtn').click(); await settle();
  check('reset empties the grid', Object.keys(walls()).length === 0 && Object.keys(areas()).length === 0);
  undo(); check('undo brings back what Reset grid removed', JSON.stringify(raw().puzzle) === before);
  // a new change after an undo drops the redo
  undo(); cell(1, 1); key('3'); await settle(); redo();
  check('a new change after undo: no redo of the old one', areas()['1,1'] === 3 && !('4,4' in areas()), areas());
  // a rule (Mismatch added, then its chip removed)
  $('ruleType').value = 'mismatch'; $('addRuleBtn').click(); $('ruleType').blur && $('ruleType').blur(); await settle();
  check('Mismatch on', raw().sizeRules.mismatch === true);
  doc.querySelector('#ruleChips .rule-chip button').click(); await settle();
  check('Mismatch removed', raw().sizeRules.mismatch === false);
  undo(); check('undo brings the rule back', raw().sizeRules.mismatch === true);
  undo(); check('undo again: the rule was never added', raw().sizeRules.mismatch === false && areas()['1,1'] === 3);
  // in a text field the browser's undo is left alone
  const nameF = $('puzzleName'); const keep = JSON.stringify(raw().puzzle);
  if(nameF){ nameF.focus(); undo(); check('Ctrl+Z in a text field does not undo the puzzle', JSON.stringify(raw().puzzle) === keep); nameF.blur(); }
  // each puzzle keeps its own history
  const sel = $('puzzleSelect'), firstId = sel.value;
  $('newPuzzleBtn') && $('newPuzzleBtn').click(); await settle();
  if(sel.value !== firstId){
    undo(); check('a new puzzle has nothing to undo', Object.keys(areas()).length === 0);
    cell(2, 2); key('4'); await settle(); undo(); check('undo on the second puzzle', !('2,2' in areas()));
    sel.value = firstId; sel.dispatchEvent(new window.Event('change', { bubbles: true })); await settle();
    undo(); check('back on the first puzzle, its own history goes on', !('1,1' in areas()), areas());
  } else check('new puzzle button', false);
  check('no script errors', errors.length === 0, errors);
  console.log(`undo V1.1.3 UI: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
