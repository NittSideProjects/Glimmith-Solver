#!/usr/bin/env node
// Core v172: a tiling the final search holds back for the edge steps is announced at once ({ type: 'held', pieces }), then given
// as a 'solution' later, in the same order. Synthetic boards only.   node tests/solver/test_held172.js
'use strict';
const L = require('../../fuzzlib.js'), C = L.S;
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const rules = o => Object.assign({ precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, o);
const board = (w, h, an) => ({ w, h, active: Array.from({ length: h }, () => Array(w).fill(1)), walls: new Map(), roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(an || []), palisades: new Map(), compasses: new Map(), watchtowers: new Map() });
const PAGE = { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, nodeBudget: 0, exact: 'edge', edgeSteps: true, noScan: true };
const key = ps => ps.map(p => p.cells.map(c => c.join(',')).sort().join(';')).sort().join('|');
function run(pz, R, o){
  const ctx = C.buildSolverContext(pz, [], R, null, []), evs = [];
  for(const ev of C.deduceSolve(pz.w, pz.h, ctx, L.collectSpecialEdges(pz.walls), Object.assign({}, PAGE, o))) evs.push(ev);
  return evs;
}
// many small boards: every 'held' comes before its 'solution', same tiling, same order; held tilings are never more than the solutions
{
  let boards = 0, withHeld = 0, bad = 0;
  const rng = L.rng(172);
  for(let t = 0; t < 60; t++){
    const w = 3 + Math.floor(rng() * 3), h = 3 + Math.floor(rng() * 2);
    const R = [rules({ mismatch: true }), rules({ min: 3, max: 4 }), rules({ boxy: true, mismatch: true }), rules({ min: 2, max: 5 })][t % 4];
    const evs = run(board(w, h), R); boards++;
    const held = evs.filter(e => e.type === 'held'), sols = evs.filter(e => e.type === 'solution');
    if(held.length) withHeld++;
    let i = 0, ok = held.length <= sols.length;
    for(const e of evs){
      if(e.type !== 'solution' || i >= held.length) continue;
      if(key(e.pieces) !== key(held[i].pieces)) ok = false;
      if(evs.indexOf(held[i]) > evs.indexOf(e)) ok = false;
      i++;
    }
    if(!ok){ bad++; console.log('  board', w, h, held.length, sols.length); }
  }
  check(bad === 0 && withHeld > 0, `held tilings announced first and given later in the same order (${withHeld} of ${boards} boards had one)`);
}
// find all: no 'held' (every tiling is given at once)
{
  const evs = run(board(4, 3), rules({ mismatch: true }), { stopAtTwo: false });
  check(!evs.some(e => e.type === 'held') && evs.some(e => e.type === 'solution'), 'find all: no held event');
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
