#!/usr/bin/env node
// V1.1.30: in Solve marks mode, holding the left button on a tile and dragging over the tiles puts link marks between them; the right
// button takes them off (the author, 12 Dec 2026). Real browser (Playwright + Chromium), on the synthetic fixture
// fixtures/colors_V1.0.6.glimmith.json (6x6; puzzle walls on v:4,2 and on h:0,1, h:0,3):
//   * a left drag along row 2 marks the 4 free spots and skips the puzzle wall; a wall mark on the way is never replaced;
//   * a right drag the other way, in one fast jump, takes the links off and leaves the wall mark;
//   * a column drag skips the puzzle walls; a plain click on a tile changes nothing; no context menu, no page error.
//   node tests/page/browser_test_celldrag_V1.1.30.js [page.html]
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const page_ = path.resolve(process.argv[2] || require('../../pagepath.js')());
const fixture = path.join(__dirname, '../../fixtures/colors_V1.0.6.glimmith.json');
let pass = 0, fail = 0;
const check = (ok, what, info) => { if(ok) pass++; else { fail++; console.log('FAIL:', what, info !== undefined ? '-> ' + JSON.stringify(info) : ''); } };

(async () => {
  const b = await chromium.launch();
  try {
    const p = await (await b.newContext({ viewport: { width: 1400, height: 2000 } })).newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + page_); await p.setInputFiles('#importFile', fixture); await p.waitForTimeout(700);
    const cs = await p.evaluate(() => document.querySelector('#puzzleLayer rect').getAttribute('width') * 1 + 2);
    const toPage = (x, y) => p.evaluate(([x, y]) => { const s = document.getElementById('puzzleSvg'), vb = s.viewBox.baseVal, R = s.getBoundingClientRect();
      return [R.left + (x - vb.x) * R.width / vb.width, R.top + (y - vb.y) * R.height / vb.height]; }, [x, y]);
    const tile = (c, r) => toPage((c + 0.5) * cs, (r + 0.5) * cs), spot = (o, c, r) => toPage(o === 'v' ? (c + 1) * cs : (c + 0.5) * cs, o === 'v' ? (r + 0.5) * cs : (r + 1) * cs);
    // the solve marks drawn on the grid: link marks are short (half a tile), wall marks run along the whole spot
    const marks = () => p.evaluate(cs => { const out = { link: 0, wall: 0 };
      for(const m of document.querySelectorAll('#puzzleLayer .solve-mark')){ const L = Math.max(+m.getAttribute('width'), +m.getAttribute('height')); out[L < cs * 0.75 ? 'link' : 'wall']++; }
      return out; }, cs);
    const drag = async (path, button, steps) => {
      const [x0, y0] = await tile(...path[0]); await p.mouse.move(x0, y0); await p.mouse.down({ button });
      for(const t of path.slice(1)){ const [x, y] = await tile(...t); await p.mouse.move(x, y, { steps }); await p.waitForTimeout(20); }
      await p.mouse.up({ button }); await p.waitForTimeout(60);
    };
    await p.click('#solveModeBtn'); await p.waitForTimeout(80);
    check(await p.evaluate(() => !document.getElementById('solveHint2').hidden), 'the drag hint shows in Solve marks mode');

    const [cx, cy] = await tile(2, 2); await p.mouse.click(cx, cy); await p.waitForTimeout(50);
    check(JSON.stringify(await marks()) === '{"link":0,"wall":0}', 'a plain click on a tile changes nothing', await marks());

    await drag([[0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2]], 'left', 3);
    check(JSON.stringify(await marks()) === '{"link":4,"wall":0}', 'left drag along row 2: 4 links, the puzzle wall skipped', await marks());

    await drag([[5, 2], [0, 2]], 'right', 1);                          // one fast jump over the whole row
    check(JSON.stringify(await marks()) === '{"link":0,"wall":0}', 'right drag back in one jump: the links are gone', await marks());

    const [wx, wy] = await spot('v', 1, 2); await p.mouse.click(wx, wy); await p.waitForTimeout(50);   // a wall mark on the way
    await drag([[0, 2], [3, 2]], 'left', 6);
    check(JSON.stringify(await marks()) === '{"link":2,"wall":1}', 'left drag over a wall mark: links on the 2 free spots, the wall mark stays', await marks());
    await drag([[3, 2], [0, 2]], 'right', 6);
    check(JSON.stringify(await marks()) === '{"link":0,"wall":1}', 'right drag: links off, the wall mark stays', await marks());

    await drag([[0, 0], [0, 5]], 'left', 10);
    check(JSON.stringify(await marks()) === '{"link":3,"wall":1}', 'column drag: 3 links, the 2 puzzle walls skipped', await marks());

    const menu = await p.evaluate(() => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true }); document.getElementById('puzzleSvg').dispatchEvent(e); return e.defaultPrevented; });
    check(menu, 'no context menu on the grid in Solve marks mode');
    await p.click('#solveModeBtn'); await p.waitForTimeout(80);
    const menuOff = await p.evaluate(() => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true }); document.getElementById('puzzleSvg').dispatchEvent(e); return e.defaultPrevented; });
    check(!menuOff, 'the context menu is back outside Solve marks mode');
    check(errs.length === 0, 'no page errors', errs);
  } finally { await b.close(); }
  console.log(`tile drag V1.1.30 browser: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
