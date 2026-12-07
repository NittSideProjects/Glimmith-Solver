#!/usr/bin/env node
// Make unique on the base-game puzzles (needs dev/game_puzzles_converted, which is not in the repository).
// A case: take a unique base-game puzzle, break it (remove a clue, a compass direction or two clues; or change a clue's value) until it
// has several solutions (checked by the page's solver), then run makeUnique on it twice, with the page's defaults (Add, Remove, Modify,
// at most 5 changes):
//   "kind": only the clue type that was broken may change;      "all": every clue type of the puzzle (as "Use puzzle clues", plus that type).
// Recorded per run: total time, versions solved, unique versions found, how it ended, and for the three results (fewest changes, fastest,
// slowest) the cost, adds / removes / modifies, the clue types changed, the solve time, whether it is the original puzzle again (same clues)
// and whether its solution is the original one.
//   node tools/mu_bench.js [--remove 7] [--modify 6] [--seed 1] [--jobs 3] [--max-ms 5000] [--limit-s 600] [--out file.jsonl] [--resume]
//   node tools/mu_bench.js --report file.jsonl          the tables only
// The .jsonl holds clue positions of game puzzles: keep it out of the repository (the report has none).
'use strict';
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const KINDS = ['roses', 'polyominoes', 'areaNumbers', 'palisades', 'compasses', 'watchtowers', 'wall', 'delta', 'gemini', 'ltgt', 'diff'];
const MODIFY_KINDS = ['roses', 'polyominoes', 'areaNumbers', 'palisades', 'compasses', 'watchtowers', 'ltgt', 'diff'];
const MU_TYPE = { roses: 'rose', polyominoes: 'polyomino', areaNumbers: 'area', palisades: 'palisade', compasses: 'compass', watchtowers: 'watchtower', wall: 'wall', delta: 'delta', gemini: 'gemini', ltgt: 'ineq', diff: 'diff' };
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
  const { file, kind, mode, seed0, limitMs } = workerData;
  const L = require(path.join(root, 'fuzzlib.js')), S = L.S;
  let seed = seed0; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const { P, sol } = load(file);
  const storedSig = sol ? sigOfPieces(piecesFromWalls(P, sol)) : null;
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
  if(mode === 'remove'){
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
  for(const t of tries.slice(0, 8)){
    let pz = P.puzzle; for(const ch of t) pz = S.muApply(pz, ch);
    const r = verdict(pz, 30000); attempts.push(r.v);
    if(r.v === 'SEVERAL'){ broken = { pz, changes: t, ms: r.ms }; break; }
  }
  if(!broken){ parentPort.postMessage({ skipped: true, base, attempts }); return; }
  const present = new Set(S.muClues(broken.pz).map(c => c.type)); present.add(T);
  const runs = {};
  for(const [name, types] of [['kind', [T]], ['all', [...present]]]){
    const job = { w: broken.pz.w, h: broken.pz.h, puzzle: broken.pz, bank: P.bank, rules: P.rules, hints: null, ban: P.ban, opts: Object.assign({}, PAGE_OPTS, { stopAtTwo: true }) };
    const t0 = Date.now(); let done = null;
    for(const ev of S.makeUnique(job, { types, maxCost: 5 }, { shouldStop: () => Date.now() - t0 > limitMs })) if(ev && ev.type === 'mu-done') done = ev;
    const res = f => f && { cost: f.cost, adds: f.adds, removes: f.removes, modifies: f.modifies, types: [...new Set(f.changes.map(c => c.type))], ms: Math.round(f.ms),
      restores: clueSet(f.puzzle) === original, sameSolution: storedSig ? sigOfPieces(f.solution) === storedSig : null, text: f.text };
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
const outFile = opt.out || 'mu_bench.jsonl';
const have = new Set(); if(opt.resume && fs.existsSync(outFile)) for(const l of fs.readFileSync(outFile, 'utf8').split('\n')) if(l){ const r = JSON.parse(l); have.add(r.mode + ' ' + r.kind + ' ' + r.id); }
const todo = cases.filter(c => !have.has(c.mode + ' ' + c.kind + ' ' + c.id));
console.log(`${cases.length} cases (${todo.length} to run) on ${recs.length} puzzles solved in <= ${maxMs} ms, ${jobs} jobs, ${limitMs / 1000} s per make-unique run`);
const out = fs.openSync(outFile, opt.resume ? 'a' : 'w');
let next = 0, running = 0, finished = 0;
function launch(){
  while(running < jobs && next < todo.length){
    const c = todo[next++]; running++;
    const w = new Worker(__filename, { workerData: { file: c.file, kind: c.kind, mode: c.mode, seed0: c.seed0, limitMs }, resourceLimits: { maxOldGenerationSizeMb: 3072 } });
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
  const k = r.runs && r.runs.kind, a = r.runs && r.runs.all;
  console.log(`${String(finished).padStart(3)} ${c.mode.padEnd(6)} ${c.kind.padEnd(11)} ${c.id.padEnd(11)} ` + (r.error ? 'ERROR ' + r.error : r.skipped ? 'skipped (stays ' + r.attempts.join(',') + ')' :
    `broken by ${r.broken.n} | kind: ${(k.ms / 1000).toFixed(0)}s ${k.why} found ${k.found} least ${k.least ? k.least.cost + (k.least.restores ? ' (original)' : '') : '-'} | all: ${(a.ms / 1000).toFixed(0)}s ${a.why} found ${a.found} least ${a.least ? a.least.cost + (a.least.restores ? ' (original)' : '') : '-'}`));
  if(next < todo.length) launch(); else if(!running){ fs.closeSync(out); report(fs.readFileSync(outFile, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l))); }
}
launch();

// ------------------------------------------------------------------ report (no clue positions)
function report(R){
  const ok = R.filter(r => r.runs), pct = (n, d) => d ? Math.round(100 * n / d) + '%' : '-';
  const st = xs => { if(!xs.length) return '-'; const s = xs.slice().sort((a, b) => a - b), q = p => s[Math.min(s.length - 1, Math.floor(p * s.length))];
    return `mean ${(xs.reduce((a, b) => a + b, 0) / xs.length / 1000).toFixed(0)} s, median ${(q(0.5) / 1000).toFixed(0)} s, 90% ${(q(0.9) / 1000).toFixed(0)} s, max ${(s[s.length - 1] / 1000).toFixed(0)} s`; };
  console.log(`\n# Make unique on base-game puzzles\n\n${R.length} cases: ${ok.length} broken into several solutions, ${R.filter(r => r.skipped).length} stayed unique or became impossible (skipped), ${R.filter(r => r.error).length} errors.\n`);
  for(const name of ['kind', 'all']){
    const X = ok.map(r => r.runs[name]);
    console.log(`## Run "${name}" (${name === 'kind' ? 'only the clue type that was broken' : 'every clue type of the puzzle'})\n`);
    console.log(`- Time: ${st(X.map(x => x.ms))}`);
    console.log(`- Ended: ${JSON.stringify(X.reduce((m, x) => (m[x.why] = (m[x.why] || 0) + 1, m), {}))}; versions solved: ${st(X.map(x => x.evals * 1000)).replace(/ s/g, '')}`);
    const W = ok.filter(r => r.runs[name].least);
    console.log(`- A unique version found: ${W.length} of ${ok.length} (${pct(W.length, ok.length)}); unique versions per run: ${st(X.map(x => x.found * 1000)).replace(/ s/g, '')}`);
    console.log(`- Fewest changes = the original puzzle again: ${W.filter(r => r.runs[name].least.restores).length}; one of the three results is the original: ${W.filter(r => ['least', 'fastest', 'slowest'].some(k => r.runs[name][k] && r.runs[name][k].restores)).length}`);
    console.log(`- Fewest changes has the original solution: ${W.filter(r => r.runs[name].least.sameSolution).length} of ${W.length}`);
    console.log(`- Fewest changes vs what was broken: cheaper ${W.filter(r => r.runs[name].least.cost < r.broken.n).length}, same ${W.filter(r => r.runs[name].least.cost === r.broken.n).length}, more ${W.filter(r => r.runs[name].least.cost > r.broken.n).length}`);
    const ty = {}; for(const r of W) for(const t of r.runs[name].least.types) ty[t] = (ty[t] || 0) + 1;
    const ops = { adds: 0, removes: 0, modifies: 0 }; for(const r of W) for(const k in ops) ops[k] += r.runs[name].least[k];
    console.log(`- Changes in the fewest-changes versions: ${JSON.stringify(ops)}; clue types used: ${JSON.stringify(ty)}`);
    if(name === 'all') console.log(`- Uses the type that was broken: ${W.filter(r => r.runs.all.least.types.includes(MU_TYPE[r.kind])).length} of ${W.length}; uses another type only: ${W.filter(r => !r.runs.all.least.types.includes(MU_TYPE[r.kind])).length}`);
    console.log('');
  }
  const both = ok.filter(r => r.runs.kind.least && r.runs.all.least);
  console.log(`## "kind" against "all" (${both.length} cases where both found one)\n`);
  console.log(`- Fewest changes: "all" cheaper ${both.filter(r => r.runs.all.least.cost < r.runs.kind.least.cost).length}, same ${both.filter(r => r.runs.all.least.cost === r.runs.kind.least.cost).length}, dearer ${both.filter(r => r.runs.all.least.cost > r.runs.kind.least.cost).length}`);
  console.log(`- Same fewest-changes version: ${both.filter(r => r.runs.all.least.text.join(';') === r.runs.kind.least.text.join(';')).length}; a different solution: ${both.filter(r => r.runs.all.least.sameSolution !== r.runs.kind.least.sameSolution).length}`);
  console.log(`- Time: "all" / "kind": ${st(both.map(r => 1000 * r.runs.all.ms / Math.max(1, r.runs.kind.ms))).replace(/ s/g, 'x')}`);
  console.log(`- Only "kind" found one: ${ok.filter(r => r.runs.kind.least && !r.runs.all.least).length}; only "all": ${ok.filter(r => !r.runs.kind.least && r.runs.all.least).length}\n`);
  console.log('## Per clue kind\n\n| mode | kind | cases | found (kind / all) | original back (kind / all) | time kind: mean / max | time all: mean / max |\n|---|---|---|---|---|---|---|');
  const keys = [...new Set(ok.map(r => r.mode + ' ' + r.kind))];
  for(const k of keys){ const G = ok.filter(r => r.mode + ' ' + r.kind === k), f = n => G.filter(r => r.runs[n].least).length, o = n => G.filter(r => r.runs[n].least && r.runs[n].least.restores).length;
    const t = n => { const xs = G.map(r => r.runs[n].ms); return `${(xs.reduce((a, b) => a + b, 0) / xs.length / 1000).toFixed(0)} s / ${(Math.max(...xs) / 1000).toFixed(0)} s`; };
    console.log(`| ${k.replace(' ', ' | ')} | ${G.length} | ${f('kind')} / ${f('all')} | ${o('kind')} / ${o('all')} | ${t('kind')} | ${t('all')} |`); }
}
