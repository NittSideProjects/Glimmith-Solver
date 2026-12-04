#!/usr/bin/env python3
"""Core v156: rose-join. rose-cover (v57) lists every way to split the rose groups into pieces that hold one rose of every type, and
used it only to keep apart the groups that are never together. Now two groups that are together in EVERY way of a complete listing
(not over its budget) are one piece: a far join (fact) when they do not touch, links for the edges inside, tag 'rose-join'. The
author's case (4 Dec 2026): a group holding four of the five types whose only possible partner is a lone rose far away.
opts.roseCoverJoin === false turns it off. Usage: python3 patch_core156.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v155",
              "// ================= SOLVER CORE (pure, unit-tested separately; v156 = v155 + rose-join (rose groups together in every way of splitting the roses are one piece); v155", 'banner')
    src = rep(src, "'area-sum', 'piece-sum',", "'area-sum', 'piece-sum', 'rose-join',", 'tags')
    src = rep(src, ad("""    const together = Array.from({ length: G }, () => new Uint8Array(G));
    const used = new Uint8Array(G), set = []; let ways = 0, nodes = 0, over = false;"""), ad("""    const together = Array.from({ length: G }, () => new Uint8Array(G));
    const always = Array.from({ length: G }, () => new Int32Array(G)), done = [];     // v156: how many ways put i and j together; the sets of the way being built
    const used = new Uint8Array(G), set = []; let ways = 0, nodes = 0, over = false;"""), 'always')
    src = rep(src, ad("""      if(first < 0){ ways++; return; }"""), ad("""      if(first < 0){ ways++; for(const S of done) for(const x of S) for(const y of S) if(x < y) always[x][y]++; return; }"""), 'count ways')
    src = rep(src, ad("""        const before = ways; rec(); set.length = 0; for(const x of mine) set.push(x);"""),
              ad("""        const before = ways; done.push(mine); rec(); done.pop(); set.length = 0; for(const x of mine) set.push(x);"""), 'done stack')
    src = rep(src, ad("""    const out = []; if(added) out.again = true;
    return out;
  }
  function roseCutStep(dmap){"""), ad("""    const out = []; if(added) out.again = true;
    if(opts.roseCoverJoin !== false){                   // v156: together in every way = one piece
      factTag = 'rose-join';
      try { for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++) if(always[i][j] === ways && find(gs[i].rep) !== find(gs[j].rep)){ union(gs[i].rep, gs[j].rep); out.again = true; } }
      finally { factTag = ''; }
      if(out.again) for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'rose-join' }); }
    }
    return out;
  }
  function roseCutStep(dmap){"""), 'join')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
