#!/usr/bin/env node
// Make unique on the base-game puzzles (needs dev/game_puzzles_converted, which is not in the repository).
// A case: take a unique base-game puzzle, break it until it has several solutions (checked by the page's solver), then run makeUnique on
// it with the page's defaults (Add, Remove, Modify, at most 5 changes). Ways to break it (modes):
//   remove: one clue (or one compass direction) of a kind      modify: one clue's value of a kind
//   multi:  2 or 3 clues of any kinds at once                  add: a clue added (a rose of a type the puzzle has; with Solitude an area number)
// The runs (--runs kind,all; default both):
//   "kind": only the clue type that was broken may change;      "all": every clue type of the puzzle (as "Use puzzle clues", plus that type).
// Recorded per run: total time, versions solved, unique versions found, how it ended, and for the three results (fewest changes, fastest,
// slowest) the cost, adds / removes / modifies, the clue types changed, the solve time, whether it is the original puzzle again (same clues)
// and whether its solution is the original one.
// "agree": the share of the inner edges (wall or not) where a result's solution matches the original puzzle's solution.
//   node tools/mu_bench.js [--remove 7] [--modify 6] [--multi 0] [--add 0] [--runs kind,all] [--seed 1] [--jobs 3] [--max-ms 5000]
//                          [--limit-s 600] [--out file.jsonl] [--resume]           (GLIMMITH_CORE=<core> to test another core)
//   node tools/mu_bench.js --report file.jsonl          the tables only
// The .jsonl holds clue positions of game puzzles: keep it out of the repository (the report has none).
'use strict';
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const KINDS = ['roses', 'polyominoes', 'areaNumbers', 'palisades', 'compasses', 'watchtowers', 'wall', 'delta', 'gemini', 'ltgt', 'diff'];
const MODIFY_KINDS = ['roses', 'polyominoes', 'areaNumbers', 'palisades', 'compasses', 'watchtowers', 'ltgt', 'diff'];
const MU_TYPE = { roses: 'rose', polyominoes: 'polyomino', areaNumbers: 'area', palisades: 'palisade', compasses: 'compass', watchtowers: 'watchtower', wall: 'wall', delta: 'delta', gemini: 'gemini', ltgt: 'ineq', diff: 'diff' };
const SOL_RULE = r => !!(r && r.solitude);
const TILE_KINDS = ['roses', 'polyominoes', 'areaNumbers', 'palisades', 'compasses', 'watchtowers'];
const PAGE_OPTS = { testMs: 100, restart: 'continue', order: 'clues', focusMode: 'near', nearShare: 0.4, useWitness: true, exact: 'edge', nodeBudget: 0, edgeSteps: true, noScan: true };

function load(file){
  const j = JSON.parse(fs.readFileSync(file, 'utf8')), pz = j.puzzles[0], st = pz.state, p = st.puzzle, M = a => new Map(a || []);
  return { P: { puzzle: { w: p.w, h: p.h, active: p.active.map(r => r.slice()), walls: M(p.walls), roses: M(p.roses), polyominoes: M(p.polyominoes), areaNumbers: M(p.areaNumbers),
    palisades: M(p.palisades), compasses: M(p.compasses), watchtowers: M(p.watchtowers) }, bank: st.shapeBank || [], rules: st.sizeRules, ban: st.banShapes || [] },
    sol: pz.solutionWalls ? new Set(pz.solutionWalls) : null };
}
const wallKind = t => t === 'wall' ? 'wall' : (t === 'lt' || t === 'gt') ? 'ltgt' : t.startsWith('diff') ? 'diff' : t;
function cluesOf(P, kind){
  const z = P.puzzle;
  if(TILE_KINDS.includes(kind)) return [...z[kind].keys()];
  return [...z.walls].filter(([, t]) => wallKind(t) === kind).map(([k]) => k);
}
function sigOfPieces(ps){ return ps.map(p => (p.cells || p).map(c => c.join(',')).sort().join(';')).sort().join('|'); }
function piecesFromWalls(P, sw){
  const { w, h, active } = P.puzzle, id = new Map(), out = [];
  for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
    if(!active[r][c] || id.has(c + ',' + r)) continue;
    const cells = [], st = [[c, r]]; id.set(c + ',' + r, out.length);
    while(st.length){ const [x, y] = st.pop(); cells.push([x, y]);
      for(const [dx, dy, k] of [[1, 0, `v:${x},${y}`], [-1, 0, `v:${x - 1},${y}`], [0, 1, `h:${x},${y}`], [0, -1, `h:${x},${y - 1}`]]){
        const X = x + dx, Y = y + dy; if(X < 0 || Y < 0 || X >= w || Y >= h || !active[Y][X] || sw.has(k) || id.has(X + ',' + Y)) continue; id.set(X + ',' + Y, out.length); st.push([X, Y]); } }
    out.push({ cells });
  }
  return out;
}

// ------------------------------------------------------------------ worker: one case
if(!isMainThread){
  const { file, kind, mode, seed0, limitMs, runNames } = workerData;
  const L = require(path.join(root, 'fuzzlib.js')), S = L.S;
  let seed = seed0; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const { P, sol } = load(file);
  const storedPieces = sol ? piecesFromWalls(P, sol) : null, storedSig = storedPieces ? sigOfPieces(storedPieces) : null;
  const pidOf = ps => { const m = new Map(); ps.forEach((p, i) => (p.cells || p).forEach(([c, r]) => m.set(c + ',' + r, i))); return m; };
  const agree = ps => {                      // inner edges with the same status (wall / same piece) as in the original solution
    if(!storedPieces) return null; const A = pidOf(storedPieces), B = pidOf(ps); let n = 0, same = 0;
    for(const [k, a] of A){ const [c, r] = k.split(',').map(Number);
      for(const k2 of [(c + 1) + ',' + r, c + ',' + (r + 1)]){ if(!A.has(k2) || !B.has(k) || !B.has(k2)) continue; n++; if((A.get(k2) === a) === (B.get(k2) === B.get(k))) same++; } }
    return n ? same / n : null;
  };
  const norm = (type, v) => type === 'polyomino' ? (v.canonicalKey || JSON.stringify(v.cells)) : type === 'compass' ? ['n', 'e', 's', 'w'].map(d => v[d] == null ? '-' : v[d]).join('/') : String(v);
  const clueSet = pz => S.muClues(pz).map(c => c.type + '|' + c.key + '|' + norm(c.type, c.value)).sort().join(' ');
  const original = clueSet(P.puzzle);
  const verdict = (pz, ms) => {             // the page's solver, stop at two
    const ctx = S.buildSolverContext(pz, P.bank, P.rules, null, P.ban), t0 = Date.now(); let n = 0, late = false;
    for(const ev of S.deduceSolve(pz.w, pz.h, ctx, L.collectSpecialEdges(pz.walls), Object.assign({}, PAGE_OPTS, { stopAtTwo: true, stopScan: () => Date.now() - t0 > ms }))){
      if(ev.type === 'solution'){ if(++n >= 2) break; }
      else if(ev.type === 'impossible-early') break;
      if(Date.now() - t0 > ms){ late = true; break; }
    }
    return { v: late ? 'TIMEOUT' : n >= 2 ? 'SEVERAL' : n === 1 ? 'UNIQUE' : 'NONE', ms: Date.now() - t0 };
  };
  const base = verdict(P.puzzle, 60000);
  // the ways to break it
  const keys = cluesOf(P, kind); for(let i = keys.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [keys[i], keys[j]] = [keys[j], keys[i]]; }
  const T = MU_TYPE[kind], tries = [];
  const rm = key => TILE_KINDS.includes(kind) ? { op: 'remove', type: T, key, old: P.puzzle[kind].get(key) } : { op: 'remove', type: T, key, old: P.puzzle.walls.get(key) };
  if(mode === 'multi'){
    const all = S.muClues(P.puzzle).filter(c => c.type !== 'border');
    for(let t = 0; t < 8 && all.length >= 3; t++){
      const n = 2 + (seed0 + t) % 2, pick = [];
      while(pick.length < n){ const c = all[Math.floor(rnd() * all.length)]; if(!pick.includes(c)) pick.push(c); }
      tries.push(pick.map(c => ({ op: 'remove', type: c.type, key: c.key, old: c.value })));
    }
  } else if(mode === 'add'){
    const occupied = new Set(S.muClues(P.puzzle).filter(c => ['rose', 'polyomino', 'area', 'palisade', 'compass'].includes(c.type)).map(c => c.key));
    const free = []; for(let r = 0; r < P.puzzle.h; r++) for(let c = 0; c < P.puzzle.w; c++) if(P.puzzle.active[r][c] && !occupied.has(c + ',' + r)) free.push(c + ',' + r);
    const roseTypes = [...new Set(P.puzzle.roses.values())], sizes = storedPieces ? [...new Set(storedPieces.map(p => p.cells.length))] : [1, 2, 3, 4];
    for(let t = 0; t < 20 && free.length; t++){
      const key = free[Math.floor(rnd() * free.length)];
      if(kind === 'roses') tries.push([{ op: 'add', type: 'rose', key, value: roseTypes[Math.floor(rnd() * roseTypes.length)] }]);
      else tries.push([{ op: 'add', type: 'area', key, value: sizes[Math.floor(rnd() * sizes.length)] }]);
    }
  } else if(mode === 'remove'){
    for(const key of keys){
      if(kind === 'compasses' && rnd() < 0.5){ const c = P.puzzle.compasses.get(key), ds = ['n', 'e', 's', 'w'].filter(d => c[d] != null);
        if(ds.length > 1){ const d = ds[Math.floor(rnd() * ds.length)]; const v = Object.assign({}, c); v[d] = null; tries.push([{ op: 'modify', type: 'compass', key, dir: d, old: c[d], value: null, what: 'compass direction removed' }]); continue; } }
      tries.push([rm(key)]);
    }
    for(let i = 0; i + 1 < keys.length && i < 6; i += 2) tries.push([rm(keys[i]), rm(keys[i + 1])]);          // two clues, when one is not enough
  } else {
    const roseTypes = [...new Set(P.puzzle.roses.values())], shapes = [...new Map([...P.puzzle.polyominoes.values()].map(s => [s.canonicalKey || JSON.stringify(s.cells), s])).values()];
    for(const key of keys){
      const vs = [];
      if(kind === 'areaNumbers'){ const n = P.puzzle.areaNumbers.get(key); vs.push(n + 1); if(n > 1) vs.push(n - 1); }
      if(kind === 'watchtowers'){ const n = P.puzzle.watchtowers.get(key); for(const m of [n - 1, n + 1]) if(m >= 1 && m <= 4) vs.push(m); }
      if(kind === 'palisades'){ const n = P.puzzle.palisades.get(key); for(const m of ['0', '1', '2c', '2s', '3', '4']) if(m !== n) vs.push(m); }
      if(kind === 'roses'){ const n = P.puzzle.roses.get(key); for(const m of roseTypes) if(m !== n) vs.push(m); }
      if(kind === 'polyominoes'){ const n = P.puzzle.polyominoes.get(key), nk = n.canonicalKey || JSON.stringify(n.cells); for(const s of shapes) if((s.canonicalKey || JSON.stringify(s.cells)) !== nk) vs.push(s); }
      if(kind === 'ltgt'){ vs.push(P.puzzle.walls.get(key) === 'lt' ? 'gt' : 'lt'); }
      if(kind === 'diff'){ const n = parseInt(P.puzzle.walls.get(key).slice(4), 10); vs.push('diff' + (n + 1)); if(n > 0) vs.push('diff' + (n - 1)); }
      if(kind === 'compasses'){ const c = P.puzzle.compasses.get(key);
        for(const d of ['n', 'e', 's', 'w']) if(c[d] != null) for(const m of [c[d] - 1, c[d] + 1]) if(m >= 0) tries.push([{ op: 'modify', type: 'compass', key, dir: d, old: c[d], value: m }]);
        continue; }
      for(const v of vs) tries.push([{ op: 'modify', type: T, key, old: TILE_KINDS.includes(kind) ? P.puzzle[kind].get(key) : P.puzzle.walls.get(key), value: v }]);
    }
    for(let i = tries.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [tries[i], tries[j]] = [tries[j], tries[i]]; }
  }
  let broken = null, attempts = [];
  for(const t of tries.slice(0, mode === 'add' ? 20 : 8)){
    let pz = P.puzzle; for(const ch of t) pz = S.muApply(pz, ch);
    const r = verdict(pz, 30000); attempts.push(r.v);
    if(r.v === 'SEVERAL'){ broken = { pz, changes: t, ms: r.ms }; break; }
  }
  if(!broken){ parentPort.postMessage({ skipped: true, base, attempts }); return; }
  const present = new Set(S.muClues(broken.pz).map(c => c.type)); for(const ch of broken.changes) present.add(ch.type);
  const T2 = mode === 'multi' || mode === 'add' ? [...new Set(broken.changes.map(c => c.type))] : [T];
  const runs = {};
  for(const [name, types] of [['kind', T2], ['all', [...present]]].filter(x => runNames.includes(x[0]))){
    const job = { w: broken.pz.w, h: broken.pz.h, puzzle: broken.pz, bank: P.bank, rules: P.rules, hints: null, ban: P.ban, opts: Object.assign({}, PAGE_OPTS, { stopAtTwo: true }) };
    const t0 = Date.now(); let done = null;
    for(const ev of S.makeUnique(job, { types, maxCost: 5 }, { shouldStop: () => Date.now() - t0 > limitMs })) if(ev && ev.type === 'mu-done') done = ev;
    const res = f => f && { cost: f.cost, adds: f.adds, removes: f.removes, modifies: f.modifies, types: [...new Set(f.changes.map(c => c.type))], ms: Math.round(f.ms),
      restores: clueSet(f.puzzle) === original, sameSolution: storedSig ? sigOfPieces(f.solution) === storedSig : null, agree: agree(f.solution), text: f.text };
    runs[name] = { types, ms: Date.now() - t0, why: done.why, evals: done.evals, found: done.found, costs: done.list.map(x => x.cost),
      least: res(done.least), fastest: res(done.fastest), slowest: res(done.slowest) };
  }
  parentPort.postMessage({ base, broken: { changes: broken.changes.map(c => S.muDescribe(c)), n: broken.changes.length, ms: broken.ms, attempts }, runs });
  return;
}

// ------------------------------------------------------------------ main
const args = process.argv.slice(2), opt = {};
for(let i = 0; i < args.length; i++) if(args[i].startsWith('--')){ const k = args[i].slice(2); opt[k] = (args[i + 1] !== undefined && !args[i + 1].startsWith('--')) ? args[++i] : true; }
if(opt.report){ report(fs.readFileSync(opt.report, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l))); process.exit(0); }
const jobs = +opt.jobs || 3, limitMs = 1000 * (+opt['limit-s'] || 600), maxMs = +opt['max-ms'] || 5000;
let seed = +opt.seed || 1; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const dir = path.join(root, 'game_puzzles_converted'), index = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8'));
const times = new Map(); try { for(const l of fs.readFileSync(path.join(root, 'results/corpus_v148.jsonl'), 'utf8').split('\n')){ if(!l) continue; const r = JSON.parse(l); if(r.id) times.set(r.id, r.verdict === 'UNIQUE' ? r.totalMs : Infinity); } } catch(e){}
const recs = index.puzzles.filter(r => r.kind === 'game' && r.inCampaign && (times.get(r.id) ?? Infinity) <= maxMs);
const cases = [];
for(const [mode, per, kinds] of [['remove', opt.remove !== undefined ? +opt.remove : 7, KINDS], ['modify', opt.modify !== undefined ? +opt.modify : 6, MODIFY_KINDS]]) for(const kind of kinds){
  const withKind = recs.filter(r => cluesOf(load(path.join(dir, r.file)).P, kind).length > 0);
  for(let i = withKind.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [withKind[i], withKind[j]] = [withKind[j], withKind[i]]; }
  for(const r of withKind.slice(0, per)) cases.push({ id: r.id, file: path.join(dir, r.file), kind, mode, seed0: Math.floor(rnd() * 1e9) });
}
for(const [mode, per] of [['multi', +opt.multi || 0]]){
  const pool = recs.slice(); for(let i = pool.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  for(const r of pool.slice(0, per)) cases.push({ id: r.id, file: path.join(dir, r.file), kind: 'mixed', mode, seed0: Math.floor(rnd() * 1e9) });
}
for(const kind of ['roses', 'solitude']){
  const per = +opt.add || 0; if(!per) continue;
  const pool = recs.filter(r => { const L0 = load(path.join(dir, r.file)).P; return kind === 'roses' ? L0.puzzle.roses.size > 0 : SOL_RULE(L0.rules); });
  for(let i = pool.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  for(const r of pool.slice(0, per)) cases.push({ id: r.id, file: path.join(dir, r.file), kind, mode: 'add', seed0: Math.floor(rnd() * 1e9) });
}
const runNames = String(opt.runs || 'kind,all').split(',');
const outFile = opt.out || 'mu_bench.jsonl';
const have = new Set(); if(opt.resume && fs.existsSync(outFile)) for(const l of fs.readFileSync(outFile, 'utf8').split('\n')) if(l){ const r = JSON.parse(l); have.add(r.mode + ' ' + r.kind + ' ' + r.id); }
const todo = cases.filter(c => !have.has(c.mode + ' ' + c.kind + ' ' + c.id));
console.log(`${cases.length} cases (${todo.length} to run) on ${recs.length} puzzles solved in <= ${maxMs} ms, ${jobs} jobs, ${limitMs / 1000} s per make-unique run`);
const out = fs.openSync(outFile, opt.resume ? 'a' : 'w');
let next = 0, running = 0, finished = 0;
function launch(){
  while(running < jobs && next < todo.length){
    const c = todo[next++]; running++;
    const w = new Worker(__filename, { workerData: { file: c.file, kind: c.kind, mode: c.mode, seed0: c.seed0, limitMs, runNames }, resourceLimits: { maxOldGenerationSizeMb: 3072 } });
    let done = false;
    const kill = setTimeout(() => { if(!done){ done = true; w.terminate(); finish(c, { error: 'killed' }); } }, 2 * limitMs + 300000);
    w.on('message', m => { if(done) return; done = true; clearTimeout(kill); w.terminate(); finish(c, m); });
    w.on('error', e => { if(done) return; done = true; clearTimeout(kill); finish(c, { error: e.message }); });
  }
}
function finish(c, m){
  running--; finished++;
  const r = Object.assign({ id: c.id, kind: c.kind, mode: c.mode }, m);
  fs.writeSync(out, JSON.stringify(r) + '\n');
  const one = (n, x) => `${n}: ${(x.ms / 1000).toFixed(0)}s ${x.why} found ${x.found} least ${x.least ? x.least.cost + (x.least.restores ? ' (original)' : '') + ' agree ' + Math.round(100 * x.least.agree) + '%' : '-'}`;
  console.log(`${String(finished).padStart(3)} ${c.mode.padEnd(6)} ${c.kind.padEnd(11)} ${c.id.padEnd(11)} ` + (r.error ? 'ERROR ' + r.error : r.skipped ? 'skipped (stays ' + r.attempts.join(',') + ')' :
    `broken by ${r.broken.n} | ` + Object.entries(r.runs).map(([n, x]) => one(n, x)).join(' | ')));
  if(next < todo.length) launch(); else if(!running){ fs.closeSync(out); report(fs.readFileSync(outFile, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l))); }
}
launch();

// ------------------------------------------------------------------ report (no clue positions)
function report(R){
  const ok = R.filter(r => r.runs), pct = (n, d) => d ? Math.round(100 * n / d) + '%' : '-';
  const st = (xs, u = ' s', k = 1000) => { if(!xs.length) return '-'; const s = xs.slice().sort((a, b) => a - b), q = p => s[Math.min(s.length - 1, Math.floor(p * s.length))], f = x => (x / k).toFixed(0);
    return `mean ${f(xs.reduce((a, b) => a + b, 0) / xs.length)}${u}, median ${f(q(0.5))}${u}, 90% ${f(q(0.9))}${u}, max ${f(s[s.length - 1])}${u}`; };
  const pc = xs => { if(!xs.length) return '-'; const s = xs.slice().sort((a, b) => a - b); return `mean ${Math.round(100 * xs.reduce((a, b) => a + b, 0) / xs.length)}%, median ${Math.round(100 * s[s.length >> 1])}%, lowest ${Math.round(100 * s[0])}%`; };
  console.log(`\n# Make unique on base-game puzzles\n\n${R.length} cases: ${ok.length} broken into several solutions, ${R.filter(r => r.skipped).length} stayed unique or became impossible (skipped), ${R.filter(r => r.error).length} errors.`);
  const names = [...new Set(ok.flatMap(r => Object.keys(r.runs)))];
  const modes = [...new Set(ok.map(r => r.mode === 'multi' ? 'multi' : r.mode))];
  for(const name of names) for(const mode of ['every case'].concat(modes)){
    const C = ok.filter(r => r.runs[name] && (mode === 'every case' || r.mode === mode)); if(!C.length) continue;
    const X = C.map(r => r.runs[name]), W = C.filter(r => r.runs[name].least), L = r => r.runs[name].least;
    console.log(`\n## Run "${name}", ${mode} (${C.length})\n`);
    console.log(`- Time: ${st(X.map(x => x.ms))}; ended ${JSON.stringify(X.reduce((m, x) => (m[x.why] = (m[x.why] || 0) + 1, m), {}))}; versions solved ${st(X.map(x => x.evals), '', 1)}`);
    console.log(`- A unique version found: ${W.length} (${pct(W.length, C.length)}); unique versions per run ${st(X.map(x => x.found), '', 1)}`);
    console.log(`- Fewest changes vs the changes that broke it: fewer ${W.filter(r => L(r).cost < r.broken.n).length}, as many ${W.filter(r => L(r).cost === r.broken.n).length}, more ${W.filter(r => L(r).cost > r.broken.n).length}`);
    console.log(`- The original puzzle again: as fewest changes ${W.filter(r => L(r).restores).length}, among the three ${W.filter(r => ['least', 'fastest', 'slowest'].some(k => r.runs[name][k] && r.runs[name][k].restores)).length}; the original solution (fewest changes) ${W.filter(r => L(r).sameSolution).length}`);
    console.log(`- Edges as in the original solution: fewest changes ${pc(W.map(r => L(r).agree).filter(x => x != null))}; fastest ${pc(W.map(r => r.runs[name].fastest.agree).filter(x => x != null))}; slowest ${pc(W.map(r => r.runs[name].slowest.agree).filter(x => x != null))}`);
    const ty = {}; for(const r of W) for(const t of L(r).types) ty[t] = (ty[t] || 0) + 1;
    const ops = { adds: 0, removes: 0, modifies: 0 }; for(const r of W) for(const k in ops) ops[k] += L(r)[k];
    console.log(`- Fewest-changes versions: ${JSON.stringify(ops)}; clue types ${JSON.stringify(ty)}`);
    console.log(`- Solve time of the results: fastest ${st(W.map(r => r.runs[name].fastest.ms), ' s', 1000)}; slowest ${st(W.map(r => r.runs[name].slowest.ms), ' s', 1000)}`);
  }
  const both = ok.filter(r => r.runs.kind && r.runs.all && r.runs.kind.least && r.runs.all.least);
  if(both.length){
    console.log(`\n## "kind" against "all" (${both.length} cases where both found one)\n`);
    console.log(`- Fewest changes: "all" fewer ${both.filter(r => r.runs.all.least.cost < r.runs.kind.least.cost).length}, same ${both.filter(r => r.runs.all.least.cost === r.runs.kind.least.cost).length}, more ${both.filter(r => r.runs.all.least.cost > r.runs.kind.least.cost).length}; same version ${both.filter(r => r.runs.all.least.text.join(';') === r.runs.kind.least.text.join(';')).length}`);
  }
  console.log('\n## Per kind\n\n| mode | kind | cases | ' + names.map(n => `${n}: found / fewer-or-as-many / original back / edges kept (mean) / time mean, max`).join(' | ') + ' |\n|---|---|---|' + names.map(() => '---|').join(''));
  for(const k of [...new Set(ok.map(r => r.mode + ' ' + r.kind))]){
    const G = ok.filter(r => r.mode + ' ' + r.kind === k);
    const cell = n => { const H = G.filter(r => r.runs[n]); if(!H.length) return '-'; const W = H.filter(r => r.runs[n].least), xs = H.map(r => r.runs[n].ms), ag = W.map(r => r.runs[n].least.agree).filter(x => x != null);
      return `${W.length} / ${W.filter(r => r.runs[n].least.cost <= r.broken.n).length} / ${W.filter(r => r.runs[n].least.restores).length} / ${ag.length ? Math.round(100 * ag.reduce((a, b) => a + b, 0) / ag.length) + '%' : '-'} / ${(xs.reduce((a, b) => a + b, 0) / xs.length / 1000).toFixed(0)} s, ${(Math.max(...xs) / 1000).toFixed(0)} s`; };
    console.log(`| ${k.replace(' ', ' | ')} | ${G.length} | ${names.map(cell).join(' | ')} |`);
  }
}
