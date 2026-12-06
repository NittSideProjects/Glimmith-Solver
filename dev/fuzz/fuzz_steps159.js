// v159 edge steps fuzz (opts.edgeSteps): planted boards (fuzzlib.plantedPuzzle, rich rules), every tiling listed by the independent oracle.
// The deduction is weakened (no probes, no edge by edge scan, no pair probes; some runs with a 1 ms test time) so that the edge steps have work.
// Checks: the verdict (none / unique / several) is the oracle's; every decided edge and fact (rules, scan, edge steps) holds in EVERY oracle
// tiling; on a unique board the edge steps decide every edge (result 'done', nothing left open); the result is never 'two' or 'impossible'.
//   node fuzz/fuzz_steps159.js [N=300] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
const OPTS = [{ noScan: true, pairProbe: false, noProbes: true }, { noScan: true, pairProbe: false, noProbes: true, testMs: 1 }, { noProbes: true }, {}];
let made = 0, runs = 0, deep = 0, steps = 0, bad = 0, tried = 0, k = [0, 0, 0];
const together = (sg, a, b) => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(a) && cs.includes(b); });
for(let i = 0; made < N && tried < N * 50; i++){
  tried++;
  const seed = seed0 * 104729 + i;
  const P = L.plantedPuzzle(seed, { rich: true });          // 3x3 to 5x5
  const { w, h } = P.puzzle;
  const all = O.oracle(P, 20000, 10000); if(!all || all.length >= 20000) continue;
  if(all.length !== 1 && i % 5) continue;                    // mostly unique boards: the edge steps only run on those
  made++;
  const want = Math.min(all.length, 2); k[want]++;
  const sigs = all.map(O.sigCells);
  for(const o of OPTS){
    runs++;
    const ctx = L.S.buildSolverContext(P.puzzle, P.bank, P.rules, P.hints, P.ban);
    let n = 0, imp = false, es = null, open = null;
    for(const ev of L.S.deduceSolve(w, h, ctx, L.collectSpecialEdges(P.puzzle.walls), Object.assign({ edgeSteps: true, stopAtTwo: true }, o))){
      if(ev.type === 'solution') n++;
      else if(ev.type === 'impossible-early'){ imp = true; break; }
      else if(ev.type === 'edge-steps') es = ev;
      else if(ev.type === 'fact'){
        const a = ev.a.join(','), b = ev.b.join(',');
        for(const sg of sigs) if(together(sg, a, b) !== (ev.kind === 'join')){ bad++; console.log('WRONG FACT', a, b, ev.kind, ev.rule, 'seed', seed, JSON.stringify(o)); break; }
      }
      else if(ev.type === 'deduce'){
        open = ev.open;
        const [c1, r1] = [ev.spot.c1, ev.spot.r1], [c2, r2] = [ev.spot.c2, ev.spot.r2], a = `${c1},${r1}`, b = `${c2},${r2}`;
        for(const sg of sigs) if(together(sg, a, b) !== (ev.value === 'same')){ bad++; console.log('WRONG EDGE', ev.spot.key, ev.value, ev.rule, 'seed', seed, JSON.stringify(o)); break; }
      }
    }
    const got = imp ? 0 : Math.min(n, 2);
    if(got !== want){ bad++; console.log('VERDICT seed', seed, JSON.stringify(o), 'oracle', all.length, 'solver', got); }
    if(es){
      deep++; steps += es.steps;
      if(es.result !== 'done'){ bad++; console.log('EDGE STEPS', es.result, 'seed', seed, JSON.stringify(o)); }
      if(want === 1 && open !== 0){ bad++; console.log('LEFT OPEN', open, 'seed', seed, JSON.stringify(o)); }
    }
  }
}
console.log(`steps fuzz: ${made} puzzles (none/unique/several ${k.join('/')}), ${runs} runs, ${deep} with edge steps (${steps} steps); wrong ${bad}`);
process.exit(bad ? 1 : 0);
