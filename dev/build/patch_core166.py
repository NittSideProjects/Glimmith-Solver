#!/usr/bin/env python3
"""Core v166 (on v165): Mismatch sees two finished pieces of the same shape, whatever their size (the author, 9 Dec 2026: on his
17x16 Mismatch + Solitude puzzle a step closed a second 7-tile piece of a shape another finished piece already had, and the
step by step went on).
mismatchStep compares the shapes the groups can still have, but without a shape bank those are only listed up to
MINGLE_ENUM_MAX (6) tiles: a bigger group keeps "some shape of that size", so a finished 7-tile piece was never pinned to its shape
and two of them were never compared. Now every finished group (no undecided edge to another group, its size within its bounds:
a whole piece) is compared by its own shape: two finished pieces of one shape = impossible (mismatch-clash, both pieces ringed).
The final search was not affected (it checks every piece it places); only the deduction went on past the contradiction.
Test: tests/solver/test_mismatch166.js.
Usage: python3 patch_core166.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v165",
              "// ================= SOLVER CORE (pure, unit-tested separately; v166 = v165 + Mismatch compares finished pieces of any size; v165", 'banner')
    src = rep(src, ad("""      dom.set(rep, d);
    }
    // v34: groups in different open regions (cut off from each other by decided walls) are different pieces too
"""), ad("""      dom.set(rep, d);
    }
    {                                                                   // v166: two finished pieces of one shape (any size)
      const fin = new Map();
      for(const [rep, mem] of members){
        if(!groupComplete(rep, mem) || mem.length < need.get(rep) || mem.length > capOf.get(rep)) continue;
        const k = groupShapeKey(mem), o = fin.get(k);
        if(o !== undefined){ why = 'mismatch-clash'; markAt(why, o.concat(mem)); return null; }
        fin.set(k, mem);
      }
    }
    // v34: groups in different open regions (cut off from each other by decided walls) are different pieces too
"""), 'finished')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
