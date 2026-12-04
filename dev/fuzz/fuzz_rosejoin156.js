// v156 rose-join fuzz: planted tilings (random pieces, a board of at most 16 tiles, sometimes a hole), every piece gets one rose of each of
// 2-3 types on random tiles; 25 % mutants (one rose moved: often no tiling). Every verdict is compared with the independent oracle (all
// tilings), every deduction and every far join (fact) must hold in ALL oracle tilings; counts the rose-join joins.
//   node fuzz/fuzz_rosejoin156.js [N=300] [seed=1]     (GLIMMITH_CORE picks the core)
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
let made = 0, bad = 0, deds = 0, dedBad = 0, facts = 0, joins = 0, factBad = 0, tried = 0; const tally = [0, 0, 0];
for(let i = 0; made < N && tried < N * 100; i++){
  tried++;
  const R = L.rng(seed0 * 7919 + i), pick = a => a[Math.floor(R() * a.length)];
  const w = 3 + Math.floor(R() * 3), h = 3 + Math.floor(R() * 2);
  if(w * h > 16) continue;
  const active = L.makeGrid(w, h, 1);
  if(R() < 0.3){ active[Math.floor(R() * h)][Math.floor(R() * w)] = 0; }
  const cells = []; for(let r = 0; r < h; r++) for(let c = 0; c < w; c++) if(active[r][c]) cells.push([c, r]);
  const K = R() < 0.5 ? 2 : 3, owner = new Map(), pieces = [];
  for(const [c0, r0] of cells.slice().sort(() => R() - 0.5)){
    if(owner.has(`${c0},${r0}`)) continue;
    const cs = [[c0, r0]]; owner.set(`${c0},${r0}`, pieces.length);
    const target = K + Math.floor(R() * 3);
    for(let g = 0; g < 40 && cs.length < target; g++){
      const [c, r] = pick(cs), [dc, dr] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), key = `${c + dc},${r + dr}`;
      if(active[r + dr] && active[r + dr][c + dc] && !owner.has(key)){ owner.set(key, pieces.length); cs.push([c + dc, r + dr]); }
    }
    pieces.push(cs);
  }
  if(pieces.some(p => p.length < K) || pieces.length < 2) continue;
  const roses = new Map();
  for(const p of pieces){ const sh = p.slice().sort(() => R() - 0.5); for(let t = 0; t < K; t++) roses.set(`${sh[t][0]},${sh[t][1]}`, t + 1); }
  if(R() < 0.25){ const ks = [...roses.keys()], k = pick(ks), free = cells.filter(([c, r]) => !roses.has(`${c},${r}`)); if(free.length){ const t = roses.get(k); roses.delete(k); const [c, r] = pick(free); roses.set(`${c},${r}`, t); } }
  const puzzle = { w, h, active, walls: new Map(), roses, polyominoes: new Map(), areaNumbers: new Map(), palisades: new Map(), compasses: new Map(), watchtowers: new Map() };
  const P = { puzzle, rules: { precision: null, min: null, max: null }, bank: [], hints: null };
  const all = O.oracle(P, 200000, 20000); if(!all || all.length >= 200000) continue;
  made++;
  const sigs = all.map(O.sigCells); tally[Math.min(all.length, 2)]++;
  const r = L.deduce(P, { testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true }, 2, 400000);
  if(r.exceeded) continue;
  const want = Math.min(all.length, 2);
  if(!(r.sols.length === want && r.sols.every(s => sigs.includes(L.sig(s))))){ bad++; console.log('VERDICT MISMATCH seed', seed0 * 7919 + i, 'oracle', all.length, 'got', r.sols.length); }
  const together = (sg, a, b) => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(a) && cs.includes(b); });
  for(const ev of r.events){
    if(ev.type === 'deduce'){
      deds++; const sp = ev.spot, a = `${sp.c1},${sp.r1}`, b = `${sp.c2},${sp.r2}`;
      for(const sg of sigs) if(together(sg, a, b) !== (ev.value === 'same')){ dedBad++; console.log('UNSOUND', ev.value, sp.key, ev.rule, 'seed', seed0 * 7919 + i); break; }
    } else if(ev.type === 'fact'){
      facts++; if(ev.rule === 'rose-join') joins++;
      const xy = p => Array.isArray(p) ? p : [p.x, p.y], [x1, y1] = xy(ev.a), [x2, y2] = xy(ev.b), a = `${x1},${y1}`, b = `${x2},${y2}`;
      const wantSame = ev.kind === 'join';
      for(const sg of sigs) if(together(sg, a, b) !== wantSame){ factBad++; console.log('UNSOUND FACT', ev.kind, a, b, ev.rule, 'seed', seed0 * 7919 + i); break; }
    }
  }
}
console.log(`rose-join fuzz: ${made} puzzles (oracle: ${tally[0]} none, ${tally[1]} unique, ${tally[2]} several), deductions checked ${deds}, facts checked ${facts} (rose-join ${joins}), verdict mismatches ${bad}, unsound ${dedBad}, unsound facts ${factBad}`);
process.exit(bad || dedBad || factBad ? 1 : 0);
