// v153: two-piece sizes (and v152 two sizes). With exactly two pieces their sizes add up to the board: a difference wall N pins them to
// (T - N) / 2 and (T + N) / 2, an inequality puts the bigger side above T / 2, a known size leaves the rest to the other piece. Planted tilings of small boards into two pieces A and B, inequality walls on cut edges (sometimes pointing the wrong
// way, sometimes between equal pieces), plain walls, two roses of one type (one per piece, sometimes both in one) or a Minimum that
// leaves room for two pieces. Verdicts, EVERY edge deduction and every far join are checked against the oracle (all solutions).
// Difference walls (right or wrong N) and an area number are added to the inequalities.
//   node fuzz/fuzz_twopiece153.js [N=300] [seed=1]
const L = require('../fuzzlib.js'), O = require('../oracle.js');
const N = +process.argv[2] || 300, seed0 = +process.argv[3] || 1;
// the oracle: every split of the board into one or two connected pieces that keeps the rules (oracle.js has no special walls)
function twoOracle(w, h, walls, roses, rules, areas){
  const T = w * h, cell = i => [i % w, Math.floor(i / w)], out = [];
  const conn = ids => { if(!ids.length) return false; const set = new Set(ids), seen = new Set([ids[0]]), q = [ids[0]];
    while(q.length){ const i = q.pop(), [c, r] = cell(i); for(const [X, Y] of [[c+1,r],[c-1,r],[c,r+1],[c,r-1]]){ if(X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if(set.has(j) && !seen.has(j)){ seen.add(j); q.push(j); } } }
    return seen.size === ids.length; };
  const types = new Set(roses.values());
  for(let m = 0; m < (1 << (T - 1)); m++){                 // tile 0 is always in piece A; m = which of the other tiles are in A
    const inA = i => i === 0 || ((m >> (i - 1)) & 1) === 1;
    const A = [], B = []; for(let i = 0; i < T; i++) (inA(i) ? A : B).push(i);
    const pieces = B.length ? [A, B] : [A];
    if(!pieces.every(conn)) continue;
    const pieceOf = i => inA(i) ? 0 : 1, sz = i => pieces[pieceOf(i)].length;
    let ok = true;
    for(const [k, t] of walls){
      const [o, cr] = k.split(':'), [c, r] = cr.split(',').map(Number), a = r * w + c, b = o === 'v' ? a + 1 : a + w;
      if(pieceOf(a) === pieceOf(b)){ ok = false; break; }
      if(t === 'lt' && !(sz(a) < sz(b))){ ok = false; break; }
      if(t === 'gt' && !(sz(a) > sz(b))){ ok = false; break; }
      if(t.startsWith('diff') && Math.abs(sz(a) - sz(b)) !== +t.slice(4)){ ok = false; break; }
    }
    if(!ok) continue;
    for(const p of pieces){ for(const t of types){ let n = 0; for(const i of p){ const [c, r] = cell(i); if(roses.get(c + ',' + r) === t) n++; } if(n !== 1) ok = false; } if(rules.min && p.length < rules.min) ok = false; }
    if(!ok) continue;
    for(const [k, v] of areas){ const [c, r] = k.split(',').map(Number); if(sz(r * w + c) !== v) ok = false; }
    if(!ok) continue;
    out.push(pieces.map(p => p.map(cell)));
  }
  return out;
}
let made = 0, bad = 0, deds = 0, tsDeds = 0, facts = 0, tsFacts = 0, unsound = 0, tried = 0; const tally = { 0: 0, 1: 0, 2: 0 };
for(let i = 0; made < N && tried < N * 50; i++){
  tried++;
  const seed = seed0 * 7919 + i, rnd = L.rng(seed), pick = a => a[Math.floor(rnd() * a.length)];
  const w = 2 + Math.floor(rnd() * 4), h = 2 + Math.floor(rnd() * 3), T = w * h;
  if(T > 16 || T < 4) continue;
  const key = (c, r) => c + ',' + r, act = (c, r) => c >= 0 && r >= 0 && c < w && r < h;
  const all = []; for(let r = 0; r < h; r++) for(let c = 0; c < w; c++) all.push(key(c, r));
  const conn = set => { if(!set.size) return false; const s0 = [...set][0], seen = new Set([s0]), q = [s0]; while(q.length){ const [c, r] = q.pop().split(',').map(Number); for(const [X, Y] of [[c+1,r],[c-1,r],[c,r+1],[c,r-1]]){ const k = key(X, Y); if(set.has(k) && !seen.has(k)){ seen.add(k); q.push(k); } } } return seen.size === set.size; };
  const target = 1 + Math.floor(rnd() * (T - 1));
  const A = new Set([pick(all)]);
  for(let g = 0; g < 400 && A.size < target; g++){
    const [c, r] = pick([...A]).split(',').map(Number), [dc, dr] = pick([[1,0],[-1,0],[0,1],[0,-1]]), k = key(c + dc, r + dr);
    if(act(c + dc, r + dr)) A.add(k);
  }
  const B = new Set(all.filter(k => !A.has(k)));
  if(!conn(B)) continue;
  const cut = [];
  for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
    if(c + 1 < w && A.has(key(c, r)) !== A.has(key(c + 1, r))) cut.push([`v:${c},${r}`, key(c, r), key(c + 1, r)]);
    if(r + 1 < h && A.has(key(c, r)) !== A.has(key(c, r + 1))) cut.push([`h:${c},${r}`, key(c, r), key(c, r + 1)]);
  }
  const size = k => A.has(k) ? A.size : B.size, walls = new Map();
  const nRel = 1 + Math.floor(rnd() * 3);
  for(let q = 0; q < nRel; q++){
    const [ek, k1, k2] = pick(cut); let kind;
    if(rnd() < 0.5){ kind = size(k1) < size(k2) ? 'lt' : size(k1) > size(k2) ? 'gt' : pick(['lt', 'gt']); if(rnd() < 0.1) kind = kind === 'lt' ? 'gt' : 'lt'; }
    else { let n = Math.abs(size(k1) - size(k2)); if(rnd() < 0.15) n = Math.max(0, n + pick([-2, -1, 1, 2])); if(n > 9) n = 9; kind = 'diff' + n; }
    walls.set(ek, kind);
  }
  for(const [ek] of cut) if(!walls.has(ek) && rnd() < 0.15) walls.set(ek, 'wall');
  const roses = new Map(); let rules = { precision: null, min: null, max: null };
  if(rnd() < 0.6){ roses.set(pick([...A]), '1'); const other = rnd() < 0.1 ? [...A] : [...B]; const k = pick(other); if(roses.has(k)) continue; roses.set(k, '1'); }
  else rules.min = Math.floor(T / 3) + 1;
  const areas = new Map();
  if(rnd() < 0.3){ const k = pick(all); if(!roses.has(k)) areas.set(k, rnd() < 0.85 ? size(k) : 1 + Math.floor(rnd() * T)); }
  made++;
  const puzzle = { w, h, active: L.makeGrid(w, h, 1), walls, roses, polyominoes: new Map(), areaNumbers: areas, palisades: new Map(), compasses: new Map(), watchtowers: new Map() };
  const P = { puzzle, rules, bank: [], hints: null };
  const sols = twoOracle(w, h, walls, roses, rules, areas);
  const sigs = sols.map(O.sigCells); tally[Math.min(sols.length, 2)]++;
  const together = (sg, a, b) => sg.split('|').some(p => { const cs = p.split(';'); return cs.includes(a) && cs.includes(b); });
  for(const dopts of [{ testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true }, { testNodes: 30, restart: 'continue', order: 'clues', useWitness: true, keepEvents: true, portfolio: false }]){
    const r = L.deduce(P, dopts, 2, 400000);
    if(r.exceeded) continue;
    const want = Math.min(sols.length, 2);
    if(!(r.sols.length === want && r.sols.every(s => sigs.includes(L.sig(s))))){ bad++; console.log('VERDICT MISMATCH seed', seed, 'oracle', sols.length, 'got', r.sols.length); }
    for(const ev of r.events){
      if(ev.type === 'deduce'){
        deds++; if(ev.rule === 'two-sizes') tsDeds++;
        const sp = ev.spot;
        for(const sg of sigs) if(together(sg, `${sp.c1},${sp.r1}`, `${sp.c2},${sp.r2}`) !== (ev.value === 'same')){ unsound++; console.log('UNSOUND', ev.value, sp.key, ev.rule, 'seed', seed); break; }
      } else if(ev.type === 'fact'){
        facts++; if(ev.rule === 'two-sizes') tsFacts++;
        const a = ev.a.join(','), b = ev.b.join(','), want = ev.kind === 'join';
        for(const sg of sigs) if(together(sg, a, b) !== want){ unsound++; console.log('UNSOUND FACT', ev.kind, a, b, ev.rule, 'seed', seed); break; }
      }
    }
  }
}
console.log(`two-piece sizes fuzz: ${made} puzzles (oracle: ${tally[0]} none, ${tally[1]} unique, ${tally[2]} several), deductions checked ${deds} (two-sizes ${tsDeds}), facts ${facts} (two-sizes ${tsFacts}), verdict mismatches ${bad}, unsound ${unsound}`);
process.exit(bad || unsound ? 1 : 0);
