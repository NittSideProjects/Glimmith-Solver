// v149: half-turn. Two congruent pieces filling a rectangle are turned copies of each other. Planted tilings of small rectangles into a
// piece A and its turned copy (sometimes any two halves, congruent or not, so that the rule also meets puzzles with no tiling), clues
// from the planted tiling (drawn walls, palisades, sometimes one palisade changed), rules that give two congruent pieces: Match +
// Precision, Match + Minimum, a Gemini wall + Precision. Verdicts and EVERY deduction are checked against the oracle (all solutions).
//   node fuzz/fuzz_halfturn149.js [N=300] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
let made = 0, bad = 0, deds = 0, dedBad = 0, htDeds = 0, tried = 0; const tally = { 0: 0, 1: 0, 2: 0 };
const palType = (A, key, c, r, act) => {
  const me = A.has(key(c, r)), sd = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dc, dr]) => act(c + dc, r + dr) && A.has(key(c + dc, r + dr)) === me ? 0 : 1);
  const n = sd[0] + sd[1] + sd[2] + sd[3];
  return n === 2 ? ((sd[0] + sd[2] === 2 || sd[1] + sd[3] === 2) ? '2s' : '2c') : String(n);
};
for(let i = 0; made < N && tried < N * 50; i++){
  tried++;
  const seed = seed0 * 7919 + i, rnd = L.rng(seed), pick = a => a[Math.floor(rnd() * a.length)];
  const w = 2 + Math.floor(rnd() * 4), h = 2 + Math.floor(rnd() * 3), T = w * h;
  if(T % 2 || T > 20) continue;
  const active = L.makeGrid(w, h, 1), key = (c, r) => c + ',' + r, act = (c, r) => c >= 0 && r >= 0 && c < w && r < h;
  const rho = k => { const [c, r] = k.split(',').map(Number); return key(w - 1 - c, h - 1 - r); };
  const all = []; for(let r = 0; r < h; r++) for(let c = 0; c < w; c++) all.push(key(c, r));
  const conn = set => { if(!set.size) return false; const s0 = [...set][0], seen = new Set([s0]), q = [s0]; while(q.length){ const [c, r] = q.pop().split(',').map(Number); for(const [X, Y] of [[c+1,r],[c-1,r],[c,r+1],[c,r-1]]){ const k = key(X, Y); if(set.has(k) && !seen.has(k)){ seen.add(k); q.push(k); } } } return seen.size === set.size; };
  const sym = rnd() < 0.8;
  const A = new Set([pick(all)]);
  if(sym && A.has(rho([...A][0]))) continue;
  for(let g = 0; g < 400 && A.size < T / 2; g++){
    const [c, r] = pick([...A]).split(',').map(Number), [dc, dr] = pick([[1,0],[-1,0],[0,1],[0,-1]]), k = key(c + dc, r + dr);
    if(!act(c + dc, r + dr) || A.has(k) || (sym && A.has(rho(k)))) continue;
    A.add(k);
  }
  if(A.size !== T / 2) continue;
  const B = new Set(all.filter(k => !A.has(k)));
  if(!conn(B)) continue;
  const walls = new Map(), cut = [];
  for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
    if(c + 1 < w && A.has(key(c, r)) !== A.has(key(c + 1, r))) cut.push(`v:${c},${r}`);
    if(r + 1 < h && A.has(key(c, r)) !== A.has(key(c, r + 1))) cut.push(`h:${c},${r}`);
  }
  const variant = Math.floor(rnd() * 3);                         // 0 Match + Precision, 1 Match + Minimum, 2 Gemini + Precision
  if(variant === 2) walls.set(pick(cut), 'gemini');
  for(const k of cut) if(!walls.has(k) && rnd() < 0.12) walls.set(k, 'wall');
  const palisades = new Map();
  for(const k of all) if(rnd() < 0.2){ const [c, r] = k.split(',').map(Number); palisades.set(k, palType(A, key, c, r, act)); }
  if(palisades.size && rnd() < 0.25){ const k = pick([...palisades.keys()]); palisades.set(k, pick(['0', '1', '2s', '2c', '3'])); }
  const rules = { precision: variant === 1 ? null : T / 2, min: variant === 1 ? T / 2 : null, max: null, match: variant !== 2 };
  made++;
  const puzzle = { w, h, active, walls, roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(), palisades, compasses: new Map(), watchtowers: new Map() };
  const P = { puzzle, rules, bank: [], hints: null };
  const sols = O.oracle(P, 400000); if(!sols){ made--; continue; }
  const sigs = sols.map(O.sigCells); tally[Math.min(sols.length, 2)]++;
  for(const dopts of [{ testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true }, { testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true, portfolio: false }]){
    const r = L.deduce(P, dopts, 2, 400000);
    if(r.exceeded) continue;
    const want = Math.min(sols.length, 2);
    if(!(r.sols.length === want && r.sols.every(s => sigs.includes(L.sig(s))))){ bad++; console.log('VERDICT MISMATCH seed', seed, 'variant', variant, 'oracle', sols.length, 'got', r.sols.length); }
    for(const ev of r.events){
      if(ev.type !== 'deduce') continue; deds++; if(ev.rule === 'half-turn') htDeds++;
      const sp = ev.spot, same = sg => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(`${sp.c1},${sp.r1}`) && cs.includes(`${sp.c2},${sp.r2}`); });
      for(const sg of sigs) if(same(sg) !== (ev.value === 'same')){ dedBad++; console.log('UNSOUND', ev.value, sp.key, ev.rule, 'seed', seed, 'variant', variant); break; }
    }
  }
}
console.log(`half-turn fuzz: ${made} puzzles (oracle: ${tally[0]} none, ${tally[1]} unique, ${tally[2]} several), deductions checked ${deds} (half-turn ${htDeds}), verdict mismatches ${bad}, unsound ${dedBad}`);
process.exit(bad || dedBad ? 1 : 0);
