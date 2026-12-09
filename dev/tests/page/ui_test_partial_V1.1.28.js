// V1.1.28 "Partial to solve marks": after a "Not unique" verdict the button adds a solve mark on every edge the solver proved (walls as
// wall marks, links as link marks), the next solve uses them, it is offered again once the marks are
// cleared, and after a cancelled run. Synthetic boards only.
// Usage: node tests/page/ui_test_partial_V1.1.28.js [page.html]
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
  window.storage = { get: async k => store.has(k) ? { key: k, value: store.get(k) } : null, set: async (k, v) => { store.set(k, v); return { key: k, value: v }; },
    delete: async k => { store.delete(k); return { key: k, deleted: true }; }, list: async () => ({ keys: [...store.keys()] }) };
  window.SVGSVGElement.prototype.createSVGPoint = function(){ return { x: 0, y: 0, matrixTransform(){ return { x: this.x, y: this.y }; } }; };
  window.SVGSVGElement.prototype.getScreenCTM = function(){ return { inverse(){ return this; } }; };
  const errors = [];
  window.addEventListener('error', e => errors.push(String(e.message)));
  await sleep(400);
  return { window, errors, $: id => window.document.getElementById(id) };
}
const verdict = $ => /^(Unique|Not unique|Impossible)/.test($('solverStatus').textContent);
async function solveAndWait($, maxMs){ $('solveBtn').click(); const t0 = Date.now(); await sleep(60); while(!verdict($) && Date.now() - t0 < (maxMs || 60000)) await sleep(40); return $('solverStatus').textContent; }
const shown = b => b.style.display !== 'none';
(async () => {
  // 6x2: an area number 2 in the top left corner (its piece and the wall around it are proved), the rest is free: many solutions
  const pz = { w: 6, h: 2, active: grid(6, 2), walls: [], roses: [], polyominoes: [], areaNumbers: [['0,0', 2], ['5,1', 1]] };
  const { window, errors, $ } = await boot(seedStore(pz));
  check('the button is hidden before any solve', !shown($('partialMarksBtn')));
  const v = await solveAndWait($);
  check('the puzzle is not unique', /^Not unique/.test(v), v);
  check('the button shows after "Not unique"', shown($('partialMarksBtn')));
  $('partialMarksBtn').click(); await sleep(100);
  const st = $('solverStatus').textContent;
  const m = /Added (\d+) solve marks? from this solve/.exec(st);
  check('it says how many solve marks it added', !!m && +m[1] > 0, st);
  check('the button goes away once used', !shown($('partialMarksBtn')));
  const v2 = await solveAndWait($);
  check('the next solve uses them', /solve marks? as true/.test(v2), v2);
  check('still not unique with the marks', /^Not unique/.test(v2), v2);
  check('no proved edge is left without a mark: no button', !shown($('partialMarksBtn')));
  $('clearSolveMarksBtn').click(); await sleep(50);
  await solveAndWait($);
  check('the button is back after clearing the marks and solving', shown($('partialMarksBtn')));
  // a cancelled run: a bigger free board with Mismatch, cancelled once it has proved something
  {
    const big = { w: 14, h: 14, active: grid(14, 14), walls: [], roses: [], polyominoes: [], areaNumbers: [['0,0', 2], ['13,13', 1], ['13,0', 3], ['0,13', 4]] };
    const b = await boot(seedStore(big, { precision: null, min: null, max: null, mismatch: true }));
    b.$('solveBtn').click();
    // Cancel as soon as the solver has proved an edge (its walls and links are drawn on the board as it goes)
    const t0 = Date.now();
    while(!verdict(b.$) && Date.now() - t0 < 20000 && !b.window.document.querySelector('.ded-walls rect, .ded-links *')) await sleep(5);
    if(!verdict(b.$)){
      b.$('cancelSolveBtn').click();
      const t1 = Date.now(); while(!/^Cancelled/.test(b.$('solverStatus').textContent) && Date.now() - t1 < 20000) await sleep(40);
      const s = b.$('solverStatus').textContent;
      check('the run is cancelled', /^Cancelled/.test(s), s);
      check('the button shows after Cancel', shown(b.$('partialMarksBtn')));
      b.$('partialMarksBtn').click(); await sleep(100);
      check('after Cancel it adds the proved edges as solve marks', /Added \d+ solve marks? from this solve/.test(b.$('solverStatus').textContent), b.$('solverStatus').textContent);
    } else console.log('(skipped the Cancel check: the board was solved before Cancel)');
    check('no page errors (cancelled run)', b.errors.length === 0, b.errors);
  }
  check('no page errors', errors.length === 0, errors);
  console.log(`\npartial to solve marks: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
