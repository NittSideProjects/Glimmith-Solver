#!/usr/bin/env python3
"""EXPERIMENT, not in the page: label crossing (the author's far-link idea, part 1). Walk the outer border of the board once (a simple
contour, else off). A piece holding border tiles at several places splits the border into arcs: it will connect them, so any other
piece lies on one side of it. In the label step, for every anchor l with must-l tiles on the border and every other anchor k:
the must-k border places all in one arc of l (else impossible: two pieces would cross), and the border tiles of the other arcs can not
be k. With the label probes (label_probe_patch.py) this finds which way a far link must wrap around.
Apply after label_probe_patch.py. opts.labelCross false = off. Usage: python3 label_cross_patch.py <core.js> <out.js>"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""  let lbpMs = 0, lbpHits = 0;""","""  let lbpMs = 0, lbpHits = 0;
  // EXP the outer border as a cycle of tile sides (clockwise); null when it is not one simple cycle
  const lxPos = (function(){
    if(opts.labelCross === false) return null;
    const W2 = w + 2, H2 = h + 2, ext = new Uint8Array(W2 * H2), q = [0]; ext[0] = 1;
    const act = (c, r) => c >= 0 && r >= 0 && c < w && r < h && ctx.isActive(c, r);
    for(let i = 0; i < q.length; i++){ const p = q[i], x = p % W2, y = (p - x) / W2;
      for(const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx = x + dx, ny = y + dy; if(nx < 0 || ny < 0 || nx >= W2 || ny >= H2) continue; const np = ny * W2 + nx; if(ext[np] || act(nx - 1, ny - 1)) continue; ext[np] = 1; q.push(np); } }
    const isExt = (c, r) => ext[(r + 1) * W2 + (c + 1)] === 1;
    const V = (x, y) => y * (w + 1) + x, out = new Map(); let ne = 0;
    for(const id of activeIds){ const c = id % w, r = (id - c) / w;
      const sides = [[c, r - 1, V(c, r), V(c + 1, r)], [c + 1, r, V(c + 1, r), V(c + 1, r + 1)], [c, r + 1, V(c + 1, r + 1), V(c, r + 1)], [c - 1, r, V(c, r + 1), V(c, r)]];
      for(const [nc, nr, a, b] of sides){ if(!isExt(nc, nr)) continue; if(out.has(a)) return null; out.set(a, { b, id }); ne++; } }
    if(ne < 4) return null;
    const first = out.keys().next().value, pos = []; let v = first;
    do { const s = out.get(v); if(!s) return null; pos.push(s.id); v = s.b; } while(v !== first && pos.length <= ne);
    return pos.length === ne ? pos : null;
  })();
  function lxStep(has, count, drop){                     // false = two pieces must cross
    if(!lxPos) return true;
    if(globalThis.__lx) globalThis.__lx.calls++;
    const P = lxPos.length, own = new Int32Array(P);
    for(let i = 0; i < P; i++){ const t = lxPos[i]; let o = -1; if(count(t) === 1) for(let l = 0; l < LB; l++) if(has(t, l)){ o = l; break; } own[i] = o; }
    const gap = new Int32Array(P);
    for(let l = 0; l < LB; l++){
      let start = -1, n = 0; for(let i = 0; i < P; i++) if(own[i] === l){ n++; if(start < 0) start = i; }
      if(n < 2) continue;
      let g = 0, multi = false;
      for(let s = 1; s <= P; s++){ const i = (start + s) % P; if(own[i] === l){ if(own[(i - 1 + P) % P] !== l) g++; gap[i] = -1; } else gap[i] = g; }
      if(g < 2) continue;                              // l touches the border in one place only
      for(let k = 0; k < LB; k++){
        if(k === l) continue;
        let gk = -1;
        for(let i = 0; i < P; i++) if(own[i] === k){ if(gk < 0) gk = gap[i]; else if(gk !== gap[i]) return false; }
        if(gk < 0) continue;
        for(let i = 0; i < P; i++) if(gap[i] >= 0 && gap[i] !== gk && has(lxPos[i], k)){ drop(lxPos[i], k); if(globalThis.__lx) globalThis.__lx.drops++; }
      }
    }
    return true;
  }""")
rep("""      for(const id of activeIds) if(count(id) === 0){ why = 'label'; return null; }
    }
    return true;
    };""","""      if(!lxStep(has, count, drop)){ why = 'label'; return null; }
      for(const id of activeIds) if(count(id) === 0){ why = 'label'; return null; }
    }
    return true;
    };""")
open(sys.argv[2],'w').write(src)
