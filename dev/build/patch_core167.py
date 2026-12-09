#!/usr/bin/env python3
"""Core v167 (on v166): a finished piece has its own shape, whatever its size (the author, 9 Dec 2026, after the Mismatch fix of
v166: "check other rules for the same size limit bug").
The shapes a group can still have (mingleDomain: Mismatch, Mingle Shape, and what they share with stamps and the bank) are listed
only up to MINGLE_ENUM_MAX (6) tiles without a bank; a bigger group keeps "some shape of that size". v166 fixed it for Mismatch
alone (two finished pieces of one shape). The same test on every rule that compares shapes or sizes, with finished 7-tile
pieces, found one more: Mingle Shape let two neighbouring finished 7-tile lines through (only the final search saw it). Mingle
Area, Heterogeneous, Match, Gemini, Delta, polyomino clues, shape bans, the bank, Boxy, Non-boxy, Precision and Maximum were
already right.
Now a finished group (no undecided edge to another group) of more than MINGLE_ENUM_MAX tiles has one shape in its domain: its own
(none if its size is out of bounds, it differs from its stamp, or the bank does not hold it). Every rule that reads the domain
sees it: Mingle Shape's neighbour clash, Mismatch's clash with pinned shapes (a stamp of that shape elsewhere), etc.
Test: tests/solver/test_mismatch166.js (cases for Mingle Shape added).
Usage: python3 patch_core167.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v166",
              "// ================= SOLVER CORE (pure, unit-tested separately; v167 = v166 + a finished piece has its own shape in the shape domains (Mingle Shape), any size; v166", 'banner')
    src = rep(src, ad("""    lo = Math.max(lo, ctx.sizeLo, 1);              // pieceInfo's minimum does not include the Minimum / Precision rule
    let stampIdx = 0;
    for(const id of mem) if(stampAt[id]){ stampIdx = stampAt[id]; break; }
"""), ad("""    lo = Math.max(lo, ctx.sizeLo, 1);              // pieceInfo's minimum does not include the Minimum / Precision rule
    let stampIdx = 0;
    for(const id of mem) if(stampAt[id]){ stampIdx = stampAt[id]; break; }
    if(!area && mem.length > MINGLE_ENUM_MAX && groupComplete(find(mem[0]), mem)){   // v167: a finished piece: its own shape, any size
      const k = groupShapeKey(mem), size = mem.length;
      const ok = size >= lo && size <= hi && (!stampIdx || stampList[stampIdx - 1].key === k) && (!mBank || mBank.some(s => s.key === k));
      return ok ? mkDom([{ k, size }], 1, 0) : mkDom([], 1, 0);
    }
"""), 'finished')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
