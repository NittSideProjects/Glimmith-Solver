#!/usr/bin/env python3
"""EXPERIMENT, not in the page: label cuts (paths between far parts of one piece). In the label step every piece has an anchor (a rose
of the first type, ...) and each tile the set of anchors it can still belong to. For each anchor l, take the tiles that can be l and the
open edges between them, and R = the tiles that must be l. If R is in one connected part, a tile whose removal splits R (an articulation
point between tiles of R) must be l too; an open edge whose wall would split R (a bridge between tiles of R) is a link.
Apply after rose_join_patch.py (it needs rose groups joined to bite). opts.labelCut false = off; opts.labelProbe true also runs labels
(unsized) in the probes. Usage: python3 label_cut_patch.py <core.js> <out.js>"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""        let can = 0, must = 0;
        for(const id of activeIds){ if(!has(id, l)) continue; can++; if(count(id) === 1) must++; }""","""        if(opts.labelCut !== false){ const cut = lbCut(l, has, count); if(cut === null){ why = 'label'; return null; } for(const t of cut.pts) for(let k = 0; k < LB; k++) if(k !== l) drop(t, k); }
        let can = 0, must = 0;
        for(const id of activeIds){ if(!has(id, l)) continue; can++; if(count(id) === 1) must++; }""")
rep("""    const out = [];
    for(const e of spots){
      if(e.state !== 0) continue;
      let common = false; for(let l = 0; l < LB; l++) if(has(e.a, l) && has(e.b, l)){ common = true; break; }""","""    const out = [];
    if(opts.labelCut !== false) for(let l = 0; l < LB; l++){
      const cut = lbCut(l, has, count); if(cut === null){ why = 'label'; return null; }
      for(const e of cut.bridges) if(e.state === 0){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'label' }); }
    }
    for(const e of spots){
      if(e.state !== 0) continue;
      let common = false; for(let l = 0; l < LB; l++) if(has(e.a, l) && has(e.b, l)){ common = true; break; }""")
rep("""  function labelStep(dmap){""","""  // EXP label cuts: articulation points and bridges of the tiles that can be l, between the tiles that must be l (null = R split)
  const lcDisc = new Int32Array(N), lcLow = new Int32Array(N), lcR = new Int32Array(N);
  function lbCut(l, has, count){
    const pts = [], bridges = [];
    let root = -1, nR = 0;
    for(const id of activeIds) if(has(id, l) && count(id) === 1){ nR++; if(root < 0) root = id; }
    if(nR < 2) return { pts, bridges };
    lcDisc.fill(0); let time = 0;
    const isR = t => count(t) === 1;
    const dfs = (v, pe) => {
      lcDisc[v] = lcLow[v] = ++time; lcR[v] = isR(v) ? 1 : 0;
      let cut = false;
      for(const { e, o } of adjE[v]){
        if(e === pe || e.state === 1 || !has(o, l)) continue;
        if(lcDisc[o]){ if(lcDisc[o] < lcLow[v]) lcLow[v] = lcDisc[o]; continue; }
        dfs(o, e);
        lcR[v] += lcR[o];
        if(lcLow[o] < lcLow[v]) lcLow[v] = lcLow[o];
        if(lcR[o] > 0 && lcR[o] < nR){
          if(lcLow[o] >= lcDisc[v] && v !== root) cut = true;
          if(lcLow[o] > lcDisc[v] && e.state === 0) bridges.push(e);
        }
      }
      if(cut && !isR(v)) pts.push(v);
    };
    dfs(root, null);
    if(lcR[root] < nR) return null;                     // some tile that must be l can not be reached
    return { pts, bridges };
  }
  function labelStep(dmap){""")
rep("""(!inProbe || opts.labelProbe !== false)){ const lb = labelStep(dmap);""","""(!inProbe || opts.labelProbe !== false) || (lbOn && inProbe && !searchLite && opts.labelProbe === true)){ const lb = labelStep(dmap);""")
open(sys.argv[2],'w').write(src)
