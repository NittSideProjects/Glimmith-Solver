#!/usr/bin/env python3
"""Core v154: Loopy and Bricky together (loo-bri). Loopy forbids 1 or 3 walls at a corner, Bricky forbids 4, so with both rules every
corner has no wall or exactly two (the author, 3 Dec 2026: "Loopy + Bricky force every outline to be linked, even with inward corners").
Before, the two rules never met: the Bricky step only reads decided edges, and Loopy's "these two segments are both walls or both
links" only lives in its two-colour union-find. At an inward corner of the board (two outline walls) Loopy said "both inner segments
alike" and Bricky "not both walls", and the "both links" in between was only found by a probe (one per corner, 1.5 s each on a
12x12 compass board).
In colour terms (loopyStep: every group of tiles and every empty region one node, a wall = a change of colour) four walls at a corner
are the four nodes around it alternating colours. So per corner, with the colour classes known so far, every colouring of its (at most
four) classes that alternates is out; a relation between two classes that every remaining colouring shares is added to the union-find
(no colouring left: 'bri-vertex'). Repeated until nothing changes; the edges that only these relations settle get the tag 'loo-bri'.
On only when both rules are on; opts.loopyBricky === false turns it off.
Usage: python3 patch_core154.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v153",
              "// ================= SOLVER CORE (pure, unit-tested separately; v154 = v153 + Loopy and Bricky together (a corner has no wall or two: the four colours around it never alternate); v153", 'banner')
    src = rep(src, "'loo-color', 'loo-pal', 'loo-parity'", "'loo-color', 'loo-pal', 'loo-bri', 'loo-parity'", 'tags')
    src = rep(src, ad("""      const V = { vx, vy, tid, se, hasVoid: tid.some(t => t < 0) };
      looV.push(V); looAt[vy * (w + 1) + vx] = V;
"""), ad("""      const V = { vx, vy, tid, se, hasVoid: tid.some(t => t < 0) };
      V.vn = tc.map(([c, r]) => act(c, r) ? -1 : N + voidId[vAt(c, r)]);            // v154: the empty region of each void tile (a node of the colouring)
      looV.push(V); looAt[vy * (w + 1) + vx] = V;
"""), 'vn')
    src = rep(src, ad("""  const looPalOn = opts.loopyPalisades !== false && palList.some(t => !t.wally);   // v142
"""), ad("""  const looPalOn = opts.loopyPalisades !== false && palList.some(t => !t.wally);   // v142
  // ---- v154: Loopy and Bricky together (see build/patch_core154.py): the four colours around a corner never alternate ----
  const looBriOn = looOn && !!ctx.brickyRule && opts.loopyBricky !== false;
  const LB_CYC = [0, 1, 3, 2], lbR = new Int32Array(4), lbP = new Uint8Array(4), lbU = new Int32Array(4), lbOk = new Uint8Array(8);
  function looBriClose(){                       // false = a corner can only have four walls (why is set)
    let changed = true;
    while(changed){
      changed = false;
      for(const V of looV){
        let m = 0;
        for(let k = 0; k < 4; k++){
          const i = LB_CYC[k], t = V.tid[i];
          lbR[k] = looFind(t >= 0 ? find(t) : V.vn[i]); lbP[k] = looLp;
          let j = 0; while(j < m && lbU[j] !== lbR[k]) j++;
          if(j === m) lbU[m++] = lbR[k];
        }
        if(m === 1) continue;
        const nc = 1 << (m - 1); let any = 0;
        for(let a = 0; a < nc; a++){                   // the first class has colour 0 (the colours can all be swapped)
          const col = k => { let j = 0; while(lbU[j] !== lbR[k]) j++; return ((j === 0 ? 0 : (a >> (j - 1)) & 1) ^ lbP[k]); };
          const c0 = col(0), c1 = col(1), c2 = col(2), c3 = col(3);
          lbOk[a] = (c0 !== c1 && c1 !== c2 && c2 !== c3 && c3 !== c0) ? 0 : 1;
          any |= lbOk[a];
        }
        if(!any){ why = 'bri-vertex'; markAt(why, V.tid.filter(t => t >= 0)); return false; }
        for(let x = 0; x < m; x++) for(let y = x + 1; y < m; y++){
          let seen = -1, same = true;
          for(let a = 0; a < nc && same; a++){
            if(!lbOk[a]) continue;
            const bx = x === 0 ? 0 : (a >> (x - 1)) & 1, by = (a >> (y - 1)) & 1, d = bx ^ by;
            if(seen < 0) seen = d; else if(seen !== d) same = false;
          }
          if(same && seen >= 0){ looRelate(lbU[x], lbU[y], seen); changed = true; }
        }
        if(changed) break;
      }
    }
    return true;
  }
"""), 'fn')
    src = rep(src, ad("""        out.push({ e, value: wall ? 'wall' : 'same', rule: 'loo-pal' });
      }
    }
"""), ad("""        out.push({ e, value: wall ? 'wall' : 'same', rule: 'loo-pal' });
      }
    }
    if(looBriOn){                                              // v154: then what only "no corner with four walls" settles (loo-bri)
      if(!looBriClose()) return null;
      const got = new Set(out.map(o => o.e));
      for(const e of edges){
        if(e.state !== 0 || got.has(e)) continue;
        const ra = find(e.a), rb = find(e.b);
        if(ra === rb) continue;
        const x = looFind(ra), px = looLp, y = looFind(rb), py = looLp;
        if(x !== y) continue;
        const wall = (px ^ py) === 1;
        if(!wall){ const d = dmap.get(ra); if(d && d.has(rb)){ why = 'loo-parity'; return null; } }
        out.push({ e, value: wall ? 'wall' : 'same', rule: 'loo-bri' });
      }
    }
"""), 'step')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
