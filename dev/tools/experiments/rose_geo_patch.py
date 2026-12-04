#!/usr/bin/env python3
"""EXPERIMENT, not in the page: rose-cover with geometry. A piece holds exactly one rose of every type, so
  - two rose groups can only share a piece if they connect (open edges) through tiles whose group holds no rose of a type either of
    them has (pair filter, `can`);
  - a complete set (every type once) must connect through its own groups and tiles of groups that hold no rose at all.
Fewer ways, so the listing finishes more often, and the rose_join_patch joins (together in every way) can fire.
Apply after rose_join_patch.py. opts.roseGeo false = off. Usage: python3 rose_geo_patch.py <core.js> <out.js>"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""      const dm = dmap.get(a.rep); if(dm && dm.has(b.rep)) continue;
      can[i][j] = can[j][i] = 1;
    }""","""      const dm = dmap.get(a.rep); if(dm && dm.has(b.rep)) continue;
      if(geo && !rgReach(a, b, a.mask | b.mask)) continue;      // EXP: no path that avoids the clashing roses
      can[i][j] = can[j][i] = 1;
    }""")
rep("""    const can = Array.from({ length: G }, () => new Uint8Array(G));""","""    const can = Array.from({ length: G }, () => new Uint8Array(G));
    const geo = opts.roseGeo !== false;
    const gMask = new Map(); for(const g of gs) gMask.set(g.rep, g.mask);       // group rep -> its rose types (0 = no rose)
    const rgSeen = new Int32Array(N); let rgTick = 0;
    // from group a, can group b be reached through tiles whose group holds none of the types in `bad` (a and b themselves allowed)?
    function rgReach(a, b, bad){
      const tick = ++rgTick, q = [];
      for(const id of members.get(a.rep)){ rgSeen[id] = tick; q.push(id); }
      for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]){
        if(e.state === 1 || rgSeen[o] === tick) continue;
        const r = find(o); if(r === b.rep) return true;
        if((gMask.get(r) || 0) & bad) continue;
        rgSeen[o] = tick; q.push(o);
      }
      return false;
    }
    // a complete set: its groups connect through themselves and rose-free tiles
    function rgSetOk(S){
      const tick = ++rgTick, inS = new Set(S.map(x => gs[x].rep)), q = [];
      for(const id of members.get(gs[S[0]].rep)){ rgSeen[id] = tick; q.push(id); }
      let met = 1; const metR = new Set([gs[S[0]].rep]);
      for(let i = 0; i < q.length && met < S.length; i++) for(const { e, o } of adjE[q[i]]){
        if(e.state === 1 || rgSeen[o] === tick) continue;
        const r = find(o);
        if(inS.has(r)){ if(!metR.has(r)){ metR.add(r); met++; for(const id of members.get(r)){ rgSeen[id] = tick; q.push(id); } } continue; }
        if(gMask.get(r)) continue;
        rgSeen[o] = tick; q.push(o);
      }
      return met === S.length;
    }""")
rep("""      if(mask === FULL){
        const mine = set.slice();""","""      if(mask === FULL){
        if(geo && !rgSetOk(set)) return;                // EXP
        const mine = set.slice();""")
rep("""    rec();
    if(over){ rcvOverG = G; return []; }
    if(ways === 0){ why = 'rose-cover'; return null; }
    let added = false;
    for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++){
      if(together[i][j]) continue;""","""    // EXP: the groups that can share a piece fall into clusters (components of `can`); each cluster is split on its own
    const comp = new Int32Array(G).fill(-1); let nc = 0;
    for(let i = 0; i < G; i++){ if(comp[i] >= 0) continue; comp[i] = nc; const q = [i]; for(let k = 0; k < q.length; k++) for(let j = 0; j < G; j++) if(can[q[k]][j] && comp[j] < 0){ comp[j] = nc; q.push(j); } nc++; }
    const cWays = new Float64Array(nc), cOver = new Uint8Array(nc); let anyOver = false;
    for(let c = 0; c < nc; c++){
      for(let i = 0; i < G; i++) used[i] = comp[i] === c ? 0 : 1;
      ways = 0; nodes = 0; over = false; rec();
      if(over){ cOver[c] = 1; anyOver = true; continue; }
      if(ways === 0){ why = 'rose-cover'; for(let i = 0; i < G; i++) used[i] = 0; return null; }
      cWays[c] = ways;
    }
    used.fill(0);
    if(anyOver) rcvOverG = G;
    let added = false;
    for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++){
      if(comp[i] === comp[j] && (cOver[comp[i]] || together[i][j])) continue;""")
rep("""if(always[i][j] === ways && find(gs[i].rep) !== find(gs[j].rep))""","""if(comp[i] === comp[j] && !cOver[comp[i]] && always[i][j] === cWays[comp[i]] && find(gs[i].rep) !== find(gs[j].rep))""")
open(sys.argv[2],'w').write(src)
