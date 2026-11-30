#!/usr/bin/env python3
"""Core v138: a compass group's minimum counts the tiles it already has.

The clue size table (v137) holds the smallest piece a compass allows from nothing. Once the group of the compass holds tiles, more
is known: the tiles still missing north and the tiles still missing south are different tiles, none of them in the group yet
(the group's own tiles are counted where they are), and the same for west and east. So the piece has at least
    group size + max(missing N + missing S, missing W + missing E)
tiles (missing = the compass number minus the group's tiles on that side; a side without a number misses 0). With several compasses
in one group, the largest bound counts. The bound goes into pieceInfo's need, so forced growth, reach, the size walls, the tile
sizes and the Match common size all see it. Too many tiles on a side is already compassPartialOk's failure.
Usage: python3 patch_core138.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v137 =",
        "// ================= SOLVER CORE (pure, unit-tested separately; v138 = v137 + a compass group's minimum counts the tiles it already has; v137 =", 'banner')
    src = rep(src, ad("""    if(hasCompass){                                      // (the minimum and maximum are in the clue size table, v137)
      const xy = ids.map(id => { const x = id % w; return [x, (id - x) / w]; });
      if(!compassPartialOk(ctx, xy, cap)){ why = 'compass'; return null; }
    }
"""), ad("""    if(hasCompass){                                      // (the minimum and maximum are in the clue size table, v137)
      const xy = ids.map(id => { const x = id % w; return [x, (id - x) / w]; });
      if(!compassPartialOk(ctx, xy, cap)){ why = 'compass'; return null; }
      if(opts.compassGroupMin !== false && ids.length > 1){   // v138: the tiles still missing on opposite sides are all new tiles
        for(const [x, y] of xy){
          const cp = ctx.compasses.get(`${x},${y}`); if(!cp) continue;
          let hn = 0, hs = 0, hw = 0, he = 0;
          for(const [X, Y] of xy){ if(Y < y) hn++; else if(Y > y) hs++; if(X < x) hw++; else if(X > x) he++; }
          const m = d => cp[d] == null ? 0 : Math.max(0, cp[d] - (d === 'n' ? hn : d === 's' ? hs : d === 'w' ? hw : he));
          const lb = ids.length + Math.max(m('n') + m('s'), m('w') + m('e'));
          if(lb > need) need = lb;
        }
        if(need > cap){ why = 'compass'; return null; }
      }
    }
"""), 'compass group min')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
