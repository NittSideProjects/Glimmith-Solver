// v174: rel-place (Boxy + walls that compare sizes, with a Maximum, Size Separation, Mingle Shape, Heterogeneous or Mismatch when the
// planted tiling obeys them). PLANTED puzzles: a random guillotine cut of a 3-8 x 3-8 board into rectangles (sometimes a missing tile
// region left out), walls that compare sizes on some piece borders (true for the planted tiling), a few plain walls. Checks: every
// deduction agrees with the planted tiling (it is a solution), the verdict is never "impossible", a unique verdict is the planted
// tiling. Counts the rel-place deductions.   usage: node fuzz/fuzz_relplace174.js [N=300] [seed=1]
'use strict';
const L = require('../fuzzlib.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
let bad = 0, deds = 0, rp = 0, runs = 0, made = 0, unique = 0, withRp = 0;
for(let i = 0; i < N; i++){
  const rnd = L.rng(seed0 * 7919 + i * 31 + 5);
  const w = 3 + Math.floor(rnd() * 6), h = 3 + Math.floor(rnd() * 6), active = L.makeGrid(w, h, 1);
  const rects = [], cut = (x0, y0, x1, y1) => {
    const W = x1 - x0 + 1, H = y1 - y0 + 1;
    if(W * H <= 1 + Math.floor(rnd() * 9) || (W === 1 && H === 1)){ rects.push([x0, y0, x1, y1]); return; }
    if((W >= H && W > 1) || H === 1){ const c = x0 + Math.floor(rnd() * (W - 1)); cut(x0, y0, c, y1); cut(c + 1, y0, x1, y1); }
    else { const c = y0 + Math.floor(rnd() * (H - 1)); cut(x0, y0, x1, c); cut(x0, c + 1, x1, y1); }
  };
  cut(0, 0, w - 1, h - 1);
  const pid = Array.from({ length: h }, () => Array(w).fill(-1)), size = rects.map(([a, b, c, d]) => (c - a + 1) * (d - b + 1));
  rects.forEach(([a, b, c, d], k) => { for(let y = b; y <= d; y++) for(let x = a; x <= c; x++) pid[y][x] = k; });
  if(rnd() < 0.2){ const k = Math.floor(rnd() * rects.length); const [a, b, c, d] = rects[k]; for(let y = b; y <= d; y++) for(let x = a; x <= c; x++) active[y][x] = 0; size[k] = 0; }
  const act = (x, y) => active[y][x] === 1;
  const walls = new Map();
  let sepOk = true, shapeOk = true;
  const dims = k => { const [a, b, c, d] = rects[k]; const p = c - a + 1, q = d - b + 1; return Math.min(p, q) + 'x' + Math.max(p, q); };
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++) for(const [dx, dy, o] of [[1, 0, 'v'], [0, 1, 'h']]){
    const X = x + dx, Y = y + dy; if(X >= w || Y >= h || !act(x, y) || !act(X, Y) || pid[y][x] === pid[Y][X]) continue;
    const sa = size[pid[y][x]], sb = size[pid[Y][X]], k = `${o}:${x},${y}`;
    if(sa === sb) sepOk = false; if(dims(pid[y][x]) === dims(pid[Y][X])) shapeOk = false;
    const r = rnd();
    if(r < 0.4) walls.set(k, 'diff' + Math.abs(sa - sb));
    else if(r < 0.55){ if(sa < sb) walls.set(k, 'lt'); else if(sa > sb) walls.set(k, 'gt'); else walls.set(k, 'diff0'); }
    else if(r < 0.62) walls.set(k, 'wall');
  }
  const live = size.filter(s => s > 0), allDiff = new Set(live).size === live.length;
  const dimsAll = rects.map((_, k) => size[k] ? dims(k) : null).filter(Boolean), mmOk = new Set(dimsAll).size === dimsAll.length;
  const maxS = Math.max(...live);
  const rules = { precision: null, min: null, max: rnd() < 0.8 ? maxS + (rnd() < 0.5 ? 0 : Math.floor(rnd() * 3)) : null, match: false, boxy: true,
    mingleArea: sepOk && rnd() < 0.6, mingleShape: shapeOk && rnd() < 0.3, heterogeneous: allDiff && rnd() < 0.3, mismatch: mmOk && rnd() < 0.3 };
  const puzzle = { w, h, active, walls, roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(), palisades: new Map(), compasses: new Map(), watchtowers: new Map() };
  const P = { puzzle, rules, bank: [], hints: null };
  made++;
  const sigPlanted = rects.map(([a, b, c, d], k) => { if(!size[k]) return null; const cs = []; for(let y = b; y <= d; y++) for(let x = a; x <= c; x++) cs.push(`${x},${y}`); return cs.sort().join(';'); }).filter(Boolean).sort().join('|');
  const PAGE = { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, exact: 'edge', edgeSteps: true, noScan: true };
  for(const [j, o] of [PAGE, { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true }].entries()){
    const r = L.deduce(P, Object.assign({ keepEvents: true, stopAtTwo: true }, o), 2, 400000);
    if(r.exceeded) continue; runs++;
    if(r.sols.length === 0){ bad++; if(bad <= 5) console.log('IMPOSSIBLE on a planted puzzle, opts', j, 'i', i, JSON.stringify(rules), JSON.stringify([...walls]), JSON.stringify(rects)); }
    if(r.sols.length === 1){ unique++; if(L.sig(r.sols[0]) !== sigPlanted){ bad++; if(bad <= 5) console.log('UNIQUE but not the planted tiling, opts', j, 'i', i); } }
    let here = 0;
    for(const ev of r.events){
      if(ev.type !== 'deduce') continue; deds++;
      if(ev.rule === 'rel-place'){ rp++; here++; }
      const sp = ev.spot, same = pid[sp.r1][sp.c1] === pid[sp.r2][sp.c2];
      if(same !== (ev.value === 'same')){ bad++; if(bad <= 5) console.log('UNSOUND', j, ev.value, sp.key, ev.rule, 'i', i, JSON.stringify(rules), JSON.stringify([...walls]), JSON.stringify(rects)); }
    }
    if(here) withRp++;
  }
}
console.log(`rel-place fuzz: planted ${made}, runs ${runs} (unique ${unique}, ${withRp} with rel-place), deductions checked ${deds} (rel-place ${rp}), problems ${bad}`);
process.exit(bad ? 1 : 0);
