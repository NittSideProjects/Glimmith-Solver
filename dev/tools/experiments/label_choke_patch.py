#!/usr/bin/env python3
"""EXPERIMENT, not in the page: shared choke lines (the author's far-link idea, part 2). In the label step, for every anchor l whose
must-l tiles are still in several parts: the smallest set C of tiles every l route between two parts must use (vertex min cut over the
tiles that can be l, at most opts.chokeMax = 4 tiles). S = every anchor k that C also cuts (its must tiles fall apart without C).
Each k in S uses at least one tile of C (pieces do not share tiles): more anchors than usable tiles = impossible; as many = every
usable tile of C is one of S (the other labels go). Apply after label_cross_patch.py. opts.labelChoke false = off;
opts.chokeProbe false = not inside the label probes. Usage: python3 label_choke_patch.py <core.js> <out.js>"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""  function lxStep(has, count, drop){""","""  // EXP choke: must-l parts, min vertex cut, shared by other anchors
  const chMark = new Int32Array(N); let chTick = 0, chInProbe = false;
  function chParts(l, has, count, without){            // the must-l tiles split into parts by routes over can-l tiles (minus `without`)
    const tick = ++chTick, comp = new Map(); let nc = 0;
    for(const s of activeIds){
      if(!(has(s, l) && count(s) === 1) || chMark[s] === tick) continue;
      const q = [s]; chMark[s] = tick;
      for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]){ if(e.state === 1 || chMark[o] === tick || !has(o, l) || (without && without.has(o))) continue; chMark[o] = tick; q.push(o); }
      for(const t of q) if(has(t, l) && count(t) === 1) comp.set(t, nc);
      nc++;
    }
    return nc;
  }
  function chCut(l, has, count, max){                   // a min vertex cut between the first must-l part (by must tiles only) and the other must-l tiles
    const must = t => has(t, l) && count(t) === 1;
    let s0 = -1; for(const t of activeIds) if(must(t)){ s0 = t; break; } if(s0 < 0) return null;
    const src = new Uint8Array(N), q0 = [s0]; src[s0] = 1;
    for(let i = 0; i < q0.length; i++) for(const { e, o } of adjE[q0[i]]) if(e.state !== 1 && !src[o] && must(o)){ src[o] = 1; q0.push(o); }
    let anySink = false; for(const t of activeIds) if(must(t) && !src[t]){ anySink = true; break; } if(!anySink) return null;
    // split nodes: in = 2t, out = 2t+1; tile capacity 1 (must tiles: unbounded); arcs out(t) -> in(o) unbounded
    const fIn = new Uint8Array(N), via = new Map();      // fIn[t] = flow through tile t; via: 'a,b' -> flow on arc t->o (net)
    const flowOn = (a, b) => via.get(a * N + b) || 0;
    let flow = 0;
    for(;;){
      if(flow > max) return null;
      // BFS in the residual graph over (tile, side) states; side 0 = in, 1 = out
      const prev = new Map(), start = [], qq = [];
      for(const t of activeIds) if(src[t]){ const k = 2 * t + 1; prev.set(k, -1); qq.push(k); }
      let hit = -1;
      for(let i = 0; i < qq.length && hit < 0; i++){
        const k = qq[i], t = k >> 1, side = k & 1;
        const push = (nk) => { if(!prev.has(nk)){ prev.set(nk, k); qq.push(nk); } };
        if(side === 0){
          if(must(t) && !src[t]){ hit = k; break; }
          if(must(t) || !fIn[t]) push(2 * t + 1);            // in -> out
          // residual of arcs into t: o -> t with flow: go back to out(o)
          for(const { e, o } of adjE[t]) if(e.state !== 1 && has(o, l) && flowOn(o, t) > 0) push(2 * o + 1);
        } else {
          for(const { e, o } of adjE[t]) if(e.state !== 1 && has(o, l) && !src[o] && flowOn(t, o) >= 0) push(2 * o);
          if(!must(t) && fIn[t]) push(2 * t);                // out -> in backwards over used tile capacity
        }
      }
      if(hit < 0) break;
      for(let k = hit; prev.get(k) !== -1; ){
        const p = prev.get(k), t = k >> 1, pt = p >> 1;
        if(t === pt){ if((p & 1) === 0) fIn[t] = 1; else fIn[t] = 0; }
        else if((p & 1) === 1){ via.set(pt * N + t, flowOn(pt, t) + 1); via.set(t * N + pt, flowOn(t, pt) - 1); }
        else { via.set(t * N + pt, flowOn(t, pt) - 1); via.set(pt * N + t, flowOn(pt, t) + 1); }
        k = p;
      }
      flow++;
    }
    if(flow === 0) return null;
    // the cut: tiles whose in-side is reached and out-side not (last BFS)
    const reach = new Set(), qq = [];
    for(const t of activeIds) if(src[t]){ reach.add(2 * t + 1); qq.push(2 * t + 1); }
    for(let i = 0; i < qq.length; i++){
      const k = qq[i], t = k >> 1, side = k & 1;
      const push = nk => { if(!reach.has(nk)){ reach.add(nk); qq.push(nk); } };
      if(side === 0){ if(must(t) || !fIn[t]) push(2 * t + 1); for(const { e, o } of adjE[t]) if(e.state !== 1 && has(o, l) && flowOn(o, t) > 0) push(2 * o + 1); }
      else { for(const { e, o } of adjE[t]) if(e.state !== 1 && has(o, l) && !src[o] && flowOn(t, o) >= 0) push(2 * o); if(!must(t) && fIn[t]) push(2 * t); }
    }
    const C = []; for(const t of activeIds) if(reach.has(2 * t) && !reach.has(2 * t + 1)) C.push(t);
    return C.length === flow ? C : null;
  }
  function chStep(has, count, drop){
    if(opts.labelChoke === false || (chInProbe && opts.chokeProbe === false)) return true;
    const max = opts.chokeMax || 4;
    for(let l = 0; l < LB; l++){
      const C = chCut(l, has, count, max); if(!C) continue;
      const Cs = new Set(C), S = [];
      for(let k = 0; k < LB; k++) if(k === l || chParts(k, has, count, Cs) > chParts(k, has, count, null)) S.push(k);
      const U = C.filter(t => S.some(k => has(t, k)));
      if(globalThis.__ch) globalThis.__ch.cuts++;
      if(S.length > U.length) return false;
      if(S.length === U.length) for(const t of U) for(let k = 0; k < LB; k++) if(has(t, k) && !S.includes(k)){ drop(t, k); if(globalThis.__ch) globalThis.__ch.drops++; }
    }
    return true;
  }
  function lxStep(has, count, drop){""")
rep("""      if(!lxStep(has, count, drop)){ why = 'label'; return null; }""","""      if(!lxStep(has, count, drop)){ why = 'label'; return null; }
      if(!changed && !chStep(has, count, drop)){ why = 'label'; return null; }""")
rep("""            changed = true; const r = settle();
            D = save;""","""            changed = true; chInProbe = true; const r = settle(); chInProbe = false;
            D = save;""")
open(sys.argv[2],'w').write(src)
