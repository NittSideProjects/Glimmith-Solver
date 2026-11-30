#!/usr/bin/env python3
"""Core v142: Loopy's two colours take the palisades in (loo-pal).

With Loopy every wall separates two colours and every link keeps one (loopyStep, v37: a union-find with a parity bit). A palisade
fixes which of its sides are walls: for two of its sides i, j, if every pattern the palisade still allows has the same
(wall_i xor wall_j), the tiles on those two sides have colours that differ by exactly that (a straight 2: the same colour; a corner
2: different colours), even when nothing between them is decided yet. Before v142 the Loopy colouring did not read the palisades
(the same relation was only used when the whole puzzle has at most two pieces, pal-two).
loopyStep now first finds what the decided edges alone give (tags as before), then adds the palisade relations and decides the
edges that only they settle, with the tag 'loo-pal' ("Loopy: palisade colours"). A relation that breaks the colouring is a
contradiction (loo-parity). Wally's hidden tiles (also in palList) are left out: the step names palisades.
Usage: python3 patch_core142.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v141 (V1.0.60)",
        "// ================= SOLVER CORE (pure, unit-tested separately; v142 = v141 + Loopy's two colours take the palisades in (loo-pal); v141 (V1.0.60)", 'banner')
    src = rep(src, ad("""      out.push({ e, value: wall ? 'wall' : 'same', rule: looTag(e) });          // tag from the state at the start of this pass (not from what this pass decided first)
    }
    for(const o of out){ o.e.state = o.value === 'wall' ? 1 : 2; if(o.value === 'same') link.push(o.e); }
"""), ad("""      out.push({ e, value: wall ? 'wall' : 'same', rule: looTag(e) });          // tag from the state at the start of this pass (not from what this pass decided first)
    }
    if(looPalOn){                                              // v142: the palisades' side relations, then what only they settle (loo-pal)
      for(const t of palList){
        if(t.wally) continue;
        const ms = palMasksNow(t); if(ms.length === 0) continue;
        for(let i = 0; i < 4; i++) for(let j = i + 1; j < 4; j++){
          const a = t.sd[i], b = t.sd[j]; if(!a || !b) continue;
          const x = ((ms[0] >> i) ^ (ms[0] >> j)) & 1;
          let same = true; for(const m of ms) if((((m >> i) ^ (m >> j)) & 1) !== x){ same = false; break; }
          if(same && !looRelate(find(a.o), find(b.o), x)){ why = 'loo-parity'; markAt(why, [t.id]); return null; }
        }
      }
      const got = new Set(out.map(o => o.e));
      for(const e of edges){
        if(e.state !== 0 || got.has(e)) continue;
        const ra = find(e.a), rb = find(e.b);
        if(ra === rb) continue;
        const x = looFind(ra), px = looLp, y = looFind(rb), py = looLp;
        if(x !== y) continue;
        const wall = (px ^ py) === 1;
        if(!wall){ const d = dmap.get(ra); if(d && d.has(rb)){ why = 'loo-parity'; return null; } }
        out.push({ e, value: wall ? 'wall' : 'same', rule: 'loo-pal' });
      }
    }
    for(const o of out){ o.e.state = o.value === 'wall' ? 1 : 2; if(o.value === 'same') link.push(o.e); }
"""), 'loopyStep')
    src = rep(src, ad("""  function loopyStep(dmap){
"""), ad("""  const looPalOn = opts.loopyPalisades !== false && palList.some(t => !t.wally);   // v142
  function loopyStep(dmap){
"""), 'flag')
    src = rep(src, "'loo-color', 'loo-parity',", "'loo-color', 'loo-pal', 'loo-parity',", 'RULE_TAGS')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
