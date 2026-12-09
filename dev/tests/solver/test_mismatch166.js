#!/usr/bin/env node
// Core v166: Mismatch compares finished pieces of any size (no shape bank lists shapes only up to 6 tiles). Synthetic boards only.
//   node tests/solver/test_mismatch166.js
'use strict';
const path = require('path');
const L = require('../../fuzzlib.js'), C = L.S;                          // the newest core, or GLIMMITH_CORE
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const rules = (o) => Object.assign({ precision: null, min: null, max: null, mismatch: true, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false }, o);
const board = (w, h, walls, areas) => ({ w, h, active: Array.from({ length: h }, () => Array(w).fill(1)), walls: new Map(walls.map(k => [k, 'wall'])), roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(areas), palisades: new Map(), compasses: new Map(), watchtowers: new Map() });
function run(pz, R){
  const ctx = C.buildSolverContext(pz, [], R, null, []); const evs = [];
  for(const ev of C.deduceSolve(pz.w, pz.h, ctx, L.collectSpecialEdges(pz.walls), { testNodes: 1, edgeSteps: true, noScan: true })){
    evs.push(ev); if(ev.type === 'impossible-early' || ev.type === 'solution') break; }
  return evs;
}
// 1. two rows of 7, a wall between, area 7 in each: two 7-tile lines, Mismatch = impossible at once
{
  const walls = []; for(let c = 0; c < 7; c++) walls.push(`h:${c},0`);
  const evs = run(board(7, 2, walls, [['0,0', 7], ['0,1', 7]]), rules());
  const imp = evs.find(e => e.type === 'impossible-early');
  check(!!imp && imp.why === 'mismatch-clash', 'two finished 7-tile lines: impossible (mismatch-clash)', imp && imp.why);
  check(!evs.some(e => e.type === 'solution'), 'no solution given');
}
// 2. the same with 8 tiles, an L and an L turned (same free shape): impossible
{
  // rows 0-1: an 8-tile piece; rows 2-3: the same shape turned half a turn; walls between the halves
  const w = 7, h = 4, walls = [];
  for(let c = 0; c < w; c++) walls.push(`h:${c},1`);
  // top half: row 0 tiles 0..6 + (6,1) is the L (8 tiles); (0..5,1) another piece
  for(let c = 0; c < 6; c++) walls.push(`h:${c},0`);
  // bottom half: (0,2) + row 3 tiles 0..6 is the turned L; (1..6,2) another piece
  for(let c = 1; c < 7; c++) walls.push(`h:${c},2`);
  walls.push('v:5,1', 'v:0,2');
  const evs = run(board(w, h, walls, [['0,0', 8], ['0,3', 8], ['0,1', 6], ['1,2', 6]]), rules());
  const imp = evs.find(e => e.type === 'impossible-early');
  check(!!imp, 'two finished 8-tile pieces of one shape (turned): impossible', evs.map(e => e.type).slice(-3));
}
// 3. control: two 7-tile pieces of different shapes stay possible
{
  const w = 7, h = 3, walls = [];
  for(let c = 0; c < w; c++) walls.push(`h:${c},0`);                          // row 0: a 7-tile line
  const evs = run(board(w, h, walls, [['0,0', 7], ['0,1', 14]]), rules());   // rows 1-2: one 14-tile block
  check(!evs.some(e => e.type === 'impossible-early'), 'a 7-tile line and a 14-tile block: not impossible', (evs.find(e => e.type === 'impossible-early') || {}).why);
}
console.log(`\nmismatch v166: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
