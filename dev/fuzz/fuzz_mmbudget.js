// EXP shape budget (mm-budget): Mismatch + area numbers k. Planted tilings with pairwise different shapes, many pieces of one size k
// (3 or 4) carrying 1-3 area numbers k each (a small slack), other pieces of other sizes; sometimes a hole, sometimes a clue moved to a
// wrong tile (boards with no tiling). v2 (generalised units): about a third of the boards are 'exact' boards, every piece of k tiles and
// Minimum = Maximum = k, few or no area numbers (the sizes come from the size rules); Boxy / Non-boxy when the planted pieces allow it. Verdicts and EVERY edge deduction are checked against the oracle (all tilings).
//   node fuzz/fuzz_mmbudget.js [N=200] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 200, seed0 = +process.argv[3] || 1, ck = L.S.canonicalShapeKey;
let nExact = 0, nBox = 0, made = 0, bad = 0, deds = 0, mbDeds = 0, dedBad = 0, tried = 0; const tally = [0, 0, 0];
for(let i = 0; made < N && tried < N * 200; i++){
  tried++;
  const R = L.rng(seed0 * 7919 + i), pick = a => a[Math.floor(R() * a.length)];
  const w = 4 + Math.floor(R() * 2), h = 4 + Math.floor(R() * 2);
  if(w * h > 20) continue;
  const exact = R() < 0.35, k = exact ? (R() < 0.4 ? 3 : R() < 0.7 ? 4 : 5) : (R() < 0.5 ? 3 : 4), active = L.makeGrid(w, h, 1);
  if(R() < 0.3){ const c = Math.floor(R() * w), r = Math.floor(R() * h); active[r][c] = 0; }
  const cells = []; for(let r = 0; r < h; r++) for(let c = 0; c < w; c++) if(active[r][c]) cells.push([c, r]);
  const owner = new Map(), pieces = [];
  for(const [c0, r0] of cells.slice().sort(() => R() - 0.5)){
    if(owner.has(`${c0},${r0}`)) continue;
    const cs = [[c0, r0]]; owner.set(`${c0},${r0}`, pieces.length);
    const target = exact || R() < 0.65 ? k : 1 + Math.floor(R() * 5);
    for(let g = 0; g < 40 && cs.length < target; g++){
      const [c, r] = pick(cs), [dc, dr] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), key = `${c + dc},${r + dr}`;
      if(active[r + dr] && active[r + dr][c + dc] && !owner.has(key)){ owner.set(key, pieces.length); cs.push([c + dc, r + dr]); }
    }
    pieces.push(cs);
  }
  const keys = pieces.map(p => ck(p));
  if(new Set(keys).size !== keys.length) continue;
  const kp = pieces.filter(p => p.length === k);
  if(kp.length < 2 || (exact && kp.length !== pieces.length)) continue;
  const areaNumbers = new Map();
  if(!exact) for(const p of kp){ const n = 1 + Math.floor(R() * 3); for(const [c, r] of p.slice().sort(() => R() - 0.5).slice(0, n)) areaNumbers.set(`${c},${r}`, k); }
  const pOther = [0.3, 0.7, 1][Math.floor(R() * 3)];
  if(exact){ const nn = Math.floor(R() * 3); for(let j = 0; j < nn; j++){ const [c, r] = pick(cells); areaNumbers.set(`${c},${r}`, k); } }
  for(const p of pieces) if(p.length !== k && R() < pOther){ const [c, r] = pick(p); areaNumbers.set(`${c},${r}`, p.length); }
  if(R() < 0.15){ const [c, r] = pick(cells); if(!areaNumbers.has(`${c},${r}`)) areaNumbers.set(`${c},${r}`, k); }   // maybe a wrong clue
  const puzzle = { w, h, active, walls: new Map(), roses: new Map(), polyominoes: new Map(), areaNumbers, palisades: new Map(), compasses: new Map(), watchtowers: new Map() };
  const rules = { precision: null, min: exact ? k : null, max: exact ? k : null, mismatch: true };
  const isRect = p => { const xs = p.map(q => q[0]), ys = p.map(q => q[1]); return (Math.max(...xs) - Math.min(...xs) + 1) * (Math.max(...ys) - Math.min(...ys) + 1) === p.length; };
  if(pieces.every(isRect) && R() < 0.5) rules.boxy = true; else if(pieces.every(p => !isRect(p)) && R() < 0.5) rules.nonBoxy = true;
  const P = { puzzle, rules, bank: [], hints: null };
  const all = O.oracle(P, 200000, 20000); if(!all || all.length >= 200000) continue;
  made++; if(exact) nExact++; if(rules.boxy || rules.nonBoxy) nBox++;
  const sigs = all.map(O.sigCells); tally[Math.min(all.length, 2)]++;
  const r = L.deduce(P, { testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true }, 2, 400000);
  if(r.exceeded) continue;
  const want = Math.min(all.length, 2);
  if(!(r.sols.length === want && r.sols.every(s => sigs.includes(L.sig(s))))){ bad++; console.log('VERDICT MISMATCH seed', seed0 * 7919 + i, 'oracle', all.length, 'got', r.sols.length); }
  for(const ev of r.events){
    if(ev.type !== 'deduce') continue;
    deds++; if(ev.rule === 'mm-budget') mbDeds++;
    const sp = ev.spot, same = sg => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(`${sp.c1},${sp.r1}`) && cs.includes(`${sp.c2},${sp.r2}`); });
    for(const sg of sigs) if(same(sg) !== (ev.value === 'same')){ dedBad++; console.log('UNSOUND', ev.value, sp.key, ev.rule, 'seed', seed0 * 7919 + i); break; }
  }
}
console.log(`mm-budget fuzz: ${made} puzzles (${nExact} exact, ${nBox} boxy / non-boxy; oracle: ${tally[0]} none, ${tally[1]} unique, ${tally[2]} several), deductions checked ${deds} (mm-budget ${mbDeds}), verdict mismatches ${bad}, unsound ${dedBad}`);
process.exit(bad || dedBad ? 1 : 0);
