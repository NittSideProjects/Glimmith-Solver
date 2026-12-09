#!/usr/bin/env node
// Core v166: Mismatch compares finished pieces of any size (no shape bank lists shapes only up to 6 tiles). Core v167: every rule
// that compares shapes or sizes, with finished pieces of 7+ tiles, says impossible before the final search. Synthetic boards only.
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
// 4. v167: every rule against two finished pieces of 7+ tiles: impossible before the final search; legal boards stay possible
{
  const art = (a, o = {}) => { const rows = a.split('\n'), h = rows.length, w = rows[0].length, walls = new Map(), areas = new Map(), first = {}, cnt = {};
    for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){ const x = rows[r][c]; cnt[x] = (cnt[x] || 0) + 1; if(!(x in first)) first[x] = c + ',' + r;
      if(c + 1 < w && rows[r][c + 1] !== x) walls.set(`v:${c},${r}`, 'wall'); if(r + 1 < h && rows[r + 1][c] !== x) walls.set(`h:${c},${r}`, 'wall'); }
    for(const x in first) areas.set(first[x], cnt[x]);
    for(const [k, t] of Object.entries(o.edges || {})) walls.set(k, t);
    return { w, h, active: Array.from({ length: h }, () => Array(w).fill(1)), walls, roses: new Map(), polyominoes: new Map(o.polys || []), areaNumbers: areas, palisades: new Map(), compasses: new Map(), watchtowers: new Map() }; };
  const verdict = (pz, R, bank = [], ban = []) => { const ctx = C.buildSolverContext(pz, bank, rules(Object.assign({ mismatch: false }, R)), null, ban); let late = false;
    for(const ev of C.deduceSolve(pz.w, pz.h, ctx, L.collectSpecialEdges(pz.walls), { testNodes: 1, edgeSteps: true, noScan: true })){
      if(ev.type === 'impossible-early') return late ? 'late' : 'early'; if(ev.type === 'solution') return 'solution'; if(ev.type === 'stage' || ev.type === 'search') late = true; }
    return late ? 'late' : 'ended'; };
  const I7 = [0, 1, 2, 3, 4, 5, 6].map(c => [c, 0]);
  const two7 = 'AAAAAAA\nBBBBBBB', mixed = 'AAAAAAA\nBBBCCCC\nBBBBCCC', diff = 'AAAAAAAB\nBBBBBBBB';
  const bad = [
    ['Mismatch, two 7-tile lines', two7, { mismatch: true }], ['Mingle Shape, two 7-tile lines side by side', two7, { mingleShape: true }],
    ['Mingle Area, two 7-tile pieces side by side', two7, { mingleArea: true }], ['Heterogeneous, two 7-tile pieces', two7, { heterogeneous: true }],
    ['Match, a 7-tile line and a step shape', mixed, { match: true }], ['Gemini wall, a line and a step shape', mixed, {}, { edges: { 'h:0,0': 'gemini' } }],
    ['Delta wall, two 7-tile lines', two7, {}, { edges: { 'h:0,0': 'delta' } }],
    ['polyomino clue (7-tile line) on a step shape', mixed, {}, { polys: [['0,1', { cells: I7, canonicalKey: C.canonicalShapeKey(I7) }]] }],
    ['shape ban: the 7-tile line', two7, {}, {}, [], [{ cells: I7 }]], ['bank: only the step shape', mixed, {}, {}, [{ id: 1, cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]] }]],
    ['Boxy, a step shape', mixed, { boxy: true }], ['Non-boxy, a 7-tile line', mixed, { nonBoxy: true }], ['Maximum 6, 7-tile pieces', two7, { max: 6 }],
  ];
  for(const [name, a, R, o, bank, ban] of bad){ const v = verdict(art(a, o || {}), R, bank || [], ban || []); check(v === 'early', name + ': impossible before the final search', v); }
  const good = [['Mismatch, a 7-tile and a 9-tile piece', diff, { mismatch: true }], ['Mingle Shape, a 7-tile and a 9-tile piece side by side', diff, { mingleShape: true }]
  ];
  for(const [name, a, R] of good){ const v = verdict(art(a), R); check(v === 'solution', name + ': possible', v); }
}
console.log(`\nfinished pieces of any size (v166, v167): ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
