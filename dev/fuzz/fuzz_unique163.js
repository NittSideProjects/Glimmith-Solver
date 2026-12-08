// Make unique (core v163) fuzz: planted random boards (3-5 x 3-5, few clues: area numbers, polyominoes, roses, special walls, plus
// compasses / palisades / watchtowers read from the planted tiling) that have several solutions. makeUnique runs with random settings
// (clue types, add / remove / modify, cost limit). Every version it gives back must:
//   - have exactly one solution, by the exact search (solvePuzzle, not the deduction) and, where it can, the brute-force oracle;
//   - be the original with its change list applied, every change of an allowed type and kind, cost = number of changes <= the limit;
//   - keep one clue per tile; and the three roles must be right among all versions found (fewest changes with the tie rules,
//     fastest, slowest).
// Also prints how often the fewest adds found equals the true minimum (adds only, every solution known: exact set cover).
//   node fuzz/fuzz_unique163.js [N=60] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js'), S = L.S;
const N = +process.argv[2] || 60, seed0 = +process.argv[3] || 1;
let made = 0, bad = 0, results = 0, runs = 0, qTried = 0, qBest = 0, qWorse = 0, tried = 0; const whys = {};
const fail = (m, seed) => { bad++; console.log('FAIL', m, 'seed', seed); };
const ser = pz => JSON.stringify({ a: pz.active, w: [...pz.walls].sort(), r: [...pz.roses].sort(), p: [...pz.polyominoes].map(([k, v]) => [k, v.canonicalKey]).sort(), n: [...pz.areaNumbers].sort(), pa: [...pz.palisades].sort(), c: [...pz.compasses].map(([k, v]) => [k, v.n, v.e, v.s, v.w]).sort(), t: [...pz.watchtowers].sort() });
function exactSols(P, cap){
  const ctx = S.buildSolverContext(P.puzzle, P.bank, P.rules, null, P.ban || []);
  const out = []; let over = false;
  for(const ev of S.solvePuzzle(P.puzzle.w, P.puzzle.h, ctx, S.muSpecial(P.puzzle.walls), 2000000)){
    if(ev.type === 'solution'){ out.push(ev.pieces); if(out.length >= cap) break; }
    else if(ev.type === 'budget-exceeded'){ over = true; break; }
  }
  return over ? null : out;
}
const oracleOk = pz => [...pz.walls.values()].every(t => t === 'wall');
for(let i = 0; made < N && tried < N * 40; i++){
  tried++;
  const seed = seed0 * 100003 + i, R = L.rng(seed), pick = n => Math.floor(R() * n);
  if(process.env.SEED && seed !== +process.env.SEED) continue;
  const P = L.plantedPuzzle(seed, { rich: R() < 0.6, maxW: 3, maxH: 3, clueP: 0.25, wallP: 0.12, holes: 0.05, bankP: 0.1 });
  const pz = P.puzzle; pz.palisades = new Map(); pz.compasses = new Map(); pz.watchtowers = new Map(); P.ban = [];
  const T = S.muTiling(P.planted.map(cells => ({ cells })));
  if(R() < 0.5) for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
    const k = c + ',' + r; if(!pz.active[r][c] || S.muClues(pz).some(cl => cl.key === k) || R() > 0.12) continue;
    if(R() < 0.5){ const d = ['n', 'e', 's', 'w'][pick(4)]; const v = { n: null, e: null, s: null, w: null }; v[d] = S.muVal('compass', k, T, pz, d); pz.compasses.set(k, v); }
    else pz.palisades.set(k, S.muVal('palisade', k, T, pz));
  }
  if(R() < 0.3){ const x = 1 + pick(pz.w - 1), y = 1 + pick(pz.h - 1), v = S.muVal('watchtower', x + ',' + y, T, pz); if(v) pz.watchtowers.set(x + ',' + y, v); }
  const sols = exactSols(P, 400); if(!sols || sols.length < 2) continue;
  made++;
  const all = S.MU_TYPES.slice(), types = R() < 0.25 ? all : all.filter(() => R() < 0.5);
  if(!types.length) types.push('area');
  const set = { types, add: R() < 0.8, remove: R() < 0.5, modify: R() < 0.5, maxCost: 1 + pick(4), evalMs: 3000, maxEvals: 40 };
  if(!set.add && !set.remove && !set.modify) set.add = true;
  if(process.env.MU_SET) Object.keys(set).forEach(k => delete set[k]), Object.assign(set, { types: S.MU_TYPES.slice(), add: true, remove: true, modify: true, maxCost: 5 }, JSON.parse(process.env.MU_SET));
  const job = { w: pz.w, h: pz.h, puzzle: pz, bank: P.bank, rules: P.rules, hints: null, ban: [], opts: { edgeSteps: true, noScan: true } };
  let done = null;
  for(const ev of S.makeUnique(job, set)) if(ev && ev.type === 'mu-done') done = ev;
  runs++; whys[done.why] = (whys[done.why] || 0) + 1;
  if(!done){ fail('no mu-done', seed); continue; }
  const key = f => [f.cost, f.agree === undefined ? 0 : -f.agree, f.adds, f.removes, f.mag, f.order];   // core v165: ties go to the highest agreement
  const lt = (a, b) => { const x = key(a), y = key(b); for(let k = 0; k < x.length; k++) if(x[k] !== y[k]) return x[k] < y[k]; return false; };
  if(done.found && (!done.least || !done.fastest || !done.slowest)) fail('missing role', seed);
  if(done.list) for(const f of done.list){
    if(done.least && lt(f, done.least)) fail('least is not the least', seed);
    if(done.fastest && f.ms < done.fastest.ms) fail('fastest is not the fastest', seed);
    if(done.slowest && f.ms > done.slowest.ms) fail('slowest is not the slowest', seed);
  }
  for(const role of ['least', 'fastest', 'slowest']){
    const f = done[role]; if(!f) continue; results++;
    if(f.cost !== f.changes.length || f.cost > set.maxCost || f.adds + f.removes + f.modifies !== f.cost) fail(role + ' cost ' + f.cost, seed);
    let q = pz; for(const ch of f.changes){
      if(!set.types.includes(ch.type)) fail(role + ' type not allowed ' + ch.type, seed);
      if(!set[ch.op]) fail(role + ' op not allowed ' + ch.op, seed);
      q = S.muApply(q, ch);
    }
    if(ser(q) !== ser(f.puzzle)) fail(role + ' changes do not give the puzzle', seed);
    const perTile = new Map(); for(const cl of S.muClues(f.puzzle)) if(['rose', 'polyomino', 'area', 'palisade', 'compass'].includes(cl.type)) perTile.set(cl.key, (perTile.get(cl.key) || 0) + 1);
    for(const [k, n] of perTile) if(n > 1) fail(role + ' two clues on ' + k, seed);
    const P2 = { puzzle: f.puzzle, bank: P.bank, rules: P.rules, ban: [] };
    const ex = exactSols(P2, 3);
    if(!ex) console.log('note: exact search over budget, seed', seed);
    else {
      if(ex.length !== 1){ fail(role + ' exact search finds ' + ex.length + ' solutions', seed); if(process.env.SEED) require('fs').writeFileSync(process.env.DUMP || '/dev/null', JSON.stringify({ pz: S.muClues(f.puzzle), active: f.puzzle.active, w: f.puzzle.w, h: f.puzzle.h, orig: S.muClues(pz), oactive: pz.active, rules: P.rules, bank: P.bank })); if(process.env.SEED) console.log(JSON.stringify({ changes: f.changes, rules: P.rules, bank: P.bank, sols: ex.map(L.sig), mine: L.sig(f.solution) })); }
      else if(L.sig(ex[0]) !== L.sig(f.solution)) fail(role + ' solution differs', seed);
    }
    if(oracleOk(f.puzzle)){ const o = O.oracle(P2, 3, 20000); if(o && o.length !== 1) fail(role + ' oracle finds ' + o.length, seed); }
  }
  // quality: adds only, all solutions known, no global clue rules
  if(set.add && !set.modify && !set.remove && !P.rules.solitude && sols.length <= 64 && set.maxCost <= 3){
    const tl = sols.map(S.muTiling), n = tl.length; let bestCost = Infinity;
    for(let t = 0; t < n; t++){
      const U = tl[t], cands = [];
      const consider = (type, key, dir) => { const v = S.muVal(type, key, U, pz, dir); if(v == null) return; let m = 0n; tl.forEach((X, j) => { if(j === t) return; const w = S.muVal(type, key, X, pz, dir); const same = type === 'polyomino' ? (w && w.canonicalKey === v.canonicalKey) : w === v; if(!same) m |= 1n << BigInt(j); }); if(m) cands.push(m); };
      for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
        for(const [c2, r2, key] of [[c + 1, r, `v:${c},${r}`], [c, r + 1, `h:${c},${r}`]]){
          if(!(c2 < pz.w && r2 < pz.h && pz.active[r][c] && pz.active[r2][c2])) continue;
          const cur = pz.walls.get(key); if(cur !== undefined && cur !== 'wall') continue;
          for(const ty of ['wall', 'link', 'delta', 'gemini', 'ineq', 'diff']) if(set.types.includes(ty) && !(cur === 'wall' && (ty === 'wall' || ty === 'link'))) consider(ty, key);
        }
        const k = c + ',' + r; if(!pz.active[r][c] || S.muClues(pz).some(cl => cl.key === k && ['rose', 'polyomino', 'area', 'palisade', 'compass'].includes(cl.type))) continue;
        for(const ty of ['area', 'polyomino', 'palisade']) if(set.types.includes(ty)) consider(ty, k);
        if(set.types.includes('compass')) for(const d of ['n', 'e', 's', 'w']) consider('compass', k, d);
      }
      if(set.types.includes('watchtower')) for(let y = 1; y < pz.h; y++) for(let x = 1; x < pz.w; x++) if(!pz.watchtowers.has(x + ',' + y)) consider('watchtower', x + ',' + y);
      let full = 0n; for(let j = 0; j < n; j++) if(j !== t) full |= 1n << BigInt(j);
      const uniqC = [...new Set(cands)];
      const rec = (d, m, from) => { if(m === full){ bestCost = Math.min(bestCost, d); return; } if(d >= Math.min(bestCost - 1, set.maxCost)) return; for(let q = from; q < uniqC.length; q++) if((uniqC[q] | m) !== m) rec(d + 1, m | uniqC[q], q + 1); };
      rec(0, 0n, 0);
    }
    if(bestCost <= set.maxCost){
      qTried++;
      if(done.least && done.least.cost === bestCost) qBest++; else qWorse++;
    }
  }
}
console.log(`make-unique fuzz: ${made} puzzles with several solutions, ${results} versions checked, endings ${JSON.stringify(whys)}; quality (adds only): ${qBest} of ${qTried} at the true minimum, ${qWorse} above it or none found; failures ${bad}`);
process.exit(bad ? 1 : 0);
