// v170: the wall ends on each border of an area of at most 2 pieces (region-ends), against the brute-force oracle.
// Small boards with holes (inactive tiles inside), whose Minimum leaves room for at most 2 (sometimes 3) pieces, random walls inside;
// every deduction (rules and probes) must hold in every tiling, and the verdict must be the oracle's.
//   node fuzz/fuzz_regionends170.js [N=400] [seed=1]   (GLIMMITH_CORE=<core> to test another core)
const L = require('../fuzzlib.js'), O = require('../oracle.js'), S = L.S;
const N = +process.argv[2] || 400, seed0 = +process.argv[3] || 1;
const PAGE = { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, stopAtTwo: true, nodeBudget: 0, exact: 'edge', edgeSteps: true, noScan: true };
const rules = o => Object.assign({ precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, o);
let boards = 0, steps = 0, fails = 0, bad = 0; const dist = [0, 0, 0];
for(let i = 0; i < N; i++){
  const R = L.rng(seed0 * 100000 + i), pick = n => Math.floor(R() * n);
  const w = 3 + pick(3), h = 3 + pick(3), active = Array.from({ length: h }, () => Array(w).fill(1));
  for(let q = pick(3); q > 0; q--) active[1 + pick(h - 2)][1 + pick(w - 2)] = 0;   // holes
  if(R() < 0.3) active[pick(h)][pick(w)] = 0;
  let T = 0; for(const row of active) for(const a of row) T += a;
  if(T > 20 || T < 4) continue;
  const k = R() < 0.8 ? 2 : 3, min = Math.floor(T / (k + 1)) + 1;               // at most k pieces
  const walls = new Map(), p = [0.12, 0.2, 0.3][pick(3)];
  for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
    if(c < w - 1 && R() < p) walls.set(`v:${c},${r}`, 'wall');
    if(r < h - 1 && R() < p) walls.set(`h:${c},${r}`, 'wall');
  }
  const pz = { w, h, active, walls, roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(), palisades: new Map(), compasses: new Map(), watchtowers: new Map() };
  const Rl = rules({ min: R() < 0.8 ? min : Math.max(2, min - 1) });
  const truth = O.oracle({ puzzle: pz, bank: [], rules: Rl }, 200, 20000); if(truth === null) continue;
  boards++; dist[Math.min(2, truth.length)]++;
  const ctx = S.buildSolverContext(pz, [], Rl, null, []); let sols = 0, imp = false;
  try {
    for(const e of S.deduceSolve(w, h, ctx, L.collectSpecialEdges(walls), PAGE)){
      if(e.type === 'solution') sols++;
      if(e.type === 'impossible-early'){ imp = true; if(e.why === 'region-ends') fails++; break; }
      if(e.type !== 'deduce' || e.via === 'search') continue;
      if(e.rule === 'region-ends') steps++;
      const m = /^([vh]):(\d+),(\d+)$/.exec(e.spot.key), c = +m[2], r = +m[3], c2 = m[1] === 'v' ? c + 1 : c, r2 = m[1] === 'v' ? r : r + 1;
      const ok = truth.every(cells => { const pa = cells.findIndex(q => q.some(([x, y]) => x === c && y === r)), pb = cells.findIndex(q => q.some(([x, y]) => x === c2 && y === r2)); return (pa === pb) === (e.value === 'same'); });
      if(!ok){ bad++; console.log('WRONG seed', seed0 * 100000 + i, e.spot.key, e.value, e.rule, e.via); break; }
    }
  } catch(err){ bad++; console.log('CRASH', seed0 * 100000 + i, err.stack); }
  if((imp ? 0 : Math.min(2, sols)) !== Math.min(2, truth.length)){ bad++; console.log('VERDICT seed', seed0 * 100000 + i, 'got', imp ? 'impossible' : sols, 'oracle', truth.length); }
}
console.log(`fuzz_regionends170: ${boards} boards (oracle none/unique/several ${dist.join('/')}), region-ends steps ${steps}, impossible by it ${fails}, wrong ${bad}`);
process.exit(bad ? 1 : 0);
