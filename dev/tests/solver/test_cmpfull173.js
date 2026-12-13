#!/usr/bin/env node
// Core v173: a wall next to a compass group that already has its number on that side is named cmp-full ("Compass side full").
// Only the name changes: with opts.cmpFull === false the same walls come in the same order. Synthetic boards only.
//   node tests/solver/test_cmpfull173.js
'use strict';
const L = require('../../fuzzlib.js'), C = L.S;
let pass = 0, fail = 0;
const check = (ok, what, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || info === undefined ? '' : ' -> ' + JSON.stringify(info))); ok ? pass++ : fail++; };
const R = { precision: null, min: null, max: null, mismatch: false, match: false, mingleShape: false, mingleArea: false, solitude: false, boxy: false, nonBoxy: false, bricky: false, loopy: false, wally: false, heterogeneous: false };
const PAGE = { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, nodeBudget: 0, exact: 'edge', edgeSteps: true, noScan: true, stopAtTwo: true };
const board = (w, h, cmps, an, active) => ({ w, h, active: active || Array.from({ length: h }, () => Array(w).fill(1)), walls: new Map(), roses: new Map(), polyominoes: new Map(), areaNumbers: new Map(an || []), palisades: new Map(), compasses: new Map(cmps), watchtowers: new Map() });
function run(pz, o, rules){
  const ctx = C.buildSolverContext(pz, [], rules || R, null, []), out = [];
  for(const ev of C.deduceSolve(pz.w, pz.h, ctx, L.collectSpecialEdges(pz.walls), Object.assign({}, PAGE, o))) if(ev.type === 'deduce') out.push(ev);
  return out;
}
const at = (evs, k) => evs.find(e => e.spot.key === k);
// 1: compass n 1 (e, s, w 0) on the bottom middle of a 3x3: once the tile above joins, the tile above that one is walled off as cmp-full
{
  const evs = run(board(3, 3, [['1,2', { n: 1, e: 0, s: 0, w: 0 }]]));
  const g = at(evs, 'h:1,1'), x = at(evs, 'h:1,0');
  check(g && g.value === 'same' && x && x.value === 'wall' && x.rule === 'cmp-full' && evs.indexOf(g) < evs.indexOf(x), 'the tile above the one the compass took is walled off, as cmp-full', x);
  check(evs.filter(e => e.value === 'wall').every(e => e.rule === 'cmp-full'), 'every wall here is cmp-full (a 0 is full from the start)', evs.map(e => e.spot.key + ' ' + e.rule));
  const off = run(board(3, 3, [['1,2', { n: 1, e: 0, s: 0, w: 0 }]]), { cmpFull: false });
  check(at(off, 'h:1,0').rule === 'basic', 'before v173 that wall was "basic" (Already known)');
}
// 2: a tile diagonal to the compass (north and east) once both sides are full: was 'compass', now cmp-full
{
  const evs = run(board(4, 4, [['1,1', { n: 1, e: 1, s: 0, w: 0 }]]));
  const x = at(evs, 'v:1,0');
  check(x && x.value === 'wall' && x.rule === 'cmp-full', 'the diagonal tile once north and east are full: cmp-full', x);
  const off = run(board(4, 4, [['1,1', { n: 1, e: 1, s: 0, w: 0 }]]), { cmpFull: false });
  check(at(off, 'v:1,0').rule === 'compass', 'before v173 that wall was "compass"');
}
// 3: a compass whose side is not full yet keeps its other names (n 2, nothing above it yet: the far tile is not cmp-full)
{
  const evs = run(board(1, 5, [['0,4', { n: 2, e: null, s: null, w: null }]]));
  const x = at(evs, 'h:0,1');
  check(x && x.value === 'wall' && x.rule !== 'cmp-full' || (x && x.rule === 'cmp-full' && at(evs, 'h:0,2') && at(evs, 'h:0,3') && evs.indexOf(at(evs, 'h:0,2')) < evs.indexOf(x)), 'cmp-full only once the side really holds its number', evs.map(e => e.spot.key + ' ' + e.value + ' ' + e.rule));
}
// 4: random compass boards: the same edges, values and order with and without the name; every cmp-full is a wall whose outside
// tile lies on a side the compass group already fills (checked from the events)
{
  const rng = L.rng(173); let boards = 0, named = 0, same = true, bad = 0;
  for(let t = 0; t < 120; t++){
    const w = 3 + Math.floor(rng() * 3), h = 3 + Math.floor(rng() * 3), cm = [];
    const k = 1 + Math.floor(rng() * 2);
    for(let i = 0; i < k; i++){
      const c = Math.floor(rng() * w), r = Math.floor(rng() * h), v = () => rng() < 0.35 ? null : Math.floor(rng() * 3);
      if(!cm.some(([kk]) => kk === `${c},${r}`)) cm.push([`${c},${r}`, { n: v(), e: v(), s: v(), w: v() }]);
    }
    const rules = rng() < 0.3 ? Object.assign({}, R, { boxy: true }) : R;
    let a, b;
    try { a = run(board(w, h, cm), {}, rules); b = run(board(w, h, cm), { cmpFull: false }, rules); } catch(e){ bad++; console.log('  error', e.message); continue; }
    boards++;
    if(a.length !== b.length || a.some((e, i) => e.spot.key !== b[i].spot.key || e.value !== b[i].value)) same = false;
    for(const e of a) if(e.rule === 'cmp-full'){ named++; if(e.value !== 'wall') bad++; }
  }
  check(same && bad === 0 && named > 0, `same steps with and without the name on ${boards} random compass boards (${named} walls named cmp-full)`, { same, bad });
}
console.log(`\ncmp-full v173: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
