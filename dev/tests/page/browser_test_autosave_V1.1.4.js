#!/usr/bin/env node
// V1.1.4: autosave in a real browser (Chromium, Playwright): the page makes its own storage (IndexedDB), so after a reload the puzzle
// list, every change and the puzzle open last come back; opened from disk (file://) and served over http (as on GitHub Pages).
// Also V1.1.3's undo with real keys: Ctrl+Z, Ctrl+Z, Ctrl+Y, Ctrl+Y ends exactly where it started.
//   node tests/page/browser_test_autosave_V1.1.4.js [page.html]
'use strict';
const path = require('path'), http = require('http'), fs = require('fs');
const { chromium } = require('playwright');
const page_ = path.resolve(process.argv[2] || require('../../pagepath.js')());
let pass = 0, fail = 0;
const check = (ok, what, info) => { if(ok) pass++; else { fail++; console.log('FAIL:', what, info !== undefined ? '-> ' + JSON.stringify(info) : ''); } };
const state = p => p.evaluate(() => document.getElementById('debugJson').textContent);
const saved = p => p.waitForFunction(() => document.getElementById('saveStatus').textContent === 'All changes saved', null, { timeout: 5000 }).then(() => true, () => false);
async function cellClick(p, c, r){                                   // a click on tile (c, r): the tile goes empty / active
  const b = await p.locator('#puzzleSvg').boundingBox(), w = await p.evaluate(() => JSON.parse(document.getElementById('debugJson').textContent).puzzle.w);
  const cs = b.width / w; await p.mouse.click(b.x + (c + 0.5) * cs, b.y + (r + 0.5) * cs);
}
async function run(b, url, label){
  const ctx = await b.newContext(), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url); await p.waitForTimeout(500);
  check(await p.evaluate(() => document.getElementById('saveStatus').textContent) !== 'Autosave unavailable', label + ': autosave available');
  await cellClick(p, 0, 0); await cellClick(p, 2, 1); check(await saved(p), label + ': saved');
  const s1 = await state(p);
  await p.click('#newPuzzleBtn'); await p.waitForTimeout(100); await cellClick(p, 1, 1); check(await saved(p), label + ': second puzzle saved');
  const s2 = await state(p), active = await p.evaluate(() => document.getElementById('puzzleSelect').value), n = await p.evaluate(() => document.getElementById('puzzleSelect').options.length);
  await p.reload(); await p.waitForTimeout(600);
  check(await state(p) === s2, label + ': after a reload, the puzzle open last with its change');
  check(await p.evaluate(() => document.getElementById('puzzleSelect').value) === active && await p.evaluate(() => document.getElementById('puzzleSelect').options.length) === n, label + ': the same list, the same puzzle chosen');
  const first = await p.evaluate(() => document.getElementById('puzzleSelect').options[0].value);
  await p.selectOption('#puzzleSelect', first); await p.waitForTimeout(200);
  check(await state(p) === s1, label + ': the first puzzle kept its changes');
  // undo with real keys: two changes, Ctrl+Z Ctrl+Z, Ctrl+Y Ctrl+Y
  const s0 = await state(p);
  await cellClick(p, 3, 3); await p.waitForTimeout(350); await cellClick(p, 4, 2); await p.waitForTimeout(350);
  const sEnd = await state(p);
  await p.keyboard.press('Control+z'); await p.keyboard.press('Control+z');
  check(await state(p) === s0, label + ': Ctrl+Z twice: back to the start');
  await p.keyboard.press('Control+y'); await p.keyboard.press('Control+y');
  check(await state(p) === sEnd, label + ': Ctrl+Y twice: exactly the state after both changes');
  await p.keyboard.press('Control+z'); await p.keyboard.press('Control+z'); await p.keyboard.press('Control+Shift+Z'); await p.keyboard.press('Control+Shift+Z');
  check(await state(p) === sEnd, label + ': the same with Ctrl+Shift+Z');
  check(errs.length === 0, label + ': no script errors', errs);
  await ctx.close();
}
(async () => {
  const b = await chromium.launch();
  await run(b, 'file://' + page_, 'file');
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html' }); fs.createReadStream(page_).pipe(r); }).listen(0);
  await run(b, `http://127.0.0.1:${srv.address().port}/`, 'http'); srv.close();
  // a fresh browser profile starts empty (nothing shared between contexts)
  const ctx = await b.newContext(), p = await ctx.newPage(); await p.goto('file://' + page_); await p.waitForTimeout(400);
  check(await p.evaluate(() => JSON.parse(document.getElementById('debugJson').textContent).puzzle.active.flat().every(x => x)), 'a new browser profile starts with a full grid');
  await b.close();
  console.log(`autosave V1.1.4 browser: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
