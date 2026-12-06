#!/usr/bin/env python3
"""Core v158: the asked edge of v157 taken out (the author, 6 Dec 2026: the tap during the exhaustive search was confusing and rarely
useful). v158 is v156 again, only the banner says so: patch it from solver-core.v156.js, not from v157.
Usage: python3 patch_core158.py <v156 in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    return rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v156",
               "// ================= SOLVER CORE (pure, unit-tested separately; v158 = v156 again (v157, the asked edge of V1.1.18, taken out); v157 (V1.1.18) = v156 + the asked edge; v156", 'banner')

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
