// v175: rel-shape (walls that compare sizes, no Boxy: any shape, with the bank, stamps, Mismatch, Mingle Shape / Size Separation,
// Non-Boxy, gemini / delta walls when the planted tiling obeys them). PLANTED puzzles (fuzzlib plantedPuzzle, rich: a random tiling of a
// 3-8 x 3-8 board with walls that compare sizes, gemini / delta walls, area numbers, stamps, sometimes a bank). Puzzles whose bank
// leaves out a planted shape are skipped (the planted tiling is not a solution there). Checks: every deduction agrees with the planted
// tiling, the verdict is never "impossible", a unique verdict is the planted tiling. Counts the rel-shape deductions.
// usage: node fuzz/fuzz_relshape175.js [N=300] [seed=1]
'use strict';
const L = require('../fuzzlib.js');
const S = require(L.CORE_PATH);
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
let bad = 0, deds = 0, rs = 0, runs = 0, made = 0, unique = 0, withRs = 0, skipped = 0;
for(let i = 0; i < N; i++){
  const seed = seed0 * 7919 + i * 31 + 11, R = L.rng(seed);
  const P = L.plantedPuzzle(seed, { rich: true, maxW: 6, maxH: 6, maxPiece: 1 + Math.floor(R() * 7), wallP: 0.3 + R() * 0.5, holes: 0.03, clueP: 0.3, bankP: 0.4 });
  if(P.rules.boxy) P.rules.boxy = false;
  if(R() < 0.5) P.rules.max = Math.max(...P.planted.map(p => p.length)) + (R() < 0.5 ? 0 : 1);
  const keys = P.planted.map(p => S.canonicalShapeKey(p));
  if(P.bank.length){ const bk = new Set(P.bank.map(b => S.canonicalShapeKey(b.cells))); if(!keys.every(k => bk.has(k))){ skipped++; continue; } }
  if(![...P.puzzle.walls.values()].some(t => t === 'lt' || t === 'gt' || t === 'gemini' || /^diff/.test(t))){ skipped++; continue; }
  const { w, h } = P.puzzle, pid = Array.from({ length: h }, () => Array(w).fill(-1));
  P.planted.forEach((cells, k) => cells.forEach(([c, r]) => { pid[r][c] = k; }));
  Object.assign(P.puzzle, { palisades: new Map(), compasses: new Map(), watchtowers: new Map() });
  P.hints = null;
  made++;
  const sigPlanted = P.planted.map(cs => cs.map(([x, y]) => `${x},${y}`).sort().join(';')).sort().join('|');
  const PAGE = { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, exact: 'edge', edgeSteps: true, noScan: true };
  for(const [j, o] of [PAGE, { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true }].entries()){
    const r = L.deduce(P, Object.assign({ keepEvents: true, stopAtTwo: true }, o), 2, 400000);
    if(r.exceeded) continue; runs++;
    const info = () => `seed ${seed} ${JSON.stringify(P.rules)} walls ${JSON.stringify([...P.puzzle.walls])} planted ${JSON.stringify(P.planted)}`;
    if(r.sols.length === 0){ bad++; if(bad <= 5) console.log('IMPOSSIBLE on a planted puzzle, opts', j, info()); }
    if(r.sols.length === 1){ unique++; if(L.sig(r.sols[0]) !== sigPlanted){ bad++; if(bad <= 5) console.log('UNIQUE but not the planted tiling, opts', j, info()); } }
    let here = 0;
    for(const ev of r.events){
      if(ev.type !== 'deduce') continue; deds++;
      if(ev.rule === 'rel-shape'){ rs++; here++; }
      const sp = ev.spot, same = pid[sp.r1][sp.c1] === pid[sp.r2][sp.c2];
      if(same !== (ev.value === 'same')){ bad++; if(bad <= 5) console.log('UNSOUND', j, ev.value, sp.key, ev.rule, info()); }
    }
    if(here) withRs++;
  }
}
console.log(`rel-shape fuzz: planted ${made} (skipped ${skipped}), runs ${runs} (unique ${unique}, ${withRs} with rel-shape), deductions checked ${deds} (rel-shape ${rs}), problems ${bad}`);
process.exit(bad ? 1 : 0);
