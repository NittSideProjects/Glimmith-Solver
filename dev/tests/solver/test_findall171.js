#!/usr/bin/env node
// Core v171: with stopAtTwo off ("Find all solutions"), every tiling of the final search is given at once, so a run stopped before
// the search ends keeps the tilings it found. Synthetic boards only.
//   node tests/solver/test_findall171.js
'use strict';
const L = require('../../fuzzlib.js'), O = require('../../oracle.js'), C = L.S;      // the newest core, or GLIMMITH_CORE
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const rules = o => Object.assign({ precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, o);
const board = (w, h) => ({ w, h, active: Array.from({ length: h }, () => Array(w).fill(1)), walls: new Map(), roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(), palisades: new Map(), compasses: new Map(), watchtowers: new Map() });
const PAGE = { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, nodeBudget: 0, exact: 'edge', edgeSteps: true, noScan: true };
const key = ps => ps.map(p => p.cells.map(c => c.join(',')).sort().join(';')).sort().join('|');
// 1. small boards: find all gives exactly the oracle's tilings, each once
{
  let boards = 0, bad = 0;
  for(const [w, h, R] of [[3, 3, rules({ mismatch: true })], [4, 3, rules({ boxy: true, mismatch: true })], [4, 3, rules({ min: 3, max: 4 })], [4, 4, rules({ min: 4, max: 4 })], [3, 3, rules({ min: 9 })]]){
    const pz = board(w, h), truth = O.oracle({ puzzle: pz, bank: [], rules: R }, 500, 200000); if(truth === null) continue;
    boards++;
    const ctx = C.buildSolverContext(pz, [], R, null, []), seen = new Set(); let dup = 0;
    for(const ev of C.deduceSolve(w, h, ctx, L.collectSpecialEdges(pz.walls), Object.assign({ stopAtTwo: false }, PAGE))) if(ev.type === 'solution'){ const k = key(ev.pieces); if(seen.has(k)) dup++; seen.add(k); }
    if(dup || seen.size !== truth.length){ bad++; console.log('  board', w, h, JSON.stringify(R).slice(0, 80), 'got', seen.size, 'dup', dup, 'oracle', truth.length); }
  }
  check(boards >= 4 && bad === 0, `find all on ${boards} small boards: the oracle's tilings, each once`);
}
// 2. a board with many tilings (8x5, Mismatch and Boxy): tilings come out while the final search is still running
{
  const pz = board(8, 5), R = rules({ mismatch: true, boxy: true });
  const ctx = C.buildSolverContext(pz, [], R, null, []);
  let inSearch = false, during = 0, total = 0; const t0 = Date.now();
  for(const ev of C.deduceSolve(8, 5, ctx, L.collectSpecialEdges(pz.walls), Object.assign({ stopAtTwo: false }, PAGE))){
    if(ev.type === 'search') inSearch = !!ev.on;
    if(ev.type === 'solution'){ total++; if(inSearch) during++; }
    if(total >= 5 || Date.now() - t0 > 20000) break;                       // stopped early, as Cancel does
  }
  check(during >= 2, `find all: tilings given during the final search, before it ends (${during} of ${total})`);
}
// 3. stopAtTwo (the default) unchanged: two tilings on that board
{
  const pz = board(8, 5), R = rules({ mismatch: true, boxy: true });
  const ctx = C.buildSolverContext(pz, [], R, null, []); let n = 0;
  for(const ev of C.deduceSolve(8, 5, ctx, L.collectSpecialEdges(pz.walls), PAGE)) if(ev.type === 'solution') n++;
  check(n === 2, 'stopAtTwo: two tilings', n);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
