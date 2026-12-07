// ================= MAKE UNIQUE (v163, V1.1.23) =================
// makeUnique(job, set, run): from a puzzle with several solutions, find versions that have exactly one, within a cost limit.
//   job: { w, h, puzzle, bank, rules, hints, ban, opts }   (opts: the page's solver options, used for every solve)
//   set: { types: [...MU_TYPES], add, remove, modify, maxCost, evalMs (per version, raised to 3x the puzzle's own time), rootMs, width, branch, pool, maxEvals }
//   run: { shouldStop() }   stop asked: the search ends and gives what it found so far
// Costs: add 1, remove 1, modify 1 (a compass: one direction at a time); a move is a remove plus an add (2).
// How (see patch_core163.py):
//   1. The puzzle is solved for a few of its solutions (set.pool). One of them is the target T, the others are known rivals.
//   2. An add (or a compass direction filled in) whose value is read from T keeps T a solution, and rules out every rival whose
//      value differs there. Candidates are ranked by how many known rivals they rule out; T stays a solution, so the puzzle never
//      becomes impossible on that path. Every candidate is solved for real (up to 2 solutions): one solution = a unique version,
//      two = the second one becomes a known rival for the next level.
//   3. A modify of a clue with one value (area number, difference, palisade, rose, watchtower, inequality, polyomino) and the
//      puzzle borders change which solutions exist: they are tried as first changes and solved for real.
//   4. Removes: from each unique version found, clues are removed one by one while the puzzle stays unique (harder versions).
//   Level by level (cost 1, 2, ...), at most set.width states kept per level, set.width * set.branch candidates tried per level
//   (at least set.branch per state).
// Yields { type: 'mu-progress', ... } now and then (null between solver events); the last event is { type: 'mu-done', ... }.
const MU_EDGE = ['wall', 'link', 'delta', 'gemini', 'ineq', 'diff'], MU_TILE = ['rose', 'polyomino', 'area', 'palisade', 'compass'];
const MU_TYPES = MU_EDGE.concat(MU_TILE, ['watchtower', 'border']);
const MU_DIRS = ['n', 'e', 's', 'w'];
function muEdgeKind(t){ return t === 'lt' || t === 'gt' ? 'ineq' : (/^diff\d+$/.test(t) ? 'diff' : t); }
function muSpecial(walls){
  const out = [];
  walls.forEach((t, key) => {
    if(t === 'wall' || t === 'link') return;
    const m = /^([vh]):(\d+),(\d+)$/.exec(key); if(!m) return;
    const c = +m[2], r = +m[3], c2 = m[1] === 'v' ? c + 1 : c, r2 = m[1] === 'v' ? r : r + 1;
    if(t === 'delta' || t === 'gemini' || t === 'lt' || t === 'gt') out.push({ c1: c, r1: r, c2, r2, kind: t });
    else if(/^diff\d+$/.test(t)) out.push({ c1: c, r1: r, c2, r2, kind: 'diff', value: parseInt(t.slice(4), 10) });
  });
  return out;
}
function muClone(pz){
  const cp = new Map(); (pz.compasses || new Map()).forEach((v, k) => cp.set(k, Object.assign({}, v)));
  return Object.assign({}, pz, { active: pz.active.map(r => r.slice()), walls: new Map(pz.walls), roses: new Map(pz.roses || []), polyominoes: new Map(pz.polyominoes || []),
    areaNumbers: new Map(pz.areaNumbers || []), palisades: new Map(pz.palisades || []), compasses: cp, watchtowers: new Map(pz.watchtowers || []) });
}
function muEdgeTiles(key){ const m = /^([vh]):(\d+),(\d+)$/.exec(key); const c = +m[2], r = +m[3]; return m[1] === 'v' ? [c, r, c + 1, r] : [c, r, c, r + 1]; }
function muAct(pz, c, r){ return c >= 0 && r >= 0 && c < pz.w && r < pz.h && !!pz.active[r][c]; }
function muTileClue(pz, k){ return pz.roses.has(k) || pz.polyominoes.has(k) || pz.areaNumbers.has(k) || pz.palisades.has(k) || pz.compasses.has(k); }
const MU_TILE_MAP = { rose: 'roses', polyomino: 'polyominoes', area: 'areaNumbers', palisade: 'palisades', compass: 'compasses' };
// every clue of the puzzle: { type, key, value }
function muClues(pz){
  const out = [];
  pz.walls.forEach((t, key) => { const [c, r, c2, r2] = muEdgeTiles(key); if(muAct(pz, c, r) && muAct(pz, c2, r2)) out.push({ type: muEdgeKind(t), key, value: t }); });
  for(const type of MU_TILE) pz[MU_TILE_MAP[type]].forEach((v, key) => out.push({ type, key, value: v }));
  pz.watchtowers.forEach((v, key) => out.push({ type: 'watchtower', key, value: v }));
  return out;
}
// a change: { op: 'add' | 'remove' | 'modify', type, key, value, old, dir }   (value / old: the clue's value; dir: a compass direction)
function muApply(pz, ch){
  const q = muClone(pz);
  if(ch.type === 'border'){
    const [c, r] = ch.key.split(',').map(Number); q.active[r][c] = ch.op === 'add' ? 1 : 0;
    if(ch.op === 'remove') for(const k of [`v:${c - 1},${r}`, `v:${c},${r}`, `h:${c},${r - 1}`, `h:${c},${r}`]) q.walls.delete(k);
    return q;
  }
  if(MU_EDGE.includes(ch.type)){ if(ch.op === 'remove') q.walls.delete(ch.key); else q.walls.set(ch.key, ch.value); return q; }
  if(ch.type === 'watchtower'){ if(ch.op === 'remove') q.watchtowers.delete(ch.key); else q.watchtowers.set(ch.key, ch.value); return q; }
  const m = q[MU_TILE_MAP[ch.type]];
  if(ch.op === 'remove'){ m.delete(ch.key); return q; }
  if(ch.type === 'compass'){
    const cur = Object.assign({ n: null, e: null, s: null, w: null }, ch.op === 'modify' ? m.get(ch.key) : null);
    cur[ch.dir] = ch.value; m.set(ch.key, cur); return q;
  }
  m.set(ch.key, ch.value); return q;
}
// a tiling, read for clue values
function muTiling(pieces){
  const pid = new Map(), size = [], shape = [];
  pieces.forEach((p, i) => { for(const [c, r] of p.cells) pid.set(c + ',' + r, i); size.push(p.cells.length); shape.push(canonicalShapeKey(p.cells)); });
  const sig = pieces.map(p => p.cells.map(([c, r]) => c + ',' + r).sort().join(';')).sort().join('|');
  return { pieces, pid, size, shape, sig };
}
// the value a clue must have for the tiling S to keep it (null: no value fits)
function muVal(type, key, S, pz, dir){
  if(MU_EDGE.includes(type)){
    const [c, r, c2, r2] = muEdgeTiles(key), a = S.pid.get(c + ',' + r), b = S.pid.get(c2 + ',' + r2);
    if(a === undefined || b === undefined) return null;
    if(type === 'link') return a === b ? 'link' : null;
    if(a === b) return null;
    if(type === 'wall') return 'wall';
    if(type === 'delta') return S.shape[a] !== S.shape[b] ? 'delta' : null;
    if(type === 'gemini') return S.shape[a] === S.shape[b] ? 'gemini' : null;
    if(type === 'ineq') return S.size[a] < S.size[b] ? 'lt' : S.size[a] > S.size[b] ? 'gt' : null;
    const d = Math.abs(S.size[a] - S.size[b]); return d <= 9 ? 'diff' + d : null;
  }
  if(type === 'watchtower'){
    const [x, y] = key.split(',').map(Number), set = new Set();
    for(const [c, r] of [[x - 1, y - 1], [x, y - 1], [x - 1, y], [x, y]]){ const p = S.pid.get(c + ',' + r); if(p !== undefined) set.add(p); }
    return set.size || null;
  }
  const p = S.pid.get(key); if(p === undefined) return null;
  const [c, r] = key.split(',').map(Number);
  if(type === 'area') return S.size[p];
  if(type === 'polyomino'){ const cells = normalizeCells(S.pieces[p].cells.map(q => q.slice())); return { cells, canonicalKey: S.shape[p] }; }
  if(type === 'compass'){
    let n = 0; for(const [x, y] of S.pieces[p].cells) if(dir === 'n' ? y < r : dir === 's' ? y > r : dir === 'e' ? x > c : x < c) n++;
    return n;
  }
  if(type === 'palisade'){
    const s = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dc, dr]) => S.pid.get((c + dc) + ',' + (r + dr)) !== p ? 1 : 0), n = s[0] + s[1] + s[2] + s[3];
    return n === 2 ? (s[0] + s[2] === 1 ? '2c' : '2s') : String(n);
  }
  return null;                                                         // roses: one rose never fits a tiling it is added to
}
function muSame(type, a, b){
  if(a === null || b === null) return a === b;
  if(type === 'polyomino') return a.canonicalKey === b.canonicalKey;
  return a === b;
}
function muFmt(type, v){ return type === 'polyomino' ? (v && v.cells ? v.cells.length + '-tile' : '') : v == null ? '-' : String(v); }
// how big a modify is (ties between results: smaller first)
function muMag(ch){
  if(ch.op !== 'modify') return 0;
  const num = v => typeof v === 'number' ? v : (typeof v === 'string' && /^diff\d+$/.test(v)) ? +v.slice(4) : (typeof v === 'string' && /^\d$/.test(v)) ? +v : null;
  if(ch.type === 'polyomino') return 1 + Math.abs(((ch.value && ch.value.cells) || []).length - ((ch.old && ch.old.cells) || []).length);
  if(ch.old == null || ch.value == null) return 1;
  const a = num(ch.old), b = num(ch.value); return a !== null && b !== null ? Math.max(1, Math.abs(a - b)) : 1;
}
// does the tiling S satisfy every rule of pz (the full rule check: every edge pinned)
function muValid(pz, job, S){
  let ctx; try { ctx = buildSolverContext(pz, job.bank, job.rules, job.hints, job.ban); } catch(e){ return false; }
  const W = new Set(), links = [];
  for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
    if(!muAct(pz, c, r)) continue;
    const a = S.pid.get(c + ',' + r); if(a === undefined) return false;
    for(const [c2, r2, key] of [[c + 1, r, `v:${c},${r}`], [c, r + 1, `h:${c},${r}`]]){
      if(!muAct(pz, c2, r2)) continue;
      const b = S.pid.get(c2 + ',' + r2); if(b === undefined) return false;
      if(a !== b) W.add(key); else links.push([c, r, c2, r2]);
    }
  }
  for(const ev of solvePuzzle(pz.w, pz.h, ctx, muSpecial(pz.walls), 0, { extraWalls: W, links })) if(ev.type === 'solution') return true;
  return false;
}
function muSig(changes){
  return changes.map(ch => [ch.op, ch.type, ch.key, ch.dir || '', ch.type === 'polyomino' && ch.value ? ch.value.canonicalKey : String(ch.value)].join(':')).sort().join(' ');
}
function muDescribe(ch){
  const where = ch.type === 'border' || MU_EDGE.includes(ch.type) || ch.type === 'watchtower' ? ch.key : ch.key;
  if(ch.op === 'add') return `add ${ch.type}${ch.dir ? ' ' + ch.dir : ''} ${muFmt(ch.type, ch.value)} at ${where}`;
  if(ch.op === 'remove') return `remove ${ch.type} at ${where}`;
  return `modify ${ch.type}${ch.dir ? ' ' + ch.dir : ''} at ${where}: ${muFmt(ch.type, ch.old)} to ${muFmt(ch.type, ch.value)}`;
}
function* makeUnique(job, given, run){
  const set = { types: MU_TYPES.slice(), add: true, remove: true, modify: true, maxCost: 5, evalMs: 10000, rootMs: 600000, width: 6, branch: 3, pool: 24, maxEvals: 400 };
  for(const [k, v] of Object.entries(given || {})) if(v !== undefined && v !== null) set[k] = v;
  const stop = () => !!(run && run.shouldStop && run.shouldStop());
  const T0 = nowMs(), allow = new Set(set.types), maxCost = Math.max(1, Math.min(10, set.maxCost | 0));
  let evals = 0, stopped = false, why = 'done';
  const found = [], seen = new Set(), tried = new Set();
  const base = muClone(job.puzzle), sopts = Object.assign({}, job.opts || {});
  const progress = (phase, level) => ({ type: 'mu-progress', phase, level, evals, found: found.length, best: found.length ? Math.min(...found.map(f => f.cost)) : null, ms: nowMs() - T0 });
  // solve pz for up to max solutions; { sols, timeout, ms }
  let evalLim = set.evalMs;                                           // per version: at least evalMs, 3 times the puzzle's own time
  function* solve(pz, max, lim){
    const t0 = nowMs(); if(lim === undefined) lim = evalLim; const sols = []; let timeout = false;
    let ctx; try { ctx = buildSolverContext(pz, job.bank, job.rules, job.hints, job.ban); } catch(e){ return { sols, timeout: true, ms: 0 }; }
    const gen = deduceSolve(pz.w, pz.h, ctx, muSpecial(pz.walls), Object.assign({}, sopts, { stopAtTwo: max <= 2, stopScan: () => stop() }));
    try {
      for(const ev of gen){
        if(ev.type === 'solution'){ sols.push(ev.pieces); if(sols.length >= max) break; }
        else if(ev.type === 'budget-exceeded'){ timeout = true; break; }
        if(nowMs() - t0 > lim || stop()){ timeout = true; break; }
        yield null;
      }
    } finally { try { gen.return(); } catch(e){} }
    evals++;
    return { sols, timeout, ms: nowMs() - t0 };
  }
  const counts = changes => { let a = 0, r = 0, m = 0, mag = 0; for(const ch of changes){ if(ch.op === 'add') a++; else if(ch.op === 'remove') r++; else { m++; mag += muMag(ch); } } return { adds: a, removes: r, modifies: m, mag }; };
  const record = (pz, changes, res) => {
    const s = muSig(changes); if(seen.has(s)) return; seen.add(s);
    const cost = changes.length;
    found.push(Object.assign({ puzzle: pz, changes, cost, ms: res.ms, solution: res.sols[0], order: found.length, text: changes.map(muDescribe) }, counts(changes)));
  };
  const out = done => {
    const key = f => [f.cost, f.adds, f.removes, f.mag, f.order];
    const cmp = (a, b) => { const x = key(a), y = key(b); for(let i = 0; i < x.length; i++) if(x[i] !== y[i]) return x[i] - y[i]; return 0; };
    const least = found.slice().sort(cmp)[0] || null;
    const fastest = found.slice().sort((a, b) => a.ms - b.ms || cmp(a, b))[0] || null;
    const slowest = found.slice().sort((a, b) => b.ms - a.ms || cmp(a, b))[0] || null;
    return { type: 'mu-done', why: done, least, fastest, slowest, found: found.length, evals, ms: nowMs() - T0, list: found.map(f => ({ cost: f.cost, adds: f.adds, removes: f.removes, mag: f.mag, ms: f.ms, order: f.order })) };
  };
  // 0. the puzzle itself
  yield progress('start', 0);
  const r0 = yield* solve(base, 2, set.rootMs);
  evalLim = Math.max(set.evalMs, 3 * r0.ms);
  if(r0.timeout && r0.sols.length < 2){ yield out(stop() ? 'stopped' : 'slow'); return; }
  if(r0.sols.length === 0){ yield out('impossible'); return; }
  if(r0.sols.length === 1){ yield out('unique'); return; }
  const pool0 = r0.sols.map(muTiling);
  {                                                                   // a few more rivals from the exact search, briefly
    const sg = new Set(pool0.map(S => S.sig)), t1 = nowMs();
    try {
      const ctx = buildSolverContext(base, job.bank, job.rules, job.hints, job.ban);
      for(const ev of solvePuzzle(base.w, base.h, ctx, muSpecial(base.walls), 0, { deadline: nowMs() + Math.min(3000, evalLim / 2) })){
        if(ev.type === 'solution'){ const S = muTiling(ev.pieces); if(!sg.has(S.sig)){ sg.add(S.sig); pool0.push(S); } if(pool0.length >= set.pool) break; }
        else if(ev.type === 'timeout' || ev.type === 'budget-exceeded') break;
        if(nowMs() - t1 > 3000 || stop()) break;
        yield null;
      }
    } catch(e){}
  }
  const clues0 = muClues(base);
  // the tiles / edges where the known solutions differ (exploratory changes are tried there first)
  const diffTiles = new Set();
  for(let i = 1; i < pool0.length; i++) for(const [k, p] of pool0[0].pid){ const q = pool0[i].pid.get(k);
    for(const [dc, dr] of [[1, 0], [0, 1]]){ const [c, r] = k.split(',').map(Number), k2 = (c + dc) + ',' + (r + dr); if(!pool0[0].pid.has(k2)) continue;
      if((pool0[0].pid.get(k2) === p) !== (pool0[i].pid.get(k2) === q)){ diffTiles.add(k); diffTiles.add(k2); } } }
  const near = key => { const parts = key.replace(/^[vh]:/, '').split(',').map(Number); let best = 99; for(const k of diffTiles){ const [c, r] = k.split(',').map(Number); best = Math.min(best, Math.abs(c - parts[0]) + Math.abs(r - parts[1])); } return best; };
  // candidates that keep T and rule out known rivals
  function keepCands(pz, T, rivals){
    const cands = [];
    const consider = (ch, valAt) => {
      const vT = valAt(T); if(vT === null || vT === undefined) return;
      ch.value = vT; let kills = 0;
      for(const S of rivals) if(!muSame(ch.type, valAt(S), vT)) kills++;
      if(kills) cands.push({ ch, kills });
    };
    const edgeKeys = [];
    for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
      if(muAct(pz, c + 1, r) && muAct(pz, c, r)) edgeKeys.push(`v:${c},${r}`);
      if(muAct(pz, c, r + 1) && muAct(pz, c, r)) edgeKeys.push(`h:${c},${r}`);
    }
    if(set.add){
      for(const key of edgeKeys){
        const cur = pz.walls.get(key);
        if(cur !== undefined && cur !== 'wall') continue;
        for(const type of MU_EDGE){
          if(!allow.has(type)) continue;
          if(cur === 'wall' && (type === 'wall' || type === 'link')) continue;
          consider({ op: 'add', type, key, old: cur === 'wall' ? 'wall' : undefined }, S => muVal(type, key, S, pz));
        }
      }
      for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
        const key = c + ',' + r; if(!muAct(pz, c, r) || muTileClue(pz, key)) continue;
        for(const type of ['area', 'polyomino', 'palisade']) if(allow.has(type)) consider({ op: 'add', type, key }, S => muVal(type, key, S, pz));
        if(allow.has('compass')) for(const d of MU_DIRS) consider({ op: 'add', type: 'compass', key, dir: d }, S => muVal('compass', key, S, pz, d));
      }
      if(allow.has('watchtower')) for(let y = 1; y < pz.h; y++) for(let x = 1; x < pz.w; x++){
        const key = x + ',' + y; if(pz.watchtowers.has(key)) continue;
        let n = 0; for(const [c, r] of [[x - 1, y - 1], [x, y - 1], [x - 1, y], [x, y]]) if(muAct(pz, c, r)) n++;
        if(n >= 2) consider({ op: 'add', type: 'watchtower', key }, S => muVal('watchtower', key, S, pz));
      }
    }
    if(set.modify && allow.has('compass')) pz.compasses.forEach((cp, key) => {
      for(const d of MU_DIRS) if(cp[d] == null) consider({ op: 'modify', type: 'compass', key, dir: d, old: null }, S => muVal('compass', key, S, pz, d));
    });
    return cands;
  }
  // pick up to n candidates: most rivals ruled out first, then different kinds / places, then near the differences
  function pick(cands, n, salt, ok){                                  // ok: the change keeps the target a solution (checked lazily)
    const sorted = cands.map((x, i) => ({ x, i, d: near(x.ch.key), h: ((i * 2654435761 + salt * 40503) >>> 0) % 997 }))
      .sort((a, b) => b.x.kills - a.x.kills || a.d - b.d || a.h - b.h).map(o => o.x);
    const outp = [], usedType = new Map(), bad = new Set(); let checks = 0;
    for(const pass of [0, 1]) for(const c of sorted){
      if(outp.length >= n) break;
      if(outp.includes(c) || bad.has(c)) continue;
      if(pass === 0 && (usedType.get(c.ch.type) || 0) >= 1) continue;
      if(ok){ if(checks >= 60) break; checks++; if(!ok(c)){ bad.add(c); continue; } }   // e.g. Solitude: no second clue in a piece
      outp.push(c); usedType.set(c.ch.type, (usedType.get(c.ch.type) || 0) + 1);
    }
    return outp;
  }
  // exploratory first changes: modifies of single-valued clues, puzzle borders (solved for real)
  function exploreCands(pz){
    const outp = [];
    if(set.modify) for(const cl of clues0){
      if(!allow.has(cl.type)) continue;
      const v = cl.value, vals = [];
      if(cl.type === 'area'){ if(v > 1) vals.push(v - 1); vals.push(v + 1); }
      else if(cl.type === 'diff'){ const d = +v.slice(4); if(d > 0) vals.push('diff' + (d - 1)); if(d < 9) vals.push('diff' + (d + 1)); }
      else if(cl.type === 'ineq') vals.push(v === 'lt' ? 'gt' : 'lt');
      else if(cl.type === 'palisade') for(const k of ['0', '1', '2c', '2s', '3', '4']) if(k !== v) vals.push(k);
      else if(cl.type === 'watchtower'){ if(v > 1) vals.push(v - 1); if(v < 4) vals.push(v + 1); }
      else if(cl.type === 'rose') for(let t = 1; t <= 5; t++) if(t !== v) vals.push(t);
      else if(cl.type === 'compass') for(const d of MU_DIRS){ if(v[d] != null){ if(v[d] > 0) outp.push({ op: 'modify', type: 'compass', key: cl.key, dir: d, old: v[d], value: v[d] - 1 }); outp.push({ op: 'modify', type: 'compass', key: cl.key, dir: d, old: v[d], value: v[d] + 1 }); } }
      else if(cl.type === 'polyomino'){ const seenK = new Set([v.canonicalKey]); for(const S of pool0){ const w = muVal('polyomino', cl.key, S, pz); if(w && !seenK.has(w.canonicalKey)){ seenK.add(w.canonicalKey); vals.push(w); } } }
      for(const val of vals) outp.push({ op: 'modify', type: cl.type, key: cl.key, old: v, value: val });
    }
    if(allow.has('border')){
      for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
        const key = c + ',' + r, on = muAct(pz, c, r);
        const nb = [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].map(([x, y]) => muAct(pz, x, y));
        if(on && set.remove && !muTileClue(pz, key) && nb.some(b => !b)) outp.push({ op: 'remove', type: 'border', key });
        if(!on && set.add && nb.some(b => b)) outp.push({ op: 'add', type: 'border', key });
      }
    }
    return outp.map((ch, i) => ({ ch, d: near(ch.key), i })).sort((a, b) => a.d - b.d || a.i - b.i).slice(0, Math.max(6, set.width * 2)).map(o => o.ch);
  }
  // 1. levels
  let level = [];                                                     // states { pz, changes, T, rivals }
  for(let i = 0; i < Math.min(pool0.length, 3); i++) level.push({ pz: base, changes: [], T: pool0[i], rivals: pool0.filter((_, j) => j !== i) });
  for(let cost = 1; cost <= maxCost && !stopped; cost++){
    const next = [];
    yield progress('search', cost);
    const tryChild = function*(st, ch, keepT){
      const changes = st.changes.concat([ch]), s = muSig(changes);
      if(tried.has(s)) return; tried.add(s);
      if(evals >= set.maxEvals || stop()){ stopped = true; return; }
      const pz = muApply(st.pz, ch);
      if(keepT && !muValid(pz, job, st.T)) return;                     // the target must stay a solution
      const res = yield* solve(pz, 2);
      yield progress('search', cost);
      if(res.timeout) return;
      if(res.sols.length === 1){ record(pz, changes, res); return; }
      if(res.sols.length === 0) return;
      const tl = res.sols.map(muTiling);
      const T = keepT ? st.T : tl[0];
      const rivals = (keepT ? st.rivals.filter(S => muValid(pz, job, S)) : []).concat(tl.filter(S => S.sig !== T.sig));
      const uniq = []; const sg = new Set([T.sig]); for(const S of rivals) if(!sg.has(S.sig)){ sg.add(S.sig); uniq.push(S); }
      next.push({ pz, changes, T, rivals: uniq, kills: uniq.length });
    };
    let salt = 0;
    const per = Math.max(set.branch, Math.ceil(set.width * set.branch / level.length));   // the level's tries, spread over its states
    for(const st of level){
      if(stopped) break;
      salt++;
      for(const c of pick(keepCands(st.pz, st.T, st.rivals), per, salt, c => muValid(muApply(st.pz, c.ch), job, st.T))){ yield* tryChild(st, c.ch, true); if(stopped) break; }
      if(cost === 1 && !stopped && st === level[0]) for(const ch of exploreCands(st.pz)){ yield* tryChild(st, ch, false); if(stopped) break; }
    }
    // keep the states with the fewest known rivals (closest to unique), different change sets
    next.sort((a, b) => a.kills - b.kills);
    level = next.slice(0, set.width);
    if(!level.length) break;
  }
  // 2. removes: from the unique versions, remove clues one by one while the puzzle stays unique (harder versions)
  if(set.remove && !stopped){
    const starts = found.slice().sort((a, b) => a.cost - b.cost).slice(0, 4);
    for(const f of starts){
      let pz = f.puzzle, changes = f.changes, solution = f.solution;
      const own = new Set(changes.map(ch => ch.key));
      const cands = muClues(base).filter(cl => allow.has(cl.type) && !own.has(cl.key));
      for(let i = 0; i < cands.length && changes.length < maxCost && !stopped; i++){
        const cl = cands[(i * 7 + f.order) % cands.length];
        const ch = { op: 'remove', type: cl.type, key: cl.key, old: cl.value };
        const ch2 = changes.concat([ch]), s = muSig(ch2); if(tried.has(s)) continue; tried.add(s);
        if(evals >= set.maxEvals || stop()){ stopped = true; break; }
        const pz2 = muApply(pz, ch);
        const res = yield* solve(pz2, 2);
        yield progress('remove', ch2.length);
        if(!res.timeout && res.sols.length === 1){ record(pz2, ch2, res); pz = pz2; changes = ch2; solution = res.sols[0]; }
        if(i >= 12) break;
      }
    }
  }
  if(stopped) why = stop() ? 'stopped' : 'budget';
  yield out(why);
}
