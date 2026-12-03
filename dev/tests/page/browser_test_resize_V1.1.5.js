#!/usr/bin/env node
// V1.1.5: the eight size arrows around the grid (one row / column more or less on a side, everything moves with it, what was on a
// removed row / column goes, 1..20, Ctrl+Z undoes it), and a stored solution of a puzzle modified since its import (synthetic 4x1 strip).
//   node tests/page/browser_test_resize_V1.1.5.js [page.html]
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const { chromium } = require('playwright');
const page_ = path.resolve(process.argv[2] || require('../../pagepath.js')());
let pass = 0, fail = 0;
const check = (ok, what, info) => { if(ok) pass++; else { fail++; console.log('FAIL:', what, info !== undefined ? '-> ' + JSON.stringify(info) : ''); } };
const RULES = { precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'glr-')), file = path.join(tmp, 'strip.glimmith.json');
fs.writeFileSync(file, JSON.stringify({ format: 'glimmith-puzzle', version: 1, puzzles: [{ name: 'Two dominoes', solutionWalls: ['v:1,0'],
  state: { puzzle: { w: 4, h: 1, active: [[1, 1, 1, 1]], walls: [], roses: [], polyominoes: [], areaNumbers: [['0,0', 2], ['3,0', 2]], palisades: [], compasses: [], watchtowers: [] },
           shapeBank: [], banShapes: [], sizeRules: RULES, solverLimits: { maxRegions: null, maxRegionSize: null } } }] }));
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 1600 } })).newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + page_); await p.waitForTimeout(500);
  const S = () => p.evaluate(() => JSON.parse(document.getElementById('debugJson').textContent).puzzle);
  const arrow = (side, d) => p.click(`.size-arrow[data-side="${side}"][data-d="${d}"]`).then(() => p.waitForTimeout(320));
  check(!(await p.isVisible('#puzzleW')) && !(await p.isVisible('#puzzleH')), 'no width / height fields in view');
  check(await p.locator('.size-arrow').count() === 8, 'eight arrows');
  { const s0 = await S(); check(s0.w === 6 && s0.h === 6, 'a new puzzle is 6x6 (V1.1.8)', [s0.w, s0.h]); }
  for(let i = 0; i < 4; i++){ await arrow('right', 1); await arrow('bottom', 1); }
  // clues on the corners of a 10x10 grid
  const put = async (c, r, k) => { const bb = await p.locator('#puzzleLayer').boundingBox(), w = (await S()).w, cs = bb.width / w; await p.mouse.move(bb.x + (c + .5) * cs, bb.y + (r + .5) * cs); await p.keyboard.press(k); await p.waitForTimeout(320); };
  await put(0, 0, '5'); await put(9, 9, '7');
  const wall = async () => { const bb = await p.locator('#puzzleLayer').boundingBox(), w = (await S()).w, cs = bb.width / w; await p.mouse.click(bb.x + 4 * cs, bb.y + 2.5 * cs); await p.waitForTimeout(320); };
  await wall();
  let s = await S(); const a0 = Object.fromEntries(s.areaNumbers), w0 = s.walls.map(x => x[0]);
  check(a0['0,0'] === 5 && a0['9,9'] === 7 && w0.length === 1, 'set up', [a0, w0]);
  await arrow('left', 1); s = await S(); let a = Object.fromEntries(s.areaNumbers);
  check(s.w === 11 && a['1,0'] === 5 && a['10,9'] === 7 && s.walls[0][0] === w0[0].replace(/:(\d+),/, (m, c) => ':' + (+c + 1) + ','), 'a column on the left: everything moves right', [s.w, a, s.walls]);
  check(s.active.every(row => row[0] === 1), 'the new column is active tiles');
  await arrow('top', 1); s = await S(); a = Object.fromEntries(s.areaNumbers);
  check(s.h === 11 && a['1,1'] === 5 && a['10,10'] === 7, 'a row at the top: everything moves down', a);
  await arrow('right', 1); await arrow('bottom', 1); s = await S(); a = Object.fromEntries(s.areaNumbers);
  check(s.w === 12 && s.h === 12 && a['1,1'] === 5, 'right and bottom: nothing moves', [s.w, s.h, a]);
  await arrow('left', -1); await arrow('left', -1); s = await S(); a = Object.fromEntries(s.areaNumbers);
  check(s.w === 10 && !Object.values(a).includes(5) && a['8,10'] === 7, 'two columns off the left: the clue on the second one goes', a);
  await p.keyboard.press('Control+z'); s = await S(); a = Object.fromEntries(s.areaNumbers);
  check(s.w === 11 && a['0,1'] === 5, 'Ctrl+Z brings the column and its clue back', [s.w, a]);
  for(let i = 0; i < 5; i++) await p.keyboard.press('Control+z');
  s = await S(); check(s.w === 10 && s.h === 10 && JSON.stringify(Object.fromEntries(s.areaNumbers)) === JSON.stringify(a0) && s.walls[0][0] === w0[0], 'Ctrl+Z all the way: the grid as it was', [s.w, s.h]);
  while((await S()).w < 20) await arrow('right', 1);
  s = await S(); check(s.w === 20 && await p.isDisabled('.size-arrow[data-side="right"][data-d="1"]') && await p.isDisabled('.size-arrow[data-side="left"][data-d="1"]'), 'at 20 the outward arrows of that axis are off', s.w);
  check(!(await p.isDisabled('.size-arrow[data-side="top"][data-d="1"]')), 'the other axis is not');
  // a stored solution
  await p.setInputFiles('#importFile', file); await p.waitForTimeout(800);
  const label = async () => { await p.click('#showFileSolutionBtn'); await p.waitForTimeout(150); return p.evaluate(() => [...document.querySelectorAll('#solverResults .solution-label')].map(x => x.textContent).find(t => t.startsWith(`The file's known solution`))); };
  const solve = async () => { await p.click('#solveBtn'); await p.waitForFunction(() => !document.getElementById('solveBtn').disabled && /tiling|impossible/i.test(document.getElementById('solverStatus').textContent), null, { timeout: 20000 }); return p.textContent('#solverStatus'); };
  check(await label() === `The file's known solution`, 'imported: the plain label');
  { const st0 = await solve(); check(/^Unique/.test(st0), 'imported: unique', st0); }   // (the status compares with the file only for game files: kind 'imported')
  await arrow('right', 1);
  check(await label() === `The file's known solution (the puzzle has been modified since)`, 'resized: the label says it was modified', await label());
  const st = await solve(); check(!/NOT the solution/.test(st), 'resized: no false warning', st);
  await p.keyboard.press('Control+z'); await p.waitForTimeout(100);
  check(await label() === `The file's known solution`, 'undone: the plain label again');
  await p.reload(); await p.waitForTimeout(600); await arrow('top', 1); await p.reload(); await p.waitForTimeout(600);
  check(await label() === `The file's known solution (the puzzle has been modified since)`, 'after a reload it still knows');
  // a game file (kind 'imported'): the status compares with the file, and says when the puzzle was modified since
  const gdir = fs.mkdtempSync(path.join(os.tmpdir(), 'glg-')), gfile = path.join(gdir, 'puzzle'); fs.copyFileSync(path.join(__dirname, '../../fixtures/bare_puzzle'), gfile);
  await p.setInputFiles('#importFile', gfile); await p.waitForTimeout(800);
  { const g0 = await solve(); check(/✓ It is the solution stored/.test(g0), 'game file: compared with the file', g0); }
  await arrow('bottom', 1);
  { const g1 = await solve(); check(/modified since it was imported/.test(g1) && !/NOT the solution/.test(g1) && !/✓/.test(g1), 'game file resized: the status says it was modified, no comparison', g1); }
  await p.keyboard.press('Control+z'); await p.waitForTimeout(100);
  { const g2 = await solve(); check(/✓ It is the solution stored/.test(g2), 'game file undone: compared again', g2); }
  check(errs.length === 0, 'no script errors', errs);
  await b.close(); console.log(`resize V1.1.5 browser: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
