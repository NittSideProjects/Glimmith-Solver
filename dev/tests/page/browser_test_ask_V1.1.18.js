#!/usr/bin/env node
// V1.1.18: the asked edge, in a real browser (Playwright + Chromium, the page as a file:// URL). Imports a puzzle, starts the solve,
// waits for the exhaustive search, taps the given edge, then reports: the green edge shown, the status while checking, how long the
// answer took, whether the run left the exhaustive search, the verdict, and the step "Checked at your request" in the step view.
// The puzzle must be one where the exhaustive search runs long enough to tap (no puzzle is shipped: game puzzles stay out of the repo).
//   node tests/page/browser_test_ask_V1.1.18.js <page.html> <puzzle.glimmith.json> <edge key, e.g. v:7,0>
const { chromium } = require('playwright');
const [page_, file, key] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const out = {};
  try {
    const p = await (await b.newContext({ viewport: { width: 1400, height: 1000 } })).newPage();
    const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.goto('file://' + page_);
    await p.setInputFiles('#importFile', file); await p.waitForTimeout(800);
    const t0 = Date.now();
    await p.click('#solveBtn');
    await p.waitForFunction(() => /final exact solve/.test(document.getElementById('solverStatus').textContent), null, { timeout: 120000, polling: 50 });
    out.exhaustiveAtMs = Date.now() - t0;
    out.statusBefore = await p.evaluate(() => document.getElementById('solverStatus').textContent.replace(/.*· /, '').slice(0, 60));
    // the edge's middle, in screen coordinates
    const xy = await p.evaluate(k => {
      document.getElementById('puzzleSvg').scrollIntoView({ block: 'center' }); const svg = document.getElementById('puzzleSvg'), W = +k.split('|')[1], vb = svg.viewBox.baseVal, cs = (vb.width + 2 * vb.x) / W, [k0] = [k.split('|')[0]], [o, cr] = k0.split(':'), [c, r] = cr.split(',').map(Number);
      const pt = svg.createSVGPoint(); pt.x = o === 'v' ? (c + 1) * cs : (c + 0.5) * cs; pt.y = o === 'v' ? (r + 0.5) * cs : (r + 1) * cs;
      const s = pt.matrixTransform(svg.getScreenCTM()); return [s.x, s.y];
    }, key + '|' + JSON.parse(require('fs').readFileSync(file, 'utf8')).puzzles[0].state.puzzle.w);
    out.under = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); const svg = document.getElementById('puzzleSvg'); return { tag: e && e.tagName, inSvg: !!(e && svg.contains(e)), pe: getComputedStyle(svg).pointerEvents, cls: e && e.getAttribute('class') }; }, xy);
    await p.evaluate(() => { window.__pd = 0; document.getElementById('puzzleSvg').addEventListener('pointerdown', () => window.__pd++, true); });
    await p.mouse.click(xy[0], xy[1]);
    out.pointerdowns = await p.evaluate(() => window.__pd);
    await p.waitForTimeout(150);
    out.greenShown = await p.evaluate(() => document.querySelectorAll('.ded-focus > *').length);
    out.statusWhile = await p.evaluate(() => document.getElementById('solverStatus').textContent.replace(/.*· /, ''));
    const ta = Date.now();
    await p.waitForFunction(() => document.querySelectorAll('.ded-focus > *').length === 0, null, { timeout: 60000, polling: 50 });
    out.answerMs = Date.now() - ta;
    await p.waitForTimeout(300);
    out.statusAfter = await p.evaluate(() => document.getElementById('solverStatus').textContent.slice(0, 40));
    out.toast = await p.evaluate(() => { const t = document.querySelector('.toast, #toast'); return t ? t.textContent : null; });
    await p.waitForFunction(() => /Unique|Not unique|Impossible|unique/.test(document.getElementById('solverStatus').textContent) && document.getElementById('cancelSolveBtn').style.display === 'none', null, { timeout: 300000, polling: 100 });
    out.totalMs = Date.now() - t0;
    out.verdict = await p.evaluate(() => document.getElementById('solverStatus').textContent.slice(0, 40));
    await p.click('#stepsBtn'); await p.waitForTimeout(800);
    out.askedStep = await p.evaluate(() => { document.getElementById('stepsFirst').click(); const seen = {}; let hit = null;
      for(let i = 0; i < 3000; i++){ const k = document.getElementById('stepsKicker').textContent, c = document.getElementById('stepsCounter').textContent; seen[k] = (seen[k] || 0) + 1;
        if(k.includes('your request') && !hit) hit = { at: c, title: document.getElementById('stepsCapTitle').textContent, text: document.getElementById('stepsCapText').textContent };
        const prev = c; document.getElementById('stepsNext').click(); if(document.getElementById('stepsCounter').textContent === prev) break; }
      return { hit, kickers: seen }; });
    out.errors = errors;
  } catch(e){ out.error = String(e).slice(0, 300); }
  finally { await b.close(); console.log(JSON.stringify(out)); }
})();
