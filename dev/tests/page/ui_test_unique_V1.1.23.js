// V1.1.23 "Make unique": the button after a "Not unique" verdict, the settings dialog (clue types, Use puzzle clues, Add / Remove /
// Modify, max amount of changes), a run on the page thread (jsdom has no worker), the new puzzles "<name>-uniq1..3" in the list and
// that they are unique, Stop, and the button going away when the puzzle is edited. Synthetic boards only.
// Usage: node tests/page/ui_test_unique_V1.1.23.js [page.html]
const fs = require('fs');
const { JSDOM } = require('jsdom');
const file = process.argv[2] || require('../../pagepath.js')();
let pass = 0, fail = 0;
const check = (name, cond, extra) => { console.log((cond ? 'ok  ' : 'FAIL') + ' ' + name); if(cond) pass++; else { fail++; console.log('FAIL:', name, extra !== undefined ? '-> ' + JSON.stringify(extra) : ''); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const html = fs.readFileSync(file, 'utf8');
const grid = (w, h) => Array.from({ length: h }, () => Array(w).fill(1));

function seedStore(pz, rules){
  const store = new Map();
  store.set('glimmith:puzzle:v1', JSON.stringify(pz));
  store.set('glimmith:shapebank:v1', JSON.stringify([]));
  store.set('glimmith:sizerules:v1', JSON.stringify(rules || { precision: null, min: null, max: null }));
  return store;
}
async function boot(store){
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'http://localhost/' });
  const { window } = dom;
  window.storage = {
    get: async k => store.has(k) ? { key: k, value: store.get(k) } : null,
    set: async (k, v) => { store.set(k, v); return { key: k, value: v }; },
    delete: async k => { store.delete(k); return { key: k, deleted: true }; },
    list: async () => ({ keys: [...store.keys()] })
  };
  window.SVGSVGElement.prototype.createSVGPoint = function(){ return { x: 0, y: 0, matrixTransform(){ return { x: this.x, y: this.y }; } }; };
  window.SVGSVGElement.prototype.getScreenCTM = function(){ return { inverse(){ return this; } }; };
  const errors = [];
  window.addEventListener('error', e => errors.push(String(e.message)));
  await sleep(400);
  const $ = id => window.document.getElementById(id);
  return { window, errors, $ };
}
const verdict = $ => /^(Unique|Not unique|Impossible)/.test($('solverStatus').textContent);
async function solveAndWait($, maxMs){ $('solveBtn').click(); const t0 = Date.now(); await sleep(60); while(!verdict($) && Date.now() - t0 < (maxMs || 60000)) await sleep(40); return $('solverStatus').textContent; }
const muBusy = $ => !$('muStop').hidden;
async function muWait($, maxMs){ const t0 = Date.now(); await sleep(50); while(muBusy($) && Date.now() - t0 < maxMs) await sleep(50); return !muBusy($); }
const options = $ => [...$('puzzleSelect').options].map(o => ({ id: o.value, name: o.textContent }));

(async () => {
  // a 4x4 board, two area numbers 4: many solutions
  const pz = { w: 4, h: 4, active: grid(4, 4), walls: [], roses: [], polyominoes: [], areaNumbers: [['0,0', 4], ['3,3', 4]] };
  const { window, errors, $ } = await boot(seedStore(pz));
  check('the button is hidden before any solve', $('makeUniqueBtn').style.display === 'none');
  const v = await solveAndWait($);
  check('the puzzle is not unique', /^Not unique/.test(v), v);
  check('the button shows after "Not unique"', $('makeUniqueBtn').style.display !== 'none');
  $('makeUniqueBtn').click(); await sleep(50);
  check('the dialog opens', $('uniqueDialog').open || $('uniqueDialog').hasAttribute('open'));
  const opts0 = [...$('muTypeSelect').options].map(o => o.value);
  check('the drop-down lists the clue types and the puzzle borders, not links without custom rules', ['wall', 'delta', 'gemini', 'ineq', 'diff', 'rose', 'polyomino', 'area', 'palisade', 'compass', 'watchtower', 'border'].every(t => opts0.includes(t)) && !opts0.includes('link'), opts0);
  check('Add, Remove, Modify are on, the limit is 5', $('muAdd').checked && $('muRemove').checked && $('muModify').checked && $('muMax').value === '5');
  $('muStart').click(); await sleep(50);
  check('no clue type: a message, no run', /at least one clue type/.test($('muStatus').textContent) && !muBusy($), $('muStatus').textContent);
  $('muUsePuzzle').click(); await sleep(20);
  const chips = () => [...$('muTypes').querySelectorAll('.mu-chip')].map(c => c.firstChild.textContent);
  check('"Use puzzle clues" takes the area numbers only', JSON.stringify(chips()) === '["Area number"]', chips());
  $('muTypeSelect').value = 'compass'; $('muTypeSelect').dispatchEvent(new window.Event('change')); await sleep(20);
  check('a type chosen in the drop-down becomes a chip and leaves the drop-down', chips().includes('Compass') && ![...$('muTypeSelect').options].some(o => o.value === 'compass'), chips());
  $('muTypes').querySelector('.mu-chip button').click(); await sleep(20);
  check('a chip can be removed', JSON.stringify(chips()) === '["Compass"]', chips());
  $('muUsePuzzle').click(); await sleep(20);
  $('muAdd').checked = false; $('muRemove').checked = false; $('muModify').checked = false;
  $('muStart').click(); await sleep(50);
  check('no action: a message, no run', /Add, Remove or Modify/.test($('muStatus').textContent) && !muBusy($), $('muStatus').textContent);
  $('muAdd').checked = true; $('muRemove').checked = true; $('muModify').checked = true; $('muMax').value = '3';
  const before = options($).length;
  $('muStart').click();
  const finished = await muWait($, 300000);
  check('the search ends', finished, $('muStatus').textContent);
  const st = $('muStatus').textContent;
  check('it reports what it added', /Added to the puzzle list/.test(st) && /My puzzle-uniq1 \(fewest changes\)/.test(st), st);
  console.log('     ' + st.split('\n').join('\n     '));
  const after = options($);
  const uniqs = after.filter(o => /-uniq[123]$/.test(o.name));
  check('one to three new puzzles named <name>-uniqN', uniqs.length >= 1 && uniqs.length <= 3 && after.length === before + uniqs.length, after.map(o => o.name));
  check('they come right after the puzzle', after.findIndex(o => o.name === 'My puzzle') + 1 === after.findIndex(o => o.name === 'My puzzle-uniq1'), after.map(o => o.name));
  check('the change lists name changes only of the chosen types', st.split('\n').filter(l => /^\s+(Added|Removed|Modified)/.test(l)).every(l => /Area number|Compass/.test(l)), st);
  check('the editors are usable again', $('puzzlePanel').style.pointerEvents !== 'none' && !$('solveBtn').disabled);
  $('muClose').click(); await sleep(20);
  check('the dialog closes', !($('uniqueDialog').open || $('uniqueDialog').hasAttribute('open')));
  // every new puzzle is unique
  for(const u of uniqs){
    const sel = $('puzzleSelect'); sel.value = u.id; sel.dispatchEvent(new window.Event('change')); await sleep(80);
    const vv = await solveAndWait($, 120000);
    check(`${u.name} is unique`, /^Unique/.test(vv), vv);
    check(`${u.name} has no "Make unique" button`, $('makeUniqueBtn').style.display === 'none');
  }
  // back to the original: Stop keeps what was found
  const sel = $('puzzleSelect'); sel.value = after.find(o => o.name === 'My puzzle').id; sel.dispatchEvent(new window.Event('change')); await sleep(80);
  await solveAndWait($);
  $('makeUniqueBtn').click(); await sleep(30);
  $('muStart').click(); await sleep(150);
  $('muStop').click();
  const stopped = await muWait($, 60000);
  check('Stop ends the search', stopped, $('muStatus').textContent);
  check('after Stop the dialog says what happened', /Stopped|Added to the puzzle list/.test($('muStatus').textContent), $('muStatus').textContent);
  $('muClose').click(); await sleep(20);
  // an edit hides the button
  await solveAndWait($);
  check('the button is back after the verdict', $('makeUniqueBtn').style.display !== 'none');
  window.document.getElementById('clearMarkersBtn').click(); await sleep(80);
  check('editing the puzzle hides the button', $('makeUniqueBtn').style.display === 'none');
  check('no page errors', errors.length === 0, errors);
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
