#!/usr/bin/env python3
"""EXPERIMENT v2, not in the page: the Mismatch shape budget (tag mm-budget), generalised.
Units = open groups whose piece size is known to be exactly k (need == cap == k, from any rule: area numbers, size sets, bank, ...), k 2..7.
A finished piece of k tiles uses its shape up. Shapes = bank shapes of size k, else every free k-omino, already filtered by Boxy /
Non-boxy / bans (mBank / mFreeList). Placements: geometry cached per (shape, tile); everything that depends on the state (walls, links,
tile sizes, shapes ruled out) is checked on every run, never cached. best(s), slack, waste filter and the exact cover as in v1, with units
instead of clue tiles. Write-back to the Mismatch shape domains (tile shapes, tNot): a unit can only be the shapes of its surviving
placements; a shape used in every cover (phase 1 complete) can not be the shape of a group outside all its surviving placements.
Usage: python3 mm_budget_patch2.py dev/reference/solver-core.v155.js <out.js>"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""  function mismatchStep(need, capOf, dmap){""","""  // ---- EXP mm-budget v2 (see dev/tools/experiments/mm_budget_patch2.py)
  const MB_KMAX = +(opts.mbKmax || 7), MB_SLACK = opts.mbSlack != null ? +opts.mbSlack : 2, MB_MS = +(opts.mbMs || 3000), MB_TOTAL = +(opts.mbTotal || 8000), MB_NODES = +(opts.mbNodes || 5e6);
  const mbRowCache = new Map();            // shape key|tile -> [{ P, s, key, id }] (geometry only)
  const mbShapeCache = new Map();
  let mbSig = '', mbMs = 0, mbRowId = 0; const mbRowIds = new Map();
  globalThis.__mbStats = globalThis.__mbStats || { runs: 0, ms: 0, slack: [], cov: [], wb: 0 };
  function mbShapes(k){ let s = mbShapeCache.get(k); if(!s){ s = mBank ? mBank.filter(X => X.size === k) : mFreeList(k); mbShapeCache.set(k, s); } return s; }
  function mbRowsAt(k, si, X, t){
    const ck = X.key + '|' + t; let r = mbRowCache.get(ck); if(r) return r;
    r = []; const seen = new Set();
    for(const P of placementsAt(X, t)){ const pk = P.slice().sort((a, b) => a - b).join(','); if(seen.has(pk)) continue; seen.add(pk);
      const gk = si + '|' + k + '|' + pk; let id = mbRowIds.get(gk); if(id === undefined){ id = mbRowId++; mbRowIds.set(gk, id); } r.push({ P, s: si, key: X.key, id }); }
    mbRowCache.set(ck, r); return r;
  }
  const mbUnitOf = new Int32Array(N).fill(-1);
  function mmBudgetStep(need, capOf, dmap){
    if(!ruleMismatch || opts.mmBudget === false) return [];
    let nd = 0; for(const e of spots) if(e.state !== 0) nd++;
    const sig = nd + '/' + forbidden.length + '/' + unionGen; if(sig === mbSig) return []; mbSig = sig;
    if(mbMs > MB_TOTAL) return [];
    const t0 = nowMs(), st = globalThis.__mbStats; st.runs++;
    try {
    const byK = new Map(), doneK = new Map();
    for(const [rep, mem] of members){
      const lo = need.get(rep), hi = capOf.get(rep);
      if(groupComplete(rep, mem)){ if(mem.length >= 2 && mem.length <= MB_KMAX){ if(!doneK.has(mem.length)) doneK.set(mem.length, new Set()); doneK.get(mem.length).add(canonicalShapeKey(mem.map(id => [id % w, (id - id % w) / w]))); } continue; }
      if(lo === hi && lo >= 2 && lo <= MB_KMAX){ if(!byK.has(lo)) byK.set(lo, []); byK.get(lo).push(rep); }
    }
    let wbAgain = false;
    for(const [k, units] of byK){
      const shapes = mbShapes(k), ns = shapes.length; if(!ns) continue;
      const doneKeys = doneK.get(k) || new Set();
      const done = new Uint8Array(ns); shapes.forEach((X, si) => { if(doneKeys.has(X.key)) done[si] = 1; });
      const C = units.length;
      for(let u = 0; u < C; u++) for(const id of members.get(units[u])) mbUnitOf[id] = u;
      const rowsOf = units.map(() => []), uniq = new Map(), best = new Int32Array(ns);
      try {
      for(let u = 0; u < C; u++){
        const rep = units[u], t = members.get(rep)[0];
        for(let si = 0; si < ns; si++){
          if(done[si]) continue;
          for(const R0 of mbRowsAt(k, si, shapes[si], t)){
            let R = uniq.get(R0.id);
            if(R === undefined){
              R = null;
              let okSz = true; for(const id of R0.P){ const r = find(id); if(need.get(r) > k || capOf.get(r) < k){ okSz = false; break; } }
              if(okSz && placementOk(R0.P, rep, dmap)){
                const us = []; for(const id of R0.P){ const x = mbUnitOf[id]; if(x >= 0 && !us.includes(x)) us.push(x); }
                R = { P: R0.P, s: si, key: R0.key, us, c: us.length };
                if(R.c > best[si]) best[si] = R.c;
              }
              uniq.set(R0.id, R);
            }
            if(R) rowsOf[u].push(R);
          }
        }
      }
      } finally { for(const rep of units) for(const id of members.get(rep)) mbUnitOf[id] = -1; }
      for(let u = 0; u < C; u++) if(rowsOf[u].length === 0){ why = 'mm-budget'; markAt(why, members.get(units[u])); return null; }
      let sum = 0; for(let si = 0; si < ns; si++) if(!done[si]) sum += best[si];
      const slack = sum - C;
      if(st.slack.length < 60) st.slack.push(k + ':' + C + ':' + slack);
      if(slack < 0){ why = 'mm-budget'; return null; }
      if(slack > MB_SLACK) continue;
      // waste filter, then rows per unit (a row is listed under every unit it covers)
      const rows = []; for(const R of uniq.values()) if(R && best[R.s] - R.c <= slack){ R.i = rows.length; rows.push(R); }
      const rOf = units.map(() => []); for(const R of rows) for(const u of R.us) rOf[u].push(R.i);
      for(let u = 0; u < C; u++) if(rOf[u].length === 0){ why = 'mm-budget'; markAt(why, members.get(units[u])); return null; }
      const occ = new Uint8Array(N), sUsed = new Uint8Array(ns), uCov = new Uint8Array(C), used = new Uint8Array(rows.length), dead = new Uint8Array(rows.length), chosen = [];
      let bestLeft = 0; for(let si = 0; si < ns; si++) if(!done[si]) bestLeft += best[si];
      let nodes = 0, over = false, tEnd = nowMs() + MB_MS, nUsedR = 0;
      const fits = r => { if(sUsed[r.s]) return false; for(const u of r.us) if(uCov[u]) return false; for(const id of r.P) if(occ[id]) return false; return true; };
      const put = (r, on) => { sUsed[r.s] = on; for(const u of r.us) uCov[u] = on; for(const id of r.P) occ[id] = on; bestLeft += on ? -best[r.s] : best[r.s]; };
      const order = [...Array(C).keys()].sort((a, b) => rOf[a].length - rOf[b].length);
      const pick = useDead => { let bt = -1, bn = Infinity; for(const u of order){ if(uCov[u]) continue; let n = 0; for(const ri of rOf[u]) if(!(useDead && dead[ri]) && fits(rows[ri]) && ++n >= bn) break; if(n < bn){ bn = n; bt = u; if(n === 0) return -2; } } return bt; };
      let inAll = null;                    // shapes used by every cover found (phase 1 only)
      const all = rem => {
        if(++nodes > MB_NODES || ((nodes & 1023) === 0 && nowMs() > tEnd)){ over = true; return; }
        if(rem === 0){ for(const ri of chosen) if(!used[ri]){ used[ri] = 1; nUsedR++; }
          const ss = new Set(chosen.map(ri => rows[ri].s)); if(inAll === null) inAll = ss; else for(const s of inAll) if(!ss.has(s)) inAll.delete(s); return; }
        if(rem > bestLeft) return;
        const bt = pick(false); if(bt < 0) return;
        for(const ri of rOf[bt]){ const r = rows[ri]; if(!fits(r)) continue; put(r, 1); chosen.push(ri); all(rem - r.c); chosen.pop(); put(r, 0); if(over || (nUsedR === rows.length && inAll && inAll.size === 0)) return; }
      };
      const dfs = rem => {
        if(++nodes > MB_NODES || ((nodes & 1023) === 0 && nowMs() > tEnd)){ over = true; return false; }
        if(rem === 0){ for(const ri of chosen) used[ri] = 1; return true; }
        if(rem > bestLeft) return false;
        const bt = pick(true); if(bt < 0) return false;
        for(const ri of rOf[bt]){ if(dead[ri]) continue; const r = rows[ri]; if(!fits(r)) continue; put(r, 1); chosen.push(ri); const f = dfs(rem - r.c); chosen.pop(); put(r, 0); if(f || over) return f; }
        return false;
      };
      all(C);
      let nDead = 0; const phase1 = !over;
      if(phase1){ if(inAll === null){ why = 'mm-budget'; return null; } for(let ri = 0; ri < rows.length; ri++) if(!used[ri]){ dead[ri] = 1; nDead++; } }
      else { over = false; nodes = 0; tEnd = nowMs() + MB_MS;
        for(let ri = 0; ri < rows.length; ri++){
          if(used[ri] || over) continue;
          const r = rows[ri]; put(r, 1); chosen.push(ri); const f = dfs(C - r.c); chosen.pop(); put(r, 0);
          if(!f && !over){ dead[ri] = 1; nDead++; }
        }
      }
      if(st.cov.length < 60) st.cov.push([k, C, slack, rows.length, nDead, nodes, phase1 ? 'done' : 'over', inAll ? inAll.size : -1]);
      // write-back to the Mismatch shape domains
      if(tsOn){
        const was = tsDirty; tsDirty = false;
        for(let u = 0; u < C; u++){
          const ks = new Set(); for(const ri of rOf[u]) if(!dead[ri]) ks.add(rows[ri].key);
          for(const X of shapes) if(!ks.has(X.key)) excludeShape(units[u], X.key);
        }
        if(phase1 && inAll && inAll.size){
          for(const si of inAll){
            const inside = new Uint8Array(N); for(const r of rows) if(r.s === si && !dead[r.i]) for(const id of r.P) inside[id] = 1;
            for(const [rep, mem] of members){ if(groupComplete(rep, mem) || mem.some(id => inside[id])) continue; excludeShape(rep, shapes[si].key); }
          }
        }
        if(tsDirty){ wbAgain = true; st.wb++; }
        tsDirty = tsDirty || was;
      }
      const out = [];
      for(let u = 0; u < C; u++){
        const V = rOf[u].filter(ri => !dead[ri]).map(ri => rows[ri].P);
        if(V.length === 0){ why = 'mm-budget'; markAt(why, members.get(units[u])); return null; }
        if(V.length === rowsOf[u].length) continue;
        const merged = placeDecide(V, 'mm-budget', out, find(units[u]), null);
        if(merged) out.again = true;
        if(out.length > 0 || out.again) return out;
      }
    }
    if(wbAgain){ const o = []; o.again = true; return o; }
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
