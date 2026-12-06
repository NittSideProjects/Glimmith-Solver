// v157 asked-edge fuzz (opts.focusTest): planted boards (fuzzlib.plantedPuzzle, rich rules), every tiling listed by the independent oracle.
// A random part of the edges that hold in every tiling is given as known (opts.preAssume, as the page passes the position reached);
// then every other open edge is asked: a value the job gives must hold in EVERY oracle tiling. Also: an edge given as known, and a
// drawn wall, come back as not open or decided, never as a wrong value.
//   node fuzz/fuzz_focus157.js [N=300] [seed=1]     (the core defaults to v157: the asked edge is only in v157, v158 took it out)
if(!process.env.GLIMMITH_CORE) process.env.GLIMMITH_CORE = require('path').join(__dirname, '../reference/solver-core.v157.js');     // the asked edge lives only in v157 (taken out in v158)
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
let made = 0, asked = 0, proved = 0, byRules = 0, open = 0, bad = 0, tried = 0;
const together = (sg, a, b) => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(a) && cs.includes(b); });
for(let i = 0; made < N && tried < N * 50; i++){
  tried++;
  const seed = seed0 * 104729 + i, R = L.rng(seed ^ 0x5bd1);
  const P = L.plantedPuzzle(seed, { rich: true, maxW: 3, maxH: 3 });
  const { w, h, active } = P.puzzle;
  const all = O.oracle(P, 20000, 10000); if(!all || all.length >= 20000 || all.length === 0) continue;
  made++;
  const sigs = all.map(O.sigCells);
  const spots = [];
  for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
    if(!active[r][c]) continue;
    if(c + 1 < w && active[r][c + 1]) spots.push({ key: `v:${c},${r}`, a: `${c},${r}`, b: `${c + 1},${r}` });
    if(r + 1 < h && active[r + 1][c]) spots.push({ key: `h:${c},${r}`, a: `${c},${r}`, b: `${c},${r + 1}` });
  }
  const forced = new Map();
  for(const s of spots){ if(P.puzzle.walls.has(s.key)) continue; const v = together(sigs[0], s.a, s.b); if(sigs.every(sg => together(sg, s.a, s.b) === v)) forced.set(s.key, v ? 'same' : 'wall'); }
  const pre = [...forced].filter(() => R() < 0.3);
  const ask = spots.filter(s => !P.puzzle.walls.has(s.key));
  for(const s of ask){
    const ctx = L.S.buildSolverContext(P.puzzle, P.bank, P.rules, P.hints, P.ban);
    let res = null;
    for(const ev of L.S.deduceSolve(w, h, ctx, L.collectSpecialEdges(P.puzzle.walls), { testMs: 100, preAssume: pre, focusTest: { key: s.key, ms: 300 } })){
      if(ev.type === 'focus'){ res = ev; break; }
      if(ev.type === 'impossible-early'){ console.log('IMPOSSIBLE on a possible board, seed', seed); bad++; break; }
    }
    asked++;
    if(!res) continue;
    if(res.value == null){ open++; continue; }
    if(res.outcome === 'rules') byRules++; else proved++;
    for(const sg of sigs) if(together(sg, s.a, s.b) !== (res.value === 'same')){ bad++; console.log('UNSOUND', s.key, res.value, res.outcome, 'seed', seed); break; }
  }
  // a drawn wall is not an open edge
  const wk = [...P.puzzle.walls.keys()][0];
  if(wk){
    const ctx = L.S.buildSolverContext(P.puzzle, P.bank, P.rules, P.hints, P.ban);
    for(const ev of L.S.deduceSolve(w, h, ctx, L.collectSpecialEdges(P.puzzle.walls), { focusTest: { key: wk, ms: 100 } }))
      if(ev.type === 'focus'){ if(ev.value !== null || ev.outcome !== 'not-open'){ bad++; console.log('DRAWN WALL answered', wk, ev.outcome, 'seed', seed); } break; }
  }
}
console.log(`focus fuzz: ${made} puzzles, ${asked} edges asked: ${proved} proved by search, ${byRules} by the rules, ${open} left open; wrong ${bad}`);
process.exit(bad ? 1 : 0);
