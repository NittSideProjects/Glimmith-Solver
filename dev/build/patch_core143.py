#!/usr/bin/env python3
"""Core v143: reason texts no user can see are removed; the Gemini line step is always named for Gemini.

A check of every text on the author's rewrite list (V1.0.62) found reason texts (WHY_TEXT) that can never reach the screen. A reason
text shows when its tag is why a check failed (an impossible puzzle, a "Show cases" pop-up), or as the step text of a step whose
STEP_INFO has none for that kind of edge. These tags are never a failure and their steps always have their own text:
    pair-apart          never produced at all (the pair probes only use it inside a trial that is always rolled back)
    mismatch-stamp, mismatch-link                       only links, and their steps have a link text
    mingle-area-link, mingle-shape-link                 only links, idem
    mingle-area-merge, mingle-shape-merge               only walls, and their steps have a wall text
(The Heterogeneous copies hetero-link / hetero-merge, made from the mingle-area texts, go with them.)
The lines-of-the-same-length step (v94) is pure Gemini logic; it was named "Wally + Gemini" (wally-line) whenever it ran, and it only
runs with Wally (opts.gemLine turns it on without), so the page never showed its Gemini name. The author asked for the name without
Wally: the tag is now always gemini-line, and the wally-line reason text goes (gemini-line has the same one).
No deduction changes.
Usage: python3 patch_core143.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

GONE = ['pair-apart', 'mismatch-stamp', 'mismatch-link', 'mingle-area-link', 'mingle-area-merge', 'mingle-shape-link', 'mingle-shape-merge', 'wally-line']

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v142 (V1.0.61)",
        "// ================= SOLVER CORE (pure, unit-tested separately; v143 = v142 - reason texts no user can see, the Gemini line step always named for Gemini; v142 (V1.0.61)", 'banner')
    a = src.index(ind + "const WHY_TEXT = {\n"); b = src.index("\n" + ind + "};\n", a)
    block = src[a:b]
    for k in GONE:
        lines = [l for l in block.split('\n') if l.startswith(ind + f"  '{k}': ")]
        if len(lines) != 1: raise SystemExit(f'WHY_TEXT {k}: {len(lines)}')
        block = block.replace(lines[0] + '\n', '', 1)
    src = src[:a] + block + src[b:]
    src = rep(src, "const glTag = ctx.wallyRule ? 'wally-line' : 'gemini-line';", "const glTag = 'gemini-line';                       // v143: always the Gemini name (the step is pure Gemini logic)", 'glTag')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    ind = sys.argv[3] if len(sys.argv) > 3 else ''
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, ind)); print('ok', sys.argv[2])
