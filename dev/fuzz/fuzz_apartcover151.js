// v151: apart cover. The tiles outside a piece hold one of every pair known apart (walls here), so a piece of size m leaves T - m.
// Planted tilings of small boards with one big piece (an area number on it, sometimes off by one) and small pieces around it, drawn
// walls from the planted tiling (sometimes one wall inside a piece), sometimes a Minimum, area numbers on some small pieces.
// Verdicts, EVERY edge deduction and every far join / apart fact are checked against the oracle (all solutions).
//   node fuzz/fuzz_wallcover151.js [N=300] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
let made = 0, bad = 0, deds = 0, dedBad = 0, wcDeds = 0, facts = 0, wcFacts = 0, factBad = 0, tried = 0; const tally = { 0: 0, 1: 0, 2: 0 };
for(let i = 0; made < N && tried < N * 50; i++){
  tried++;
  const seed = seed0 * 7919 + i, rnd = L.rng(seed), pick = a => a[Math.floor(rnd() * a.length)];
  const w = 2 + Math.floor(rnd() * 4), h = 2 + Math.floor(rnd() * 3), T = w * h;
  if(T > 16 || T < 5) continue;
  const key = (c, r) => c + ',' + r, act = (c, r) => c >= 0 && r >= 0 && c < w && r < h, nb = k => { const [c, r] = k.split(',').map(Number); return [[c+1,r],[c-1,r],[c,r+1],[c,r-1]].filter(([x, y]) => act(x, y)).map(([x, y]) => key(x, y)); };
  const all = []; for(let r = 0; r < h; r++) for(let c = 0; c < w; c++) all.push(key(c, r));
  const owner = new Map(), pieces = [];
  const grow = (start, size) => { const P = [start]; owner.set(start, pieces.length);
    for(let g = 0; g < 200 && P.length < size; g++){ const k = pick(pick(P) ? nb(pick(P)) : []); if(k && !owner.has(k)){ owner.set(k, pieces.length); P.push(k); } }
    pieces.push(P); return P; };
  const big = grow(pick(all), T - 2 - Math.floor(rnd() * Math.min(5, T - 3)));
  for(const k of all) if(!owner.has(k)) grow(k, 1 + Math.floor(rnd() * 3));
  const walls = new Map(), cut = [], inside = [];
  for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
    if(c + 1 < w) (owner.get(key(c, r)) !== owner.get(key(c + 1, r)) ? cut : inside).push(`v:${c},${r}`);
    if(r + 1 < h) (owner.get(key(c, r)) !== owner.get(key(c, r + 1)) ? cut : inside).push(`h:${c},${r}`);
  }
  const pw = pick([0.4, 0.7, 1]);
  for(const k of cut) if(rnd() < pw) walls.set(k, 'wall');
  if(inside.length && rnd() < 0.1) walls.set(pick(inside), 'wall');
  const areaNumbers = new Map();
  const off = rnd() < 0.15 ? pick([-1, 1]) : 0;
  areaNumbers.set(pick(big), big.length + off);
  for(const p of pieces) if(p !== big && rnd() < 0.4) areaNumbers.set(pick(p), p.length);
  const sizes = pieces.map(p => p.length);
  const rules = { precision: null, min: rnd() < 0.3 ? Math.min(...sizes) : null, max: null };
  made++;
  const puzzle = { w, h, active: L.makeGrid(w, h, 1), walls, roses: new Map(), polyominoes: new Map(), areaNumbers, palisades: new Map(), compasses: new Map(), watchtowers: new Map() };
  const P = { puzzle, rules, bank: [], hints: null };
  const sols = O.oracle(P, 400000); if(!sols){ made--; continue; }
  const sigs = sols.map(O.sigCells); tally[Math.min(sols.length, 2)]++;
  const together = (sg, a, b) => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(a) && cs.includes(b); });
  for(const dopts of [{ testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true }, { testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true, portfolio: false }]){
    const r = L.deduce(P, dopts, 2, 400000);
    if(r.exceeded) continue;
    const want = Math.min(sols.length, 2);
    if(!(r.sols.length === want && r.sols.every(s => sigs.includes(L.sig(s))))){ bad++; console.log('VERDICT MISMATCH seed', seed, 'oracle', sols.length, 'got', r.sols.length); }
    for(const ev of r.events){
      if(ev.type === 'deduce'){
        deds++; if(ev.rule === 'apart-cover') wcDeds++;
        const sp = ev.spot;
        for(const sg of sigs) if(together(sg, `${sp.c1},${sp.r1}`, `${sp.c2},${sp.r2}`) !== (ev.value === 'same')){ dedBad++; console.log('UNSOUND', ev.value, sp.key, ev.rule, 'seed', seed); break; }
      } else if(ev.type === 'fact'){
        facts++; if(ev.rule === 'apart-cover') wcFacts++;
        const a = ev.a.join(','), b = ev.b.join(','), want = ev.kind === 'join';
        for(const sg of sigs) if(together(sg, a, b) !== want){ factBad++; console.log('UNSOUND FACT', ev.kind, a, b, ev.rule, 'seed', seed); break; }
      }
    }
  }
}
console.log(`apart-cover fuzz: ${made} puzzles (oracle: ${tally[0]} none, ${tally[1]} unique, ${tally[2]} several), deductions checked ${deds} (apart-cover ${wcDeds}), facts ${facts} (apart-cover ${wcFacts}), verdict mismatches ${bad}, unsound ${dedBad + factBad}`);
process.exit(bad || dedBad || factBad ? 1 : 0);
