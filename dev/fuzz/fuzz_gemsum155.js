// v155: the Gemini orientation probe (gemini-iso: every isometry case of a Gemini pair is tried during deduction, edges all
// surviving cases agree on are decided, a lone survivor is kept) and piece sizes from the board's area (piece-sum: with an exact
// piece count, the sizes of the pieces add up to the active area). Small planted boards whose walls between two planted pieces become
// gemini (same shape), delta or diffN (different shapes), mostly with one rose per piece (an exact count), sometimes a stamp or
// area numbers. Verdicts, EVERY edge deduction and every far join / apart fact are checked against the oracle.
// Every second board runs with opts.gemCaseFirst (the orientation probe before the edge probes), so that gemini-iso fires often.
//   node fuzz/fuzz_gemsum155.js [N=300] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1, ck = L.S.canonicalShapeKey;
// the oracle: oracle.js has no special walls, so it runs with them as plain walls and the tilings are filtered by what each one says
function specialOracle(Q, cap){
  const plain = new Map([...Q.puzzle.walls].map(([k]) => [k, 'wall']));
  const all = O.oracle(Object.assign({}, Q, { puzzle: Object.assign({}, Q.puzzle, { walls: plain }) }), cap);
  if(!all || all.length >= cap) return null;
  return all.filter(sol => {
    const of = new Map(); sol.forEach((cs, k) => cs.forEach(([c, r]) => of.set(c + ',' + r, k)));
    for(const [k, t] of Q.puzzle.walls){
      if(t === 'wall') continue;
      const [o, rest] = k.split(':'), [c, r] = rest.split(',').map(Number), A = sol[of.get(c + ',' + r)], B = sol[of.get(o === 'v' ? (c + 1) + ',' + r : c + ',' + (r + 1))];
      if(t === 'gemini' && ck(A) !== ck(B)) return false;
      if(t === 'delta' && ck(A) === ck(B)) return false;
      if(t.startsWith('diff') && Math.abs(A.length - B.length) !== +t.slice(4)) return false;
    }
    return true;
  });
}
let made = 0, bad = 0, deds = 0, isoDeds = 0, dedBad = 0, facts = 0, factBad = 0, tried = 0; const tally = { 0: 0, 1: 0, 2: 0 };
for(let i = 0; made < N && tried < N * 50; i++){
  tried++;
  const seed = seed0 * 100003 + i, R = L.rng(seed ^ 0x51ed), pick = n => Math.floor(R() * n);
  const w = 3 + pick(3), h = 3 + pick(2);
  const P = L.plantedPuzzle(seed, { w, h, rich: false, clueP: [0, 0, 0.2][pick(3)], wallP: [0.3, 0.6, 0.9][pick(3)], maxPiece: 3 + pick(5), bank: false, holes: [0, 0, 0.1][pick(3)] });
  const pm = new Map(); P.planted.forEach((cs, k) => cs.forEach(([x, y]) => pm.set(x + ',' + y, k)));
  if(P.planted.length < 2) continue;
  let gem = 0;
  P.puzzle.walls.forEach((t, k) => {
    const [o, rest] = k.split(':'), [c, r] = rest.split(',').map(Number), k2 = o === 'v' ? (c + 1) + ',' + r : c + ',' + (r + 1);
    const a = pm.get(c + ',' + r), b = pm.get(k2); if(a == null || b == null || a === b || R() < 0.3) return;
    const pa = P.planted[a], pb = P.planted[b];
    if(ck(pa) === ck(pb)){ P.puzzle.walls.set(k, 'gemini'); gem++; }
    else if(R() < 0.5) P.puzzle.walls.set(k, pa.length !== pb.length && R() < 0.6 ? 'diff' + Math.abs(pa.length - pb.length) : 'delta');
  });
  if(!gem) continue;
  P.puzzle.roses = new Map(); P.puzzle.polyominoes = new Map();
  if(R() < 0.8) P.planted.forEach(cs => { const [x, y] = cs[pick(cs.length)]; P.puzzle.roses.set(x + ',' + y, 1); });
  if(R() < 0.3){ const piece = P.planted[pick(P.planted.length)], mx = Math.min(...piece.map(q => q[0])), my = Math.min(...piece.map(q => q[1]));
    const [x, y] = piece[pick(piece.length)]; if(!P.puzzle.roses.has(x + ',' + y)) P.puzzle.polyominoes.set(x + ',' + y, { cells: piece.map(([a, b]) => [a - mx, b - my]), canonicalKey: ck(piece) }); }
  const Q = { puzzle: P.puzzle, bank: P.bank, rules: P.rules, hints: null };
  const sols = specialOracle(Q, 300000); if(!sols) continue;
  made++;
  const sigs = sols.map(O.sigCells); tally[Math.min(sols.length, 2)]++;
  const together = (sg, a, b) => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(a) && cs.includes(b); });
  const r = L.deduce(Q, { testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true, gemCaseFirst: i % 2 === 0 }, 2, 300000);
  if(r.exceeded) continue;
  const want = Math.min(sols.length, 2);
  if(!(r.sols.length === want && r.sols.every(s => sigs.includes(L.sig(s))))){ bad++; console.log('VERDICT MISMATCH seed', seed, 'oracle', sols.length, 'got', r.sols.length); }
  for(const ev of r.events){
    if(ev.type === 'deduce'){
      deds++; if(ev.rule === 'gemini-iso') isoDeds++;
      const sp = ev.spot;
      for(const sg of sigs) if(together(sg, `${sp.c1},${sp.r1}`, `${sp.c2},${sp.r2}`) !== (ev.value === 'same')){ dedBad++; console.log('UNSOUND', ev.value, sp.key, ev.rule, 'seed', seed); break; }
    } else if(ev.type === 'fact'){
      facts++;
      const a = ev.a.join(','), b = ev.b.join(','), wantJ = ev.kind === 'join';
      for(const sg of sigs) if(together(sg, a, b) !== wantJ){ factBad++; console.log('UNSOUND FACT', ev.kind, a, b, ev.rule, 'seed', seed); break; }
    }
  }
}
console.log(`gem-sum fuzz: ${made} puzzles (oracle: ${tally[0]} none, ${tally[1]} unique, ${tally[2]} several), deductions checked ${deds} (gemini-iso ${isoDeds}), facts ${facts}, verdict mismatches ${bad}, unsound ${dedBad + factBad}`);
process.exit(bad || dedBad || factBad ? 1 : 0);
