#!/usr/bin/env node
// Core v170: in an area of at most two pieces, each border (the outside, each hole) has no wall end or two (region-ends).
// Synthetic boards only.
//   node tests/solver/test_regionends170.js
'use strict';
const L = require('../../fuzzlib.js'), O = require('../../oracle.js'), C = L.S;      // the newest core, or GLIMMITH_CORE
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const rules = o => Object.assign({ precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, o);
const board = (w, h, walls, holes) => {
  const active = Array.from({ length: h }, () => Array(w).fill(1));
  for(const [c, r] of holes || []) active[r][c] = 0;
  return { w, h, active, walls: new Map(walls), roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(), palisades: new Map(), compasses: new Map(), watchtowers: new Map() };
};
function run(pz, R, extra){
  const ctx = C.buildSolverContext(pz, [], R, null, []); const evs = [];
  for(const ev of C.deduceSolve(pz.w, pz.h, ctx, L.collectSpecialEdges(pz.walls), Object.assign({ testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, stopAtTwo: true, nodeBudget: 0, exact: 'edge', edgeSteps: true, noScan: true }, extra))){
    evs.push(ev); if(ev.type === 'impossible-early') break; }
  return evs;
}
const W = k => [k, 'wall'];
// the edges touching the outside border of a w x h board (both tiles active)
const outerEdges = (w, h) => { const ks = []; for(let c = 0; c < w - 1; c++){ ks.push(`v:${c},0`, `v:${c},${h - 1}`); } for(let r = 0; r < h - 1; r++){ ks.push(`h:0,${r}`, `h:${w - 1},${r}`); } return ks; };
// 1. a 5x5 board with a hole in the middle (24 tiles), Minimum 11: at most 2 pieces. Two walls touch the outside: v:1,0 (top) and
//    h:4,3 (right). The budget alone (two borders: 4 wall ends) decides nothing; each border has no wall end or two, so every other
//    edge touching the outside is a link.
{
  const pz = board(5, 5, [W('v:1,0'), W('h:4,3')], [[2, 2]]);
  const evs = run(pz, rules({ min: 11 }));
  const re = evs.filter(e => e.type === 'deduce' && e.rule === 'region-ends' && e.via === 'rule');
  const want = outerEdges(5, 5).filter(k => k !== 'v:1,0' && k !== 'h:4,3');
  check(want.every(k => re.some(e => e.spot.key === k && e.value === 'same')), 'two wall ends on the outside of a 2-piece area with a hole: every other edge on the outside is a link (region-ends)', re.map(e => e.spot.key + ' ' + e.value));
  check(re.length === 0 || re.every(e => e.value === 'same'), 'only links');
  const off = run(pz, rules({ min: 11 }), { regionEnds: false });
  check(!off.some(e => e.type === 'deduce' && e.rule === 'region-ends'), 'opts.regionEnds false: no region-ends step');
  check(Math.min(2, off.filter(e => e.type === 'solution').length) === Math.min(2, evs.filter(e => e.type === 'solution').length), 'same verdict with it off');
  const truth = O.oracle({ puzzle: pz, bank: [], rules: rules({ min: 11 }) }, 400, 200000);
  check(truth !== null && truth.length > 0 && want.every(k => { const m = /^([vh]):(\d+),(\d+)$/.exec(k), c = +m[2], r = +m[3], c2 = m[1] === 'v' ? c + 1 : c, r2 = m[1] === 'v' ? r : r + 1;
    return truth.every(cells => cells.findIndex(q => q.some(([x, y]) => x === c && y === r)) === cells.findIndex(q => q.some(([x, y]) => x === c2 && y === r2))); }), 'the oracle agrees: those edges are links in every tiling');
}
// 2. three walls touch the outside of that area: impossible
{
  const evs = run(board(5, 5, [W('v:1,0'), W('h:4,3'), W('v:2,4')], [[2, 2]]), rules({ min: 11 }));
  const imp = evs.find(e => e.type === 'impossible-early');
  check(!!imp, 'three wall ends on one border of a 2-piece area: impossible', imp && imp.why);
}
// 3. small boards with holes against the oracle: every region-ends deduction holds in every tiling
{
  let boards = 0, steps = 0, bad = 0;
  const rng = L.rng(170);
  for(let t = 0; t < 150; t++){
    const w = 4 + Math.floor(rng() * 2), h = 4, holes = [[1 + Math.floor(rng() * (w - 2)), 1 + Math.floor(rng() * 2)]], walls = [];
    for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){ if(c < w - 1 && rng() < 0.15) walls.push(W(`v:${c},${r}`)); if(r < h - 1 && rng() < 0.15) walls.push(W(`h:${c},${r}`)); }
    const pz = board(w, h, walls, holes), T = w * h - 1, R = rules({ min: Math.floor(T / 3) + 1 });
    const truth = O.oracle({ puzzle: pz, bank: [], rules: R }, 200, 20000); if(truth === null) continue;
    boards++;
    const evs = run(pz, R); const imp = evs.some(e => e.type === 'impossible-early');
    for(const e of evs){
      if(e.type !== 'deduce' || e.via === 'search') continue;
      if(e.rule === 'region-ends') steps++;
      const m = /^([vh]):(\d+),(\d+)$/.exec(e.spot.key), c = +m[2], r = +m[3], c2 = m[1] === 'v' ? c + 1 : c, r2 = m[1] === 'v' ? r : r + 1;
      if(!truth.every(cells => (cells.findIndex(q => q.some(([x, y]) => x === c && y === r)) === cells.findIndex(q => q.some(([x, y]) => x === c2 && y === r2))) === (e.value === 'same'))){ bad++; break; }
    }
    if(imp !== (truth.length === 0)) bad++;
  }
  check(bad === 0 && steps > 0, `random 4x4 / 5x4 boards with a hole, at most 2 pieces: ${boards} boards, ${steps} region-ends steps, all true in every tiling`, { bad, steps });
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
