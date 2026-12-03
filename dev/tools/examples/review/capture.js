const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1400, height: 1200 }, colorScheme: 'light' });
  await p.goto('file://' + process.argv[2]); await p.waitForTimeout(600);
  await p.click('#allExamplesBtn');
  await p.waitForFunction(n => document.querySelectorAll('#examplePop .ex-card').length >= n, +process.argv[3], { timeout: 60000 });
  const cards = await p.evaluate(() => {
    const PROPS = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity', 'stroke-opacity', 'font-size', 'font-family', 'font-weight', 'text-anchor', 'dominant-baseline'];
    const inline = svg => { const c = svg.cloneNode(true); const src = [svg, ...svg.querySelectorAll('*')], dst = [c, ...c.querySelectorAll('*')];
      src.forEach((el, i) => { const cs = getComputedStyle(el); const st = PROPS.map(k => { const v = cs.getPropertyValue(k); return v ? `${k}:${v}` : ''; }).filter(Boolean).join(';'); dst[i].setAttribute('style', st); dst[i].removeAttribute('class'); });
      const r = svg.getBoundingClientRect(); c.setAttribute('width', Math.round(r.width)); c.setAttribute('height', Math.round(r.height)); return c.outerHTML; };
    return [...document.querySelectorAll('#examplePop .ex-card')].map(card => ({
      title: card.querySelector('.ex-title').textContent, text: card.querySelector('.ex-text').textContent,
      boards: [...card.querySelectorAll('.ex-case')].map(cs => ({ num: cs.querySelector('.ex-num').textContent, svg: inline(cs.querySelector('svg')), names: [...cs.children].filter(x => x.tagName !== 'svg' && !x.classList.contains('ex-num')).map(x => x.textContent.trim()).filter(Boolean).join(' · ') })) }));
  });
  fs.writeFileSync(process.argv[4], JSON.stringify(cards)); console.log(cards.length, 'cards', cards.reduce((s, c) => s + c.boards.length, 0), 'boards', fs.statSync(process.argv[4]).size, 'bytes');
  await b.close(); })();
