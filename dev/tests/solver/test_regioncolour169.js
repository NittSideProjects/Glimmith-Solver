#!/usr/bin/env node
// Core v169: two (or three) colours in each area closed in by walls (region-colour). Synthetic boards only.
//   node tests/solver/test_regioncolour169.js
'use strict';
const L = require('../../fuzzlib.js'), O = require('../../oracle.js'), C = L.S;      // the newest core, or GLIMMITH_CORE
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const rules = o => Object.assign({ precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, o);
const board = (w, h, walls) => ({ w, h, active: Array.from({ length: h }, () => Array(w).fill(1)), walls: new Map(walls), roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(), palisades: new Map(), compasses: new Map(), watchtowers: new Map() });
function run(pz, R, extra){
  const ctx = C.buildSolverContext(pz, [], R, null, []); const evs = [];
  for(const ev of C.deduceSolve(pz.w, pz.h, ctx, L.collectSpecialEdges(pz.walls), Object.assign({ testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, stopAtTwo: true, nodeBudget: 0, exact: 'edge', edgeSteps: true, noScan: true }, extra))){
    evs.push(ev); if(ev.type === 'impossible-early') break; }
  return evs;
}
// a 10x10 board; a wall line closes the 6x4 area at the top left (24 tiles). Minimum 11: that area holds at most 2 pieces.
const closed = []; for(let c = 0; c < 6; c++) closed.push([`h:${c},3`, 'wall']); for(let r = 0; r < 4; r++) closed.push([`v:5,${r}`, 'wall']);
const W = k => [k, 'wall'];
// 1. two walls turning at the inner corner (2,2): a|b and b|c (a = (1,1), b = (2,1), c = (2,2), d = (1,2)). A two-piece area has no
//    wall or two at an inner corner, so c-d and d-a are links.
{
  const pz = board(10, 10, closed.concat([W('v:1,1'), W('h:2,1')]));
  const evs = run(pz, rules({ min: 11 }));
  const rc = evs.filter(e => e.type === 'deduce' && e.rule === 'region-colour' && e.via === 'rule');
  check(['v:1,2', 'h:1,1'].every(k => rc.some(e => e.spot.key === k && e.value === 'same')), 'a wall turning at an inner corner of a 2-piece area: the two other edges are links (region-colour)', rc.map(e => e.spot.key + ' ' + e.value));
  check(!evs.some(e => e.type === 'impossible-early'), 'not impossible');
  const off = run(pz, rules({ min: 11 }), { regionColour: false });
  check(!off.some(e => e.type === 'deduce' && e.rule === 'region-colour'), 'opts.regionColour false: no region-colour step');
  check(off.filter(e => e.type === 'solution').length === evs.filter(e => e.type === 'solution').length, 'same verdict with it off');
}
// 1b. four walls round that corner (a cross): impossible in a 2-piece area
{
  const evs = run(board(10, 10, closed.concat([W('v:1,1'), W('h:2,1'), W('v:1,2'), W('h:1,1')])), rules({ min: 11 }));
  const imp = evs.find(e => e.type === 'impossible-early');
  check(!!imp, 'a cross of walls inside a 2-piece area: impossible', imp && imp.why);
}
// 1c. groups apart in a chain: x | y | z along row 1 of the area (x = (0,1), y = (1,1), z = (2,1)), and z | (2,2): x and z share a
//     colour, so (2,2) has the other one, and the walls follow where those groups touch others of a known colour
{
  const pz = board(10, 10, closed.concat([W('v:0,1'), W('v:1,1'), W('h:2,1')]));
  const evs = run(pz, rules({ min: 11 }));
  check(!evs.some(e => e.type === 'impossible-early') && evs.some(e => e.type === 'deduce' && e.rule === 'region-colour'), 'a chain of walls in a 2-piece area: region-colour steps, not impossible');
}
// 2. three walls round the corner and a link a-d (custom Links): impossible at once
{
  const pz = board(10, 10, closed.concat([W('v:1,1'), W('h:2,1'), W('v:1,2'), ['h:1,1', 'link']]));
  const evs = run(pz, rules({ min: 11 }));
  const imp = evs.find(e => e.type === 'impossible-early');
  check(!!imp, 'a wall that stops inside a 2-piece area: impossible', imp && imp.why);
  check(!evs.some(e => e.type === 'solution'), 'no solution given');
}
// 3. small boards against the oracle: a 4x4 area (Minimum 7: at most 2 pieces) with random walls inside, every region-colour
//    deduction must hold in every tiling, and the verdict must be the oracle's
{
  let boards = 0, steps = 0, bad = 0;
  const rng = L.rng(169);
  for(let t = 0; t < 120; t++){
    const walls = [];
    for(let r = 0; r < 4; r++) for(let c = 0; c < 4; c++){ if(c < 3 && rng() < 0.22) walls.push(W(`v:${c},${r}`)); if(r < 3 && rng() < 0.22) walls.push(W(`h:${c},${r}`)); }
    const pz = board(4, 4, walls), R = rules({ min: 7 });
    const truth = O.oracle({ puzzle: pz, bank: [], rules: R }, 200, 20000); if(truth === null) continue;
    boards++;
    const evs = run(pz, R);
    for(const e of evs) if(e.type === 'deduce' && e.via !== 'search'){
      if(e.rule === 'region-colour') steps++;
      const m = /^([vh]):(\d+),(\d+)$/.exec(e.spot.key), c = +m[2], r = +m[3], c2 = m[1] === 'v' ? c + 1 : c, r2 = m[1] === 'v' ? r : r + 1;
      const ok = truth.every(cells => { const pa = cells.findIndex(p => p.some(([x, y]) => x === c && y === r)), pb = cells.findIndex(p => p.some(([x, y]) => x === c2 && y === r2)); return (pa === pb) === (e.value === 'same'); });
      if(!ok){ bad++; console.log('  wrong', t, e.spot.key, e.value, e.rule); }
    }
    const sols = evs.filter(e => e.type === 'solution').length, imp = evs.some(e => e.type === 'impossible-early');
    if((imp ? 0 : sols) !== Math.min(2, truth.length)){ bad++; console.log('  verdict', t, sols, imp, truth.length); }
  }
  check(bad === 0 && steps > 0, `random 4x4 boards of at most 2 pieces: every deduction holds, same verdicts (${boards} boards, ${steps} region-colour steps)`, bad);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
