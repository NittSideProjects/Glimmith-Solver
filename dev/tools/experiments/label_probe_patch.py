#!/usr/bin/env python3
"""EXPERIMENT, not in the page: label probes. After the label step settles, for each tile t and each anchor l it can still have, assume t
is l (t blocks every other piece) and settle the labels again (reach, label cuts, counts); a contradiction = t is not l. Top level only
(not in edge probes or the search); opts.labelProbeMs per call (default 3000), opts.labelProbeTotal per solve (default 15000).
Apply after label_cut_patch.py. Usage: python3 label_probe_patch.py <core.js> <out.js>"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""    const D = new Uint8Array(N * LB);                                // D[t * LB + l] = 1: tile t can still have label l""",
    """    let D = new Uint8Array(N * LB);                                  // D[t * LB + l] = 1: tile t can still have label l""")
rep("""    for(let round = 0; round < 40 && changed; round++){""","""    const settle = () => {
    for(let round = 0; round < 40 && changed; round++){""")
rep("""      for(const id of activeIds) if(count(id) === 0){ why = 'label'; return null; }
    }
    const out = [];""","""      for(const id of activeIds) if(count(id) === 0){ why = 'label'; return null; }
    }
    return true;
    };
    if(settle() === null) return null;
    if(opts.labelTileProbe !== false && !inProbe && !searchLite && lbpMs < (opts.labelProbeTotal || 15000)){       // EXP label probes
      const t0 = nowMs(), tEnd = t0 + (opts.labelProbeMs || 3000);
      try {
      for(let again = true; again && nowMs() < tEnd; ){
        again = false;
        for(const t of activeIds){
          if(count(t) < 2) continue;
          for(let l = 0; l < LB; l++){
            if(!has(t, l)) continue;
            if(nowMs() > tEnd) break;
            const save = D; D = save.slice();
            for(let k = 0; k < LB; k++) if(k !== l) D[t * LB + k] = 0;
            changed = true; const r = settle();
            D = save;
            if(r === null){ D[t * LB + l] = 0; lbpHits++; changed = true; if(settle() === null) return null; again = true; }
          }
        }
      }
      } finally { lbpMs += nowMs() - t0; }
    }
    const out = [];""")
rep("""  function labelStep(dmap){""","""  let lbpMs = 0, lbpHits = 0;
  function labelStep(dmap){""")
open(sys.argv[2],'w').write(src)
