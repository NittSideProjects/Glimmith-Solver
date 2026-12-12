#!/usr/bin/env node
// V1.1.37 in a real browser (Playwright + Chromium), synthetic board (12x6, Mismatch and Boxy):
//   * Make unique's status counts the seconds on its own, also while no version gets solved;
//   * the final search's "solutions found so far" counts a solution held back for the steps (with Find all off it goes past 0
//     before the run ends).
//   node tests/page/browser_test_clock_V1.1.37.js [page.html]
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const { chromium } = require('playwright');
const page_ = path.resolve(process.argv[2] || require('../../pagepath.js')());
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'glc-'));
const f = path.join(tmp, 'many.glimmith.json'), w = 12, h = 6;
fs.writeFileSync(f, JSON.stringify({ format: 'glimmith-puzzle', version: 1, puzzles: [{ name: 'many', state: { puzzle: { w, h, active: Array.from({ length: h }, () => Array(w).fill(1)), walls: [], roses: [], polyominoes: [],
  areaNumbers: [], palisades: [], compasses: [], watchtowers: [] }, shapeBank: [], banShapes: [], sizeRules: { precision: null, min: null, max: null, mismatch: true, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: true, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, solverLimits: { maxRegions: null, maxRegionSize: null } } }] }));
(async () => {
  const b = await chromium.launch();
  try {
    const p = await (await b.newContext()).newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.goto('file://' + page_); await p.setInputFiles('#importFile', f); await p.waitForTimeout(600);
    // the held solution counted: sample the status line during a normal solve
    await p.click('#solveBtn');
    const counts = new Set(); let end = '';
    for(let i = 0; i < 3000; i++){
      const t = await p.evaluate(() => document.getElementById('solverStatus').textContent);
      const m = /· (\d+) solutions? found so far ·/.exec(t); if(m) counts.add(+m[1]);
      if(/^(Unique|Not unique|Impossible)/.test(t)){ end = t; break; }
      await p.waitForTimeout(5);
    }
    check(/^Not unique/.test(end), 'the board is not unique', end.slice(0, 40));
    check([...counts].some(c => c >= 1), 'the count went past 0 during the final search (held solution counted)', [...counts]);
    // Make unique: the clock runs between solved versions
    await p.click('#makeUniqueBtn'); await p.click('#muUsePuzzle'); await p.selectOption('#muTypeSelect', 'compass'); await p.fill('#muMax', '3');
    await p.click('#muStart');
    const samples = [];
    for(let i = 0; i < 30; i++){ await p.waitForTimeout(100); samples.push(await p.textContent('#muStatus')); }
    const secs = samples.map(s => { const m = /· (\d+\.\d)s$/.exec(s); return m ? +m[1] : null; }).filter(x => x !== null);
    const evals = samples.map(s => { const m = /^Searching: (\d+) versions solved/.exec(s); return m ? +m[1] : null; });
    let tickWithoutEval = false;
    for(let i = 1; i < samples.length; i++) if(evals[i] !== null && evals[i] === evals[i - 1] && samples[i] !== samples[i - 1]) tickWithoutEval = true;
    check(secs.length >= 25 && secs.every((x, i) => i === 0 || x >= secs[i - 1]) && secs[secs.length - 1] - secs[0] >= 2, 'Make unique: the seconds count up all along', secs.slice(0, 6));
    check(tickWithoutEval, 'the time moves on while no new version is solved', samples.slice(0, 4));
    if(!(await p.evaluate(() => document.getElementById('muStop').hidden))) await p.click('#muStop');
    await p.waitForFunction(() => document.getElementById('muStop').hidden, null, { timeout: 120000, polling: 100 });
    const after = await p.textContent('#muStatus'); await p.waitForTimeout(400);
    check(after === await p.textContent('#muStatus'), 'the clock stops when the search ends');
    check(!errors.length, 'no page errors', errors);
  } finally { await b.close(); }
  console.log(`\nclock V1.1.37 browser: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
