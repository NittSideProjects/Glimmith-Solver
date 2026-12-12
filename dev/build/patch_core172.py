#!/usr/bin/env python3
"""Core v172 (on v171): a tiling the final search holds back for the edge steps is announced at once ({ type: 'held', pieces }), so
the page can count it while the search goes on, and keep it when the run is cancelled (the author, 12 Dec 2026: "yes count the
held-back one too"). The same tiling still comes as a 'solution' event later (after the steps that prove it), in the same order as
the 'held' events.
Usage: python3 patch_core172.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v171",
              "// ================= SOLVER CORE (pure, unit-tested separately; v172 = v171 + a tiling held back for the edge steps is announced at once ('held'); v171", 'banner')
    src = rep(src, ad("""    if(ev.type === 'solution'){ if(!stopAtTwo) yield ev; caught.push(ev); continue; }       // v171: find all: at once (a cancelled run keeps them)
"""), ad("""    if(ev.type === 'solution'){ if(!stopAtTwo) yield ev; else yield { type: 'held', pieces: ev.pieces }; caught.push(ev); continue; }       // v171: find all: at once; v172: else announced
"""), 'held')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
