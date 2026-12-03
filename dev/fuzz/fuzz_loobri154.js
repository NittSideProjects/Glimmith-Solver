// v154: Loopy and Bricky together (loo-bri): every corner has no wall or exactly two, so the four colours around a corner never alternate.
// Small planted boards (holes, drawn walls, area numbers, palisades, sometimes Boxy) with Loopy AND Bricky on; most planted tilings keep both
// rules (otherwise most boards have no tiling). Verdicts, EVERY edge deduction and every far join / apart fact are checked against the oracle.
//   node fuzz/fuzz_loobri154.js [N=300] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
function cornerWalls(owner, x, y){
  const at = (c, r) => owner.get(c + ',' + r);
  return [at(x - 1, y - 1) !== at(x, y - 1), at(x, y - 1) !== at(x, y), at(x - 1, y) !== at(x, y), at(x - 1, y - 1) !== at(x - 1, y)].filter(Boolean).length;
}
function bothOk(owner, w, h){ for(let y = 0; y <= h; y++) for(let x = 0; x <= w; x++){ const k = cornerWalls(owner, x, y); if(k === 1 || k === 3 || k === 4) return false; } return true; }
function palType(owner, c, r){ const me = owner.get(c + ',' + r), sd = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dc, dr]) => owner.get((c + dc) + ',' + (r + dr)) === me ? 0 : 1); const n = sd[0] + sd[1] + sd[2] + sd[3]; return n === 2 ? ((sd[0] + sd[2] === 2 || sd[1] + sd[3] === 2) ? '2s' : '2c') : String(n); }
let made = 0, bad = 0, deds = 0, lbDeds = 0, dedBad = 0, facts = 0, factBad = 0, tried = 0; const tally = { 0: 0, 1: 0, 2: 0 };
for(let i = 0; made < N && tried < N * 200; i++){
  tried++;
  const seed = seed0 * 100003 + i, R = L.rng(seed), pick = n => Math.floor(R() * n);
  const w = 3 + pick(3), h = 3 + pick(3);
  if(w * h > 12) continue;
  const P0 = L.plantedPuzzle(seed, { w, h, loopyColor: R() < 0.7, colorP: [0.3, 0.5, 0.7][pick(3)], maxPiece: 2 + pick(6), rich: R() < 0.5, noSpecials: true, clueP: [0, 0.1, 0.3][pick(3)], wallP: [0, 0, 0.2][pick(3)], bank: false, holes: [0, 0.1, 0.2, 0.3][pick(4)] });
  const owner = new Map(); P0.planted.forEach((p, k) => p.forEach(([c, r]) => owner.set(c + ',' + r, k)));
  if(owner.size < 3 || (R() < 0.9 && !bothOk(owner, w, h))) continue;
  const Q = { puzzle: Object.assign({}, P0.puzzle, { palisades: new Map(), compasses: new Map(), watchtowers: new Map() }), bank: P0.bank, rules: Object.assign({}, P0.rules, { loopy: true, bricky: true }), hints: null };
  if(R() < 0.25){ for(const key of owner.keys()) if(R() < 0.3){ const [c, r] = key.split(',').map(Number); Q.puzzle.palisades.set(key, palType(owner, c, r)); } }
  if(R() < 0.15) Q.rules.boxy = true;
  const sols = O.oracle(Q, 300000); if(!sols) continue;
  made++;
  const sigs = sols.map(O.sigCells); tally[Math.min(sols.length, 2)]++;
  const together = (sg, a, b) => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(a) && cs.includes(b); });
  const r = L.deduce(Q, { testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true }, 2, 300000);
  if(r.exceeded) continue;
  const want = Math.min(sols.length, 2);
  if(!(r.sols.length === want && r.sols.every(s => sigs.includes(L.sig(s))))){ bad++; console.log('VERDICT MISMATCH seed', seed, 'oracle', sols.length, 'got', r.sols.length); }
  for(const ev of r.events){
    if(ev.type === 'deduce'){
      deds++; if(ev.rule === 'loo-bri') lbDeds++;
      const sp = ev.spot;
      for(const sg of sigs) if(together(sg, `${sp.c1},${sp.r1}`, `${sp.c2},${sp.r2}`) !== (ev.value === 'same')){ dedBad++; console.log('UNSOUND', ev.value, sp.key, ev.rule, 'seed', seed); break; }
    } else if(ev.type === 'fact'){
      facts++;
      const a = ev.a.join(','), b = ev.b.join(','), wantJ = ev.kind === 'join';
      for(const sg of sigs) if(together(sg, a, b) !== wantJ){ factBad++; console.log('UNSOUND FACT', ev.kind, a, b, ev.rule, 'seed', seed); break; }
    }
  }
}
console.log(`loo-bri fuzz: ${made} puzzles (oracle: ${tally[0]} none, ${tally[1]} unique, ${tally[2]} several), deductions checked ${deds} (loo-bri ${lbDeds}), facts ${facts}, verdict mismatches ${bad}, unsound ${dedBad + factBad}`);
process.exit(bad || dedBad || factBad ? 1 : 0);
