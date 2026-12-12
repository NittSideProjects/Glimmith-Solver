#!/usr/bin/env node
// V1.1.35: a cancelled "Find all solutions" run shows its solutions as the 200 cap does (small cards, "Solution 1", ...), the
// only difference a "Show more" button under the first two that shows all the others. Real browser (Playwright + Chromium), synthetic board (12x6, Mismatch and Boxy: many tilings; cancelled 250 ms into the final search).
//   node tests/page/browser_test_moresols_V1.1.35.js [page.html]
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const { chromium } = require('playwright');
const page_ = path.resolve(process.argv[2] || require('../../pagepath.js')());
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'glm-'));
const f = path.join(tmp, 'many.glimmith.json'), w = 12, h = 6;
fs.writeFileSync(f, JSON.stringify({ format: 'glimmith-puzzle', version: 1, puzzles: [{ name: 'many', state: { puzzle: { w, h, active: Array.from({ length: h }, () => Array(w).fill(1)), walls: [], roses: [], polyominoes: [],
  areaNumbers: [], palisades: [], compasses: [], watchtowers: [] }, shapeBank: [], banShapes: [], sizeRules: { precision: null, min: null, max: null, mismatch: true, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: true, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, solverLimits: { maxRegions: null, maxRegionSize: null } } }] }));
(async () => {
  const b = await chromium.launch();
  try {
    const p = await (await b.newContext()).newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.goto('file://' + page_); await p.setInputFiles('#importFile', f); await p.waitForTimeout(600);
    await p.check('#findAllChk'); await p.click('#solveBtn');
    await p.waitForFunction(() => document.getElementById('cancelSolveBtn').style.display !== 'none', null, { timeout: 10000 });
    await p.waitForFunction(() => /final exact solve/.test(document.getElementById('solverStatus').textContent), null, { timeout: 60000, polling: 20 });
    await p.waitForTimeout(250); await p.click('#cancelSolveBtn', { timeout: 3000 }); await p.waitForTimeout(800);   // cancelled early in the final search
    const st = await p.evaluate(() => document.getElementById('solverStatus').textContent);
    const n = +((/(\d+) solution\(s\) found so far/.exec(st) || [])[1] || -1);
    const cards = () => p.evaluate(() => document.querySelectorAll('#solverResults .solution-card').length);
    const btn = () => p.evaluate(() => { const x = document.querySelector('#solverResults .more-solutions-btn'); return x ? x.textContent : null; });
    check(n > 2, 'the cancelled run found more than 2 solutions', st);
    const sizes = () => p.evaluate(() => [...document.querySelectorAll('#solverResults .solution-card svg')].map(x => Math.round(Math.max(+x.getAttribute('width'), +x.getAttribute('height')))));
    check(await cards() === 2 && (await btn() || '') === `Show ${n - 2} more`, 'two cards, then a Show more button', { cards: await cards(), btn: await btn() });
    const pos = await p.evaluate(() => { const c = document.querySelectorAll('#solverResults .solution-card'), r = document.querySelector('#solverResults .more-solutions-row');
      return { below: r.getBoundingClientRect().top >= c[1].getBoundingClientRect().bottom - 1, last: document.getElementById('solverResults').lastElementChild === r }; });
    check(pos.below && pos.last, 'the button is under the first two', pos);
    const s2 = await sizes();
    await p.click('#solverResults .more-solutions-btn');
    check(await cards() === n && await btn() === null, 'one click shows every solution, the button goes', { cards: await cards(), n });
    const labels = await p.evaluate(() => [...document.querySelectorAll('#solverResults .solution-label')].map(x => x.textContent));
    check(labels.every((t, i) => t === `Solution ${i + 1}`), 'labelled Solution 1, 2, ... as the 200 cap view', labels.slice(0, 3));
    const all = await sizes();
    check(all.length === n && all.every(v => v === all[0]) && s2[0] === all[0], 'every card the same small size, the first two too', all.slice(0, 4));
    check(!errors.length, 'no page errors', errors);
  } finally { await b.close(); }
  console.log(`\nmore solutions V1.1.35 browser: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
