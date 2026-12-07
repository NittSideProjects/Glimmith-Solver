// core v163: the pass's size domains survive a trial. A synthetic 4x4 board (one tile a hole, roses of one type, a compass, an
// inequality wall, Maximum 5) that has many solutions; until v163 a trial between relbounds and rel left its own size domains behind
// and the rel step walled two tiles apart ("area-rel"), so the solver called it unique (since core v138).
//   node tests/solver/test_reldom163.js        (GLIMMITH_CORE picks the core)
const L = require('../../fuzzlib.js');
let pass = 0, fail = 0;
const check = (name, cond, extra) => { console.log((cond ? 'ok  ' : 'FAIL') + ' ' + name + (cond || extra === undefined ? '' : ' -> ' + JSON.stringify(extra))); if(cond) pass++; else fail++; };
const pz = { w: 4, h: 4, active: [[1, 1, 1, 1], [1, 1, 1, 0], [1, 1, 1, 1], [1, 1, 1, 1]],
  walls: new Map([['v:1,0', 'wall'], ['h:1,2', 'lt'], ['h:2,2', 'wall'], ['v:2,3', 'wall']]),
  roses: new Map(['0,1', '3,0', '2,3', '0,0', '3,2', '1,2', '1,3', '3,3'].map(k => [k, 1])), polyominoes: new Map(), areaNumbers: new Map(),
  palisades: new Map(), compasses: new Map([['1,0', { n: null, e: null, s: null, w: 1 }]]), watchtowers: new Map() };
const P = { puzzle: pz, bank: [], rules: { precision: null, min: null, max: 5, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false } };
const ex = L.exact(P, 60, 5e6);
check('the exact search finds many solutions', ex.sols.length >= 50, ex.sols.length);
for(const o of [{ edgeSteps: true, noScan: true }, {}]){
  const r = L.deduce(P, Object.assign({ keepEvents: true }, o), 2);
  check(`deduction ${JSON.stringify(o)}: not unique`, r.sols.length === 2, r.sols.length);
  const sigs = ex.sols.map(s => { const pid = new Map(); s.forEach((p, i) => p.cells.forEach(([c, q]) => pid.set(c + ',' + q, i))); return pid; });
  let bad = 0;
  for(const ev of r.events) if(ev.type === 'deduce'){ const sp = ev.spot, same = ev.value === 'same';
    if(sigs.some(pid => (pid.get(sp.c1 + ',' + sp.r1) === pid.get(sp.c2 + ',' + sp.r2)) !== same)) bad++; }
  check(`deduction ${JSON.stringify(o)}: every decided edge holds in every solution`, bad === 0, bad);
}
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
