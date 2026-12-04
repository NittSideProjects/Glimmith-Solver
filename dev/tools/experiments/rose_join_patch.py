#!/usr/bin/env python3
"""EXPERIMENT, not in the page: rose-cover joins. rose-cover lists every way to split the rose groups into pieces with one rose of every
type; it only used that to keep apart the groups that are never together. Now two groups that are together in EVERY way found (listing
complete, not over budget) are one piece: a far join, tagged rose-cover.
Usage: python3 rose_join_patch.py <core.js> <out.js>"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""    const together = Array.from({ length: G }, () => new Uint8Array(G));
    const used = new Uint8Array(G), set = []; let ways = 0, nodes = 0, over = false;""","""    const together = Array.from({ length: G }, () => new Uint8Array(G));
    const always = Array.from({ length: G }, () => new Int32Array(G)), done = [];     // EXP: how many ways put i and j together; the sets of the way being built
    const used = new Uint8Array(G), set = []; let ways = 0, nodes = 0, over = false;""")
rep("""      if(first < 0){ ways++; return; }""","""      if(first < 0){ ways++; for(const S of done) for(const x of S) for(const y of S) if(x < y) always[x][y]++; return; }""")
rep("""        const before = ways; rec(); set.length = 0; for(const x of mine) set.push(x);""","""        const before = ways; done.push(mine); rec(); done.pop(); set.length = 0; for(const x of mine) set.push(x);""")
rep("""    const out = []; if(added) out.again = true;
    return out;
  }
  function roseCutStep(dmap){""","""    const out = []; if(added) out.again = true;
    if(opts.roseCoverJoin !== false){                   // EXP: together in every way = one piece
      factTag = 'rose-cover';
      try { for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++) if(always[i][j] === ways && find(gs[i].rep) !== find(gs[j].rep)){ union(gs[i].rep, gs[j].rep); out.again = true; } }
      finally { factTag = ''; }
      if(out.again) for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'rose-cover' }); }
    }
    return out;
  }
  function roseCutStep(dmap){""")
open(sys.argv[2],'w').write(src)
