#!/usr/bin/env node
// Core v168: the wall budget of each area closed in by walls (region-budget). Synthetic boards only.
//   node tests/solver/test_regionbudget168.js
'use strict';
const L = require('../../fuzzlib.js'), O = require('../../oracle.js'), C = L.S;      // the newest core, or GLIMMITH_CORE
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const rules = o => Object.assign({ precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, o);
const board = (w, h, walls, roses, compasses) => ({ w, h, active: Array.from({ length: h }, () => Array(w).fill(1)), walls: new Map(walls.map(k => [k, 'wall'])), roses: new Map(roses.map(k => [k, 1])), polyominoes: new Map(), areaNumbers: new Map(), palisades: new Map(), compasses: new Map((compasses || []).map(k => [k, { n: null, e: null, s: null, w: null }])), watchtowers: new Map() });
function run(pz, R, extra){
  const ctx = C.buildSolverContext(pz, [], R, null, []); const evs = [];
  for(const ev of C.deduceSolve(pz.w, pz.h, ctx, L.collectSpecialEdges(pz.walls), Object.assign({ testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, stopAtTwo: true, nodeBudget: 0, exact: 'edge', edgeSteps: true, noScan: true }, extra))){
    evs.push(ev); if(ev.type === 'impossible-early') break; }
  return evs;
}
const holds = (sols, key, value) => sols.every(cells => {                 // the edge has this value in every oracle tiling
  const m = /^([vh]):(\d+),(\d+)$/.exec(key), c = +m[2], r = +m[3], c2 = m[1] === 'v' ? c + 1 : c, r2 = m[1] === 'v' ? r : r + 1;
  const pa = cells.findIndex(p => p.some(([x, y]) => x === c && y === r)), pb = cells.findIndex(p => p.some(([x, y]) => x === c2 && y === r2));
  return (pa === pb) === (value === 'same');
});
// An 8x3 board cut by a wall line into a 5x3 area (two roses: two pieces) and a 3x3 area (three roses). In the 5x3 area two walls already
// touch its border (left side, and the dividing wall), so its budget 2*(2-1) = 2 is spent: every edge whose wall would touch the border or
// branch is a link. The board's own budget (five pieces: 8) is far from spent there.
const divider = ['v:4,0', 'v:4,1', 'v:4,2'];
{
  const pz = board(8, 3, divider.concat(['h:0,0', 'h:4,1']), ['0,0', '4,2', '5,0', '7,1', '5,2']);
  const evs = run(pz, rules());
  const rb = evs.filter(e => e.type === 'deduce' && e.rule === 'region-budget');
  check(rb.length > 0 && rb.every(e => e.value === 'same' && e.via === 'rule'), 'two walls touch the border of a two-piece area: links by region-budget', rb.length);
  const truth = O.oracle({ puzzle: pz, bank: [], rules: rules() }, 50);
  check(truth && truth.length > 0, 'the board has tilings (oracle)', truth && truth.length);
  check(truth && rb.every(e => holds(truth, e.spot.key, e.value)), 'every region-budget link holds in every tiling', rb.map(e => e.spot.key));
  check(!evs.some(e => e.type === 'impossible-early'), 'not impossible');
  const sols = evs.filter(e => e.type === 'solution').length;
  check(sols === Math.min(2, truth.length), 'same verdict as the oracle', [sols, truth.length]);
  const off = run(pz, rules(), { regionBudget: false });
  check(!off.some(e => e.type === 'deduce' && e.rule === 'region-budget'), 'opts.regionBudget false: no region-budget step');
  check(off.filter(e => e.type === 'solution').length === sols, 'opts.regionBudget false: same verdict');
}
// Three walls touch the border of the two-piece area: over its budget. Impossible (and the oracle agrees).
{
  const pz = board(8, 3, divider.concat(['h:0,0', 'h:4,0', 'v:2,2']), ['0,0', '4,2', '5,0', '7,1', '5,2']);
  const truth = O.oracle({ puzzle: pz, bank: [], rules: rules() }, 5);
  check(truth && truth.length === 0, 'oracle: no tiling');
  const evs = run(pz, rules());
  const imp = evs.find(e => e.type === 'impossible-early');
  check(!!imp, 'three walls on the border of a two-piece area: impossible early', imp && imp.why);
  check(!evs.some(e => e.type === 'solution'), 'no solution given');
}
// A 6x6 board cut in four 3x3 areas, Solitude with two empty compasses in each: two pieces per area. The step runs in the probes,
// and the verdict stays the oracle's.
{
  const walls = []; for(let i = 0; i < 6; i++){ walls.push(`v:2,${i}`, `h:${i},2`); }
  const pz = board(6, 6, walls, [], ['0,0', '2,2', '3,0', '5,2', '0,3', '2,5', '4,4', '5,3']);
  const R = rules({ solitude: true });
  const evs = run(pz, R), sols = evs.filter(e => e.type === 'solution').length;
  const off = run(pz, R, { regionBudget: false }), solsOff = off.filter(e => e.type === 'solution').length;
  check(!evs.some(e => e.type === 'impossible-early') && sols === solsOff && sols > 0, 'four closed areas of two pieces: same verdict with and without the area budget', [sols, solsOff]);
  const bad = evs.filter(e => e.type === 'deduce' && e.via !== 'search').filter(e => {
    const offE = off.find(o => o.type === 'deduce' && o.spot.key === e.spot.key); return offE && offE.value !== e.value; });
  check(bad.length === 0, 'no deduction disagrees with the run without it', bad.map(e => e.spot.key));
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
