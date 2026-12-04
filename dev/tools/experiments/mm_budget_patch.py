#!/usr/bin/env python3
"""EXPERIMENT, not in the page: the Mismatch shape budget (tag mm-budget). With Mismatch every shape of k tiles is at most one piece,
so the k-tiles (area numbers k, 2..7) must be covered by placements of different shapes: best(s) = most k-tiles a placement of shape s
still covers, slack = sum best(s) - open k-tiles. Placements wasting more than the slack are out, then every placement must belong to an
exact cover of the open k-tiles (each shape at most once, no tile twice): the covers are listed once (one sweep), and only when that runs
over, one witness search per unused placement. A placement in no cover is out; tiles / edges every remaining placement of a k-tile agrees
on are decided; none left = impossible. Runs in every full propagation (probes included, not the edge search), when the slack at the start
is <= 3 (MB_INIT) and now <= 2 (MB_SLACK), 3 s per call (MB_MS), 8 s per puzzle (MB_TOTAL). Debug counters in globalThis.__mbStats.
Usage: python3 mm_budget_patch.py dev/reference/solver-core.v155.js <out.js>   (then GLIMMITH_CORE=<out.js>); fuzzer: fuzz/fuzz_mmbudget.js"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""  function mismatchStep(need, capOf, dmap){""","""  // ---- EXP mm-budget (shape budget): Mismatch + area numbers k (2..7). Each shape of k tiles is at most one piece. best(s) = most k-tiles a
  // placement of s still covers; slack = sum best(s) - (open k-tiles). Placements wasting more than the slack are out; then every placement
  // must be part of an exact cover (each open k-tile once, each shape at most once, no tile twice): one with no such cover is out.
  const mbClue = new Map();
  if(ruleMismatch) for(const id of activeIds){ const x = id % w, a = ctx.requiredAreaAt(x, (id - x) / w); if(a != null && a >= 2 && a <= 7){ if(!mbClue.has(a)) mbClue.set(a, []); mbClue.get(a).push(id); } }
  const mbPrepd = new Map(), mbInit = new Map();
  let mbSig = '', mbMs = 0;
  globalThis.__mbStats = globalThis.__mbStats || { runs: 0, ms: 0, slack: [], cov: [] };
  function mbPrep(k){                                          // every placement of every k-shape over a k-tile, listed once per puzzle
    let pr = mbPrepd.get(k); if(pr) return pr;
    const shapes = mBank ? mBank.filter(s => s.size === k) : mFreeList(k), clues = mbClue.get(k);
    const isClue = new Uint8Array(N); for(const id of clues) isClue[id] = 1;
    const rows = [], seen = new Set();
    shapes.forEach((X, si) => { for(const t of clues) for(const P of placementsAt(X, t)){
      const pk = si + '|' + P.slice().sort((a, b) => a - b).join(',');
      if(seen.has(pk)) continue; seen.add(pk);
      if(pieceInfo(P) === null) continue;
      const cl = P.filter(id => isClue[id]);
      rows.push({ P, s: si, key: X.key, cl, c: cl.length });
    } });
    pr = { shapes, clues, isClue, rows }; mbPrepd.set(k, pr); return pr;
  }
  function mmBudgetStep(need, capOf, dmap){
    if(!mbClue.size || opts.mmBudget === false || globalThis.__NO_MB) return [];
    let nd = 0; for(const e of spots) if(e.state !== 0) nd++;
    const sig = nd + '/' + forbidden.length + '/' + unionGen; if(sig === mbSig) return []; mbSig = sig;
    if(mbMs > +(process.env.MB_TOTAL || 8000)) return [];
    const t0 = nowMs(), st = globalThis.__mbStats; st.runs++;
    try {
    for(const k of [...mbClue.keys()]){
      const { shapes, clues, rows } = mbPrep(k), ns = shapes.length;
      // clue tiles already in a finished piece: its shape is used up
      const done = new Uint8Array(ns); let C = 0; const open = [];
      for(const t of clues){
        const r = find(t), mem = members.get(r);
        if(groupComplete(r, mem)){ if(mem.length === k){ const key = canonicalShapeKey(mem.map(id => [id % w, (id - id % w) / w])); const si = shapes.findIndex(X => X.key === key); if(si >= 0) done[si] = 1; } continue; }
        C++; open.push(t);
      }
      if(C === 0) continue;
      const best = new Int32Array(ns), alive = [];
      for(let ri = 0; ri < rows.length; ri++){
        const R0 = rows[ri]; if(done[R0.s]) continue;
        let anyOpen = false; for(const t of R0.cl) if(!groupComplete(find(t), members.get(find(t)))){ anyOpen = true; break; }
        if(!anyOpen) continue;
        if(!placementOk(R0.P, find(R0.P[0]), dmap)) continue;
        let okSz = true; for(const id of R0.P){ const r = find(id); if(need.get(r) > k || capOf.get(r) < k){ okSz = false; break; } }
        if(!okSz) continue;
        alive.push(ri); if(R0.c > best[R0.s]) best[R0.s] = R0.c;
      }
      let sum = 0; for(let si = 0; si < ns; si++) if(!done[si]) sum += best[si];
      const slack = sum - C;
      if(st.slack.length < 50) st.slack.push(k + ':' + slack);
      if(!mbInit.has(k)) mbInit.set(k, slack);
      if(mbInit.get(k) > +(process.env.MB_INIT || 3)){ mbClue.delete(k); continue; }
      if(slack < 0){ why = 'mm-budget'; return null; }
      if(slack > +(process.env.MB_SLACK || 2)) continue;
      const R = alive.filter(ri => best[rows[ri].s] - rows[ri].c <= slack);
      const rowsOf = new Map(); for(const t of open) rowsOf.set(t, []);
      for(const ri of R) for(const t of rows[ri].cl) if(rowsOf.has(t)) rowsOf.get(t).push(ri);
      for(const t of open) if(rowsOf.get(t).length === 0){ why = 'mm-budget'; markAt(why, members.get(find(t))); return null; }
      // witness search: a row is kept once some exact cover uses it; a row whose search ends with no cover is out
      const occ = new Uint8Array(N), sUsed = new Uint8Array(ns), used = new Uint8Array(rows.length), dead = new Uint8Array(rows.length), chosen = [];
      let bestLeft = 0; for(let si = 0; si < ns; si++) if(!done[si]) bestLeft += best[si];
      let nodes = 0, over = false;
      const CAP = +(process.env.MB_NODES || 5000000); let tEnd = nowMs() + +(process.env.MB_MS || 3000);
      const fits = r => { if(sUsed[r.s]) return false; for(const id of r.P) if(occ[id]) return false; return true; };
      const put = (r, on) => { sUsed[r.s] = on; for(const id of r.P) occ[id] = on; bestLeft += on ? -best[r.s] : best[r.s]; };
      const dfs = rem => {
        if(++nodes > CAP || ((nodes & 1023) === 0 && nowMs() > tEnd)){ over = true; return false; }
        if(rem === 0){ for(const ri of chosen) used[ri] = 1; return true; }
        if(rem > bestLeft) return false;
        let bt = -1, bn = Infinity;
        for(const t of order){ if(occ[t]) continue; let n = 0; for(const ri of rowsOf.get(t)) if(!dead[ri] && fits(rows[ri]) && ++n >= bn) break; if(n < bn){ bn = n; bt = t; if(n === 0) return false; } }
        for(const ri of rowsOf.get(bt)){
          if(dead[ri]) continue; const r = rows[ri]; if(!fits(r)) continue;
          put(r, 1); chosen.push(ri); const f = dfs(rem - r.c); chosen.pop(); put(r, 0);
          if(f || over) return f;
        }
        return false;
      };
      // phase 1: list every cover (one sweep proves all unused rows dead); phase 2 only when that runs over: one witness search per unused row
      let nUsedR = 0; const order = open.slice().sort((a, b) => rowsOf.get(a).length - rowsOf.get(b).length);
      const all = rem => {
        if(++nodes > CAP || ((nodes & 1023) === 0 && nowMs() > tEnd)){ over = true; return; }
        if(rem === 0){ for(const ri of chosen) if(!used[ri]){ used[ri] = 1; nUsedR++; } return; }
        if(rem > bestLeft) return;
        let bt = -1;
        { let bn = Infinity; for(const t of order){ if(occ[t]) continue; let n = 0; for(const ri of rowsOf.get(t)) if(fits(rows[ri]) && ++n >= bn) break; if(n < bn){ bn = n; bt = t; if(n === 0) return; } } }
        for(const ri of rowsOf.get(bt)){ const r = rows[ri]; if(!fits(r)) continue; put(r, 1); chosen.push(ri); all(rem - r.c); chosen.pop(); put(r, 0); if(over || nUsedR === R.length) return; }
      };
      all(C);
      let nDead = 0;
      if(!over){ for(const ri of R) if(!used[ri]){ dead[ri] = 1; nDead++; } }
      else { over = false; nodes = 0; tEnd = nowMs() + +(process.env.MB_MS || 3000);
      for(const ri of R){
        if(used[ri] || over) continue;
        const r = rows[ri]; put(r, 1); chosen.push(ri); const f = dfs(C - r.c); chosen.pop(); put(r, 0);
        if(!f && !over){ dead[ri] = 1; nDead++; }
      }
      }
      if(st.cov.length < 40) st.cov.push([k, slack, R.length, nDead, nodes, over ? 'over' : 'done']);
      const out = [];
      for(const t of open){
        const all = alive.filter(ri => rows[ri].cl.includes(t)), V = rowsOf.get(t).filter(ri => !dead[ri]).map(ri => rows[ri].P);
        if(V.length === 0){ why = 'mm-budget'; markAt(why, members.get(find(t))); return null; }
        if(V.length === all.length) continue;
        const merged = placeDecide(V, 'mm-budget', out, find(t), null);
        if(merged) out.again = true;
        if(out.length > 0 || out.again) return out;
      }
    }
    return [];
    } finally { st.ms += nowMs() - t0; mbMs += nowMs() - t0; }
  }
  function mismatchStep(need, capOf, dmap){""")
rep("""          const mm = mismatchStep(need, capOf, dmap);
          if(mm === null){ failWhy = why; return null; }
          if(mm.length > 0 || mm.again) return mm;
""","""          const mm = mismatchStep(need, capOf, dmap);
          if(mm === null){ failWhy = why; return null; }
          if(mm.length > 0 || mm.again) return mm;
          if(!searchLite){ const mb = mmBudgetStep(need, capOf, dmap); if(mb === null){ failWhy = why; return null; } if(mb.length > 0 || mb.again) return mb; }   // EXP
""")
rep("'area-sum', 'piece-sum',","'area-sum', 'piece-sum', 'mm-budget',")
open(sys.argv[2],'w').write(src)
