#!/usr/bin/env node
// V1.1.23 "Make unique" in a real browser (Playwright + Chromium, page opened as a file:// URL): the search runs in a Web Worker,
// the page keeps painting while it runs, the new puzzles "<name>-uniq1..3" land in the list and are unique, and Stop ends a worker run.
// Synthetic board only.   node tests/page/browser_test_unique_V1.1.23.js [page.html]
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const { chromium } = require('playwright');
const page_ = path.resolve(process.argv[2] || require('../../pagepath.js')());
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what); if(ok) pass++; else { fail++; if(info !== undefined) console.log('  -> ' + JSON.stringify(info)); } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'glu-'));
const file = path.join(tmp, 'two fours.glimmith.json');
const rules = { precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false };
fs.writeFileSync(file, JSON.stringify({ format: 'glimmith-puzzle', version: 1, puzzles: [{ name: 'two fours', state: { puzzle: { w: 4, h: 4, active: Array.from({ length: 4 }, () => Array(4).fill(1)),
  walls: [], roses: [], polyominoes: [], areaNumbers: [['0,0', 4], ['3,3', 4]], palisades: [], compasses: [], watchtowers: [] }, shapeBank: [], banShapes: [], sizeRules: rules, solverLimits: { maxRegions: null, maxRegionSize: null } } }] }));
const verdict = p => p.waitForFunction(() => /^(Unique|Not unique|Impossible)/.test(document.getElementById('solverStatus').textContent), null, { timeout: 120000, polling: 100 });
(async () => {
  const b = await chromium.launch();
  try {
    const p = await (await b.newContext()).newPage();
    const info = { workers: 0, errors: [] }; p.on('worker', () => info.workers++); p.on('pageerror', e => info.errors.push(e.message));
    await p.goto('file://' + page_);
    await p.setInputFiles('#importFile', file); await p.waitForTimeout(600);
    await p.click('#solveBtn'); await verdict(p);
    check(/^Not unique/.test(await p.textContent('#solverStatus')), 'the board is not unique');
    await p.click('#makeUniqueBtn'); await p.click('#muUsePuzzle'); await p.selectOption('#muTypeSelect', 'compass'); await p.fill('#muMax', '3');
    const w0 = info.workers;
    await p.evaluate(() => { window.__gap = 0; let last = performance.now(); clearInterval(window.__iv); window.__iv = setInterval(() => { const n = performance.now(); window.__gap = Math.max(window.__gap, n - last); last = n; }, 10); });
    await p.click('#muStart');
    await p.waitForFunction(() => document.getElementById('muStop').hidden, null, { timeout: 300000, polling: 100 });
    const st = await p.textContent('#muStatus');
    check(info.workers > w0, 'Make unique runs in a worker', info);
    check(await p.evaluate(() => window.__gap) < 250, 'the page keeps painting during the search', await p.evaluate(() => window.__gap));
    check(/Added to the puzzle list/.test(st), 'it reports the new puzzles', st);
    const names = await p.$$eval('#puzzleSelect option', os => os.map(o => ({ id: o.value, name: o.textContent })));
    const uniqs = names.filter(o => /^two fours-uniq[123]$/.test(o.name));
    check(uniqs.length >= 1, 'new puzzles "two fours-uniqN" in the list', names.map(o => o.name));
    await p.click('#muClose');
    for(const u of uniqs){
      await p.selectOption('#puzzleSelect', u.id); await p.waitForTimeout(300);
      await p.click('#solveBtn'); await verdict(p);
      check(/^Unique/.test(await p.textContent('#solverStatus')), `${u.name} is unique`);
    }
    // Stop ends a worker run
    await p.selectOption('#puzzleSelect', names.find(o => o.name === 'two fours').id); await p.waitForTimeout(300);
    await p.click('#solveBtn'); await verdict(p);
    await p.click('#makeUniqueBtn'); await p.click('#muStart'); await p.waitForTimeout(300);
    const t0 = Date.now(); await p.click('#muStop');
    await p.waitForFunction(() => document.getElementById('muStop').hidden, null, { timeout: 30000, polling: 50 });
    check(Date.now() - t0 < 5000, 'Stop ends the worker run quickly', Date.now() - t0);
    check(!info.errors.length, 'no page errors', info.errors);
  } finally { await b.close(); }
  console.log(`\nbrowser make unique: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
