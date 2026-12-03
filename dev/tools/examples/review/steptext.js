// the step view's text for each rule (what "Show example" boards show), without the "So the outlined edge is ..." sentence
const fs = require('fs'); const [page, rulesF, exF, out] = process.argv.slice(2);
const h = fs.readFileSync(page, 'utf8');
const a = h.indexOf('  const STEP_INFO = {'), b = h.indexOf('  // V1.0.13: tiny examples for each rule');
const STEP_INFO = new Function(h.slice(a, b) + '; return STEP_INFO;')();
const R = JSON.parse(fs.readFileSync(rulesF, 'utf8')), E = JSON.parse(fs.readFileSync(exF, 'utf8'));
const FACT = {
  'fact:label-join': w => `Every piece holds exactly ${w}. Even if they don’t touch yet, those tiles are the same piece, so they will be marked with the same color.`,
  'fact:area-pair': () => `Those two area numbers even if far away must be together, otherwise they would not have enough space for them in this closed space. We’ll mark them with the same color.`,
  'fact:split-cut': () => `Tiles of one piece that do not touch still have to connect at the end of the day. And every way to link them goes through those tiles, so they belong to that piece as well.`,
  'fact:clue-join': () => `The solver tried to make those two tiles different pieces and it breaks some rules on the way. They have to be the same piece and so will be the same color.`,
  'fact:pair-join': () => `The solver tried to make those two tiles different pieces and it breaks some rules on the way. They have to be the same piece and so will be the same color.`,
};
const res = {}, report = [];
for(const r of R){
  const k = r.key, ex = E[k];
  if(k.startsWith('fact:')){
    const f = FACT[k] || (() => `Even if far away, those two tiles must be the same piece, we’ll mark them the same color.`);
    let w = 'one of the area numbers';
    if(k === 'fact:label-join' && ex){ const p = ex.x[0].p, rr = ex.x[0].r || {}; w = rr.solitude ? 'one symbol' : (p.roses && p.roses.length ? 'one rose of each type' : w); }
    res[k] = f(w); continue;
  }
  const info = STEP_INFO[k];
  if(!info){ report.push('no step text: ' + k); continue; }
  // which kinds the example steps decide (walls, links); no example: both texts
  let W = !ex, L = !ex;
  if(ex) for(const x of ex.x){ for(const e of x.e) if(e.t === 'd' && e.r === k){ if(e.v === 'wall') W = true; else if(!(k === 'basic' && e.via === 'rule')) L = true; } }
  if(!W && !L){ W = L = true; report.push('no own edge in boards: ' + k); }
  // as the step view: walls only -> the wall text, links only -> the link text, else the text for any result
  const t = W && !L ? info[2] || info[1] : L && !W ? info[3] || info[1] : info[1];
  res[k] = t || [info[2], info[3]].filter(Boolean).join(' ');
}
fs.writeFileSync(out, JSON.stringify(res, null, 1)); console.log(report.join('\n')); console.log(Object.keys(res).length, 'texts');
