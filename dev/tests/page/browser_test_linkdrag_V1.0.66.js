#!/usr/bin/env node
// V1.0.66: holding L places links like a wall drag (the author: holding L to place several in a row flickered on and off).
// Real browser (Playwright + Chromium; key repeat is sent as a second keydown with repeat = true). On the synthetic fixture
// fixtures/colors_V1.0.6.glimmith.json (6x6):
//   * puzzle links (custom rule): L down on a spot, more keydowns (repeat), the pointer passes 3 more spots of the row, L up:
//     the 4 spots are links; the same again starting on a link removes them all; walls already there are never touched;
//   * solve marks: the same with link marks.
//   node tests/page/browser_test_linkdrag_V1.0.66.js [page.html]
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const page_ = path.resolve(process.argv[2] || require('../../pagepath.js')());
const fixture = path.join(__dirname, '../../fixtures/colors_V1.0.6.glimmith.json');      // a 6x6 board
let pass = 0, fail = 0;
const check = (ok, what, info) => { if(ok) pass++; else { fail++; console.log('FAIL:', what, info !== undefined ? '-> ' + JSON.stringify(info) : ''); } };

(async () => {
  const b = await chromium.launch();
  try {
    const p = await (await b.newContext({ viewport: { width: 1400, height: 2000 } })).newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + page_); await p.setInputFiles('#importFile', fixture); await p.waitForTimeout(700);
    const cs = await p.evaluate(() => document.querySelector('#puzzleLayer rect').getAttribute('width') * 1 + 2);
    const L0 = await p.evaluate(() => document.querySelectorAll('#puzzleLayer .link-mark').length), W0 = await p.evaluate(() => document.querySelectorAll('#puzzleLayer rect[fill="var(--wall)"]').length);
    const at = ([o, c, r]) => p.evaluate(([x, y]) => { const s = document.getElementById('puzzleSvg'), vb = s.viewBox.baseVal, R = s.getBoundingClientRect();
      return [R.left + (x - vb.x) * R.width / vb.width, R.top + (y - vb.y) * R.height / vb.height]; }, o === 'v' ? [(c + 1) * cs, (r + 0.5) * cs] : [(c + 0.5) * cs, (r + 1) * cs]);
    const moveTo = async s => { const [x, y] = await at(s); await p.mouse.move(x - 2, y, { steps: 2 }); await p.mouse.move(x, y, { steps: 2 }); await p.waitForTimeout(30); };
    const row = [['v', 0, 2], ['v', 1, 2], ['v', 2, 2], ['v', 3, 2]];      // a row with no wall on these spots
    const keys = row.map(([o, c, r]) => `${o}:${c},${r}`);
    const drag = async () => {                                      // L held over the 4 spots, with key repeat on the way
      await moveTo(row[0]); await p.keyboard.down('l'); await p.keyboard.down('l'); await p.waitForTimeout(40);
      for(const s of row.slice(1)){ await moveTo(s); await p.keyboard.down('l'); }
      await p.keyboard.up('l'); await p.waitForTimeout(60);
    };
    const links = () => p.evaluate(() => document.querySelectorAll('#puzzleLayer .link-mark').length);
    const markLinks = () => p.evaluate(() => document.querySelectorAll('#puzzleLayer .solve-mark').length);
    const walls = () => p.evaluate(() => document.querySelectorAll('#puzzleLayer rect[fill="var(--wall)"]').length);
    const click = async s => { const [x, y] = await at(s); await p.mouse.click(x, y); await p.waitForTimeout(50); };

    // puzzle links (custom rule)
    await p.click('#customToggleBtn'); await p.waitForTimeout(80);
    const w0 = await walls();
    await click(row[2]);                                             // a wall on the way stays a wall
    check(await walls() === w0 + 1, 'a click put a wall on the third spot', [w0, await walls()]);
    await drag();
    check(await links() === 3 && await walls() === w0 + 1, 'holding L over 4 spots: links on the 3 free ones, the wall untouched', [await links(), await walls()]);
    await drag();
    check(await links() === 0 && await walls() === w0 + 1, 'holding L again from a link removes the links (the wall stays)', [await links(), await walls()]);
    await click(row[2]);
    check(await walls() === w0, 'the wall removed again', await walls());
    await moveTo(row[0]); await p.keyboard.down('l'); for(let i = 0; i < 6; i++) await p.keyboard.down('l'); await p.keyboard.up('l');
    check(await links() === 1, 'key repeat on one spot leaves one link (no flicker)', await links());
    await moveTo(row[0]); await p.keyboard.press('l');
    check(await links() === 0, 'a single L press on a link still removes it', await links());

    // solve marks
    await p.click('#solveModeBtn'); await p.waitForTimeout(80);
    await drag();
    check(await markLinks() === 4, 'solve marks: holding L over 4 spots marks 4 links', await markLinks());
    await drag();
    check(await markLinks() === 0, 'solve marks: holding L again from a link removes them', await markLinks());
    await moveTo(row[1]); await p.keyboard.down('l'); for(let i = 0; i < 6; i++) await p.keyboard.down('l'); await p.keyboard.up('l');
    check(await markLinks() === 1, 'solve marks: key repeat on one spot leaves one link mark', await markLinks());
    check(errs.length === 0, 'no page errors', errs);
  } finally { await b.close(); }
  console.log(`link drag V1.0.66 browser: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
