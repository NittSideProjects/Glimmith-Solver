// v168: the wall budget of each area closed in by walls (region-budget), against planted tilings; v169: its two colours (region-colour).
// A random tiling is planted; its pieces are put together in clusters, and plain walls are drawn between the clusters, so the board is
// cut into areas closed in by walls that hold a few pieces each. Clues read off the tiling: one rose or one empty compass per piece
// (Solitude), area numbers, or none. So the planted tiling is always a solution, and every deduction (rules and probes) must agree
// with it; the solver must never say impossible; a unique answer must be the planted tiling. Also counts the region-budget steps.
//   node fuzz/fuzz_regionbudget168.js [N=300] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js'), S = L.S;
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
const PAGE = { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, exact: 'edge', stopAtTwo: true, nodeBudget: 300000, edgeSteps: true, noScan: true };
let ran = 0, bad = 0, checked = 0, fired = 0, firedC = 0, firedBoards = 0, orc = 0; const dist = [0, 0, 0];
for(let i = 0; i < N; i++){
  const seed = seed0 * 100000 + i, R = L.rng(seed + 11), pick = n => Math.floor(R() * n);
  const small = i % 2 === 1, w = small ? 3 + pick(3) : 4 + pick(4), h = small ? 3 + pick(2) : 4 + pick(4);
  const P0 = L.plantedPuzzle(seed, { w, h, maxPiece: 3 + pick(6), rich: false, noSpecials: true, clueP: 0, wallP: 0, bank: false, holes: [0, 0.06, 0.12][pick(3)] });
  if(!P0.planted.length) continue;
  const own = new Map(); P0.planted.forEach((p, k) => p.forEach(([c, r]) => own.set(c + ',' + r, k)));
  const at = (c, r) => own.get(c + ',' + r);
  const K = P0.planted.length, cl = [...Array(K).keys()], cf = x => { while(cl[x] !== x) x = cl[x] = cl[cl[x]]; return x; };
  const mergeP = [0.3, 0.5, 0.7][pick(3)], innerP = [0.08, 0.4, 0.8][pick(3)];
  for(const [k, a] of own){ const [c, r] = k.split(',').map(Number); for(const [dc, dr] of [[1, 0], [0, 1]]){ const b = at(c + dc, r + dr); if(b !== undefined && b !== a && R() < mergeP) cl[cf(a)] = cf(b); } }
  const walls = new Map();
  for(const [k, a] of own){
    const [c, r] = k.split(',').map(Number);
    const b1 = at(c + 1, r), b2 = at(c, r + 1);
    if(b1 !== undefined && (cf(b1) !== cf(a) || (b1 !== a && R() < innerP))) walls.set(`v:${c},${r}`, 'wall');   // and some walls inside the areas
    if(b2 !== undefined && (cf(b2) !== cf(a) || (b2 !== a && R() < innerP))) walls.set(`h:${c},${r}`, 'wall');
  }
  const mode = pick(4), roses = new Map(), compasses = new Map(), areas = new Map(), rules = Object.assign({}, P0.rules);
  P0.planted.forEach(cells => {
    const [c, r] = cells[pick(cells.length)], k = c + ',' + r;
    if(mode === 0) roses.set(k, 1);
    else if(mode === 1) compasses.set(k, { n: null, e: null, s: null, w: null });
    else if(mode === 2 && R() < 0.8) areas.set(k, cells.length);
  });
  if(mode === 1) rules.solitude = true;
  if(mode === 3 && R() < 0.5) rules.max = Math.max(...P0.planted.map(p => p.length));
  if(mode === 3 && R() < 0.5) rules.min = Math.min(...P0.planted.map(p => p.length));   // v169: a Minimum bounds the pieces of each area
  const Q = { puzzle: Object.assign({}, P0.puzzle, { walls, roses, compasses, areaNumbers: areas, polyominoes: new Map(), palisades: new Map(), watchtowers: new Map() }), bank: [], rules };
  let ctx; try { ctx = S.buildSolverContext(Q.puzzle, Q.bank, Q.rules, { maxRegions: null, maxRegionSize: null }, []); } catch(e){ continue; }
  ran++; let sol = 0, solOk = true, budget = false, early = false, f0 = fired;
  try {
    for(const ev of S.deduceSolve(w, h, ctx, L.collectSpecialEdges(Q.puzzle.walls), PAGE)){
      if(ev.type === 'impossible-early'){ early = true; bad++; console.log('IMPOSSIBLE seed', seed, ev.why, 'mode', mode); break; }
      if(ev.type === 'budget-exceeded' || ev.type === 'timeout') budget = true;
      if(ev.type === 'solution'){
        sol++;
        const o2 = new Map(); ev.pieces.forEach((p, k) => (p.cells || p).forEach(q => { const [x, y] = Array.isArray(q) ? q : [q.x, q.y]; o2.set(x + ',' + y, k); }));
        for(const [k, a] of own) for(const [k2, b] of own) if(k < k2 && (a === b) !== (o2.get(k) === o2.get(k2))){ solOk = false; break; }
      }
      if(ev.type !== 'deduce' || ev.via === 'search') continue;
      if(ev.rule === 'region-budget' || ev.why === 'region-budget' || ev.cause === 'region-budget') fired++;
      if(ev.rule === 'region-colour' || ev.why === 'region-colour') firedC++;
      const m = /^([vh]):(\d+),(\d+)$/.exec(ev.spot.key); const c = +m[2], r = +m[3];
      const a = at(c, r), b = m[1] === 'v' ? at(c + 1, r) : at(c, r + 1); if(a === undefined || b === undefined) continue;
      checked++;
      if(ev.value !== (a === b ? 'same' : 'wall')){ bad++; console.log('WRONG seed', seed, ev.spot.key, ev.value, ev.rule, ev.via, 'mode', mode); break; }
    }
  } catch(e){ bad++; console.log('CRASH seed', seed, e.stack); }
  if(fired > f0){ firedBoards++; if(process.env.RBSHOW) console.log('fired seed', seed, 'mode', mode, w + 'x' + h, fired - f0); }
  dist[Math.min(sol, 2)]++;
  if(sol === 0 && !budget && !early){ bad++; console.log('NO SOLUTION FOUND (the planted one is valid) seed', seed, 'mode', mode); }
  if(small && mode !== 1){                                                       // small boards: the solution count against the oracle
    const truth = O.oracle(Q, 3, 20000);
    if(truth !== null){
      orc++;
      for(const op of [PAGE, { testNodes: 30, restart: 'continue', order: 'scan', useWitness: true }]){
        const r = L.deduce(Q, op, 2, 300000); if(r.exceeded) continue;
        let ok = r.sols.length === Math.min(truth.length, 2);
        if(ok && truth.length === 1) ok = L.sig(r.sols[0]) === O.sigCells(truth[0]);
        if(!ok){ bad++; console.log('ORACLE MISMATCH seed', seed, 'oracle', truth.length, 'got', r.sols.length, 'mode', mode); break; }
      }
    }
  }
  if(sol === 1 && !solOk){ bad++; console.log('UNIQUE BUT NOT THE PLANTED TILING seed', seed, 'mode', mode); }
}
console.log(`fuzz_regionbudget168: ${ran} planted boards (solutions 0/1/2+: ${dist.join('/')}), deductions checked ${checked}, region-budget steps ${fired} on ${firedBoards} boards, region-colour steps ${firedC} (v169), oracle boards ${orc}, wrong ${bad}`);
process.exit(bad ? 1 : 0);
