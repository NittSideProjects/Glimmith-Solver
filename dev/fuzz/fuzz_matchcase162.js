// v162 Match orientation probe fuzz: planted boards of two congruent pieces (a random piece A of 3-8 tiles and a turned / mirrored /
// moved copy B of it, the board = A + B, up to 18 tiles), one rose in each piece (so Match knows there are two), sometimes an extra
// hole-free cell or a moved rose (mutants: often no tiling or several). Run as the page runs (edge steps, no scan). Every verdict is
// compared with the independent oracle (all tilings), every deduction and every fact must hold in ALL oracle tilings; counts the
// match-iso decisions of the deduction.
//   node fuzz/fuzz_matchcase162.js [N=300] [seed=1]     (GLIMMITH_CORE picks the core)
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
const FS = [(x, y) => [x, y], (x, y) => [-x, y], (x, y) => [x, -y], (x, y) => [-x, -y], (x, y) => [y, x], (x, y) => [-y, x], (x, y) => [y, -x], (x, y) => [-y, -x]];
let made = 0, bad = 0, deds = 0, dedBad = 0, facts = 0, factBad = 0, tried = 0, isoDeds = 0, withIso = 0; const tally = [0, 0, 0];
for(let i = 0; made < N && tried < N * 200; i++){
  tried++;
  const R = L.rng(seed0 * 7919 + i), pick = a => a[Math.floor(R() * a.length)];
  // piece A: a random polyomino
  const size = 3 + Math.floor(R() * (+process.env.MC_SIZE || 6)), A = [[0, 0]], has = new Set(['0,0']);
  for(let g = 0; g < 100 && A.length < size; g++){ const [x, y] = pick(A), [dx, dy] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), k = (x + dx) + ',' + (y + dy); if(!has.has(k)){ has.add(k); A.push([x + dx, y + dy]); } }
  // B = an isometry of A, moved so that it touches A without overlap
  const f = pick(FS), B0 = A.map(([x, y]) => f(x, y));
  const tx = Math.floor(R() * 9) - 4, ty = Math.floor(R() * 9) - 4;
  const B = B0.map(([x, y]) => [x + tx, y + ty]);
  if(B.some(([x, y]) => has.has(x + ',' + y))) continue;
  if(!B.some(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => has.has((x + dx) + ',' + (y + dy))))) continue;
  const all = A.concat(B), mx = Math.min(...all.map(p => p[0])), my = Math.min(...all.map(p => p[1]));
  const cells = all.map(([x, y]) => [x - mx, y - my]);
  const w = Math.max(...cells.map(p => p[0])) + 1, h = Math.max(...cells.map(p => p[1])) + 1;
  if(w * h > 49 || cells.length > (+process.env.MC_TILES || 18)) continue;
  const active = L.makeGrid(w, h, 0); for(const [x, y] of cells) active[y][x] = 1;
  const roses = new Map();
  const a = pick(cells.slice(0, A.length)), b = pick(cells.slice(A.length));
  roses.set(a.join(','), 1); roses.set(b.join(','), 1);
  if(R() < 0.25){ const k = pick([...roses.keys()]), free = cells.filter(c => !roses.has(c.join(','))); roses.delete(k); roses.set(pick(free).join(','), 1); }
  const puzzle = { w, h, active, walls: new Map(), roses, polyominoes: new Map(), areaNumbers: new Map(), palisades: new Map(), compasses: new Map(), watchtowers: new Map() };
  const P = { puzzle, rules: { precision: null, min: null, max: null, match: true }, bank: [], hints: null };
  const sols = O.oracle(P, 200000, 20000); if(!sols || sols.length >= 200000) continue;
  made++;
  const sigs = sols.map(O.sigCells); tally[Math.min(sols.length, 2)]++;
  const r = L.deduce(P, { edgeSteps: true, noScan: true, keepEvents: true }, 2, 400000);
  if(r.exceeded) continue;
  const want = Math.min(sols.length, 2);
  if(!(r.sols.length === want && r.sols.every(s => sigs.includes(L.sig(s))))){ bad++; console.log('VERDICT MISMATCH seed', seed0 * 7919 + i, 'oracle', sols.length, 'got', r.sols.length); }
  const together = (sg, p, q) => sg.split('|').some(x => { const cs = x.split(';'); return cs.includes(p) && cs.includes(q); });
  let iso = 0;
  for(const ev of r.events){
    if(ev.type === 'deduce'){
      deds++; if(ev.rule === 'match-iso' && ev.source !== 'search'){ isoDeds++; iso++; }
      const sp = ev.spot, p = `${sp.c1},${sp.r1}`, q = `${sp.c2},${sp.r2}`;
      for(const sg of sigs) if(together(sg, p, q) !== (ev.value === 'same')){ dedBad++; console.log('UNSOUND', ev.value, sp.key, ev.rule, 'seed', seed0 * 7919 + i); break; }
    } else if(ev.type === 'fact'){
      facts++;
      const xy = p => Array.isArray(p) ? p : [p.x, p.y], [x1, y1] = xy(ev.a), [x2, y2] = xy(ev.b), p = `${x1},${y1}`, q = `${x2},${y2}`;
      for(const sg of sigs) if(together(sg, p, q) !== (ev.kind === 'join')){ factBad++; console.log('UNSOUND FACT', ev.kind, p, q, ev.rule, 'seed', seed0 * 7919 + i); break; }
    }
  }
  if(iso) withIso++;
}
console.log(`match-case fuzz: ${made} puzzles (oracle: ${tally[0]} none, ${tally[1]} unique, ${tally[2]} several), deductions checked ${deds} (match-iso ${isoDeds}, in ${withIso} puzzles), facts checked ${facts}, verdict mismatches ${bad}, unsound ${dedBad}, unsound facts ${factBad}`);
process.exit(bad || dedBad || factBad ? 1 : 0);
