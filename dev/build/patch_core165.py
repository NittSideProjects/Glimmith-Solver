#!/usr/bin/env python3
"""Core v165 (on v164): Make unique, roses and the edges kept (the author, 8 Dec 2026, after dev/results/make_unique_v164.md).
  - Roses can be added. Every piece holds exactly one rose of each type on the board, so a rose added to a solution breaks it
    (its piece would hold two): a rose add never keeps the target, it changes what the solutions are (one more piece), so it is
    tried as a first change like the modifies, and solved for real. Only a type with fewer roses than another type can take one
    (with one type on the board, that type): with equal counts, one more rose of a type makes the puzzle impossible. The tiles are
    ranked nearest to where the known solutions differ (where a piece is missing), then farthest from the roses of that type; at
    most max(6, 2 * width) of them. Not done: a set of roses, one of each type, added at once (tried on two base-game puzzles that
    lost one rose of each type: the lost piece lies across several pieces of the known solutions, so no set placed from them made
    the puzzle unique; finding the two tiles of the original roses is a search over hundreds of pairs).
  - The edges kept. The author's own solution is unknown, but the known solutions of the puzzle say, edge by edge, how often it is a
    wall. A version's "agreement" is the mean, over its inner edges, of the share of the known solutions that agree with its own
    solution there (1: every known solution has that edge the same way). Between versions of the same cost and the same adds,
    removes and modifies, the one with the highest agreement now comes first, instead of the one found first; it is the guess
    closest to the puzzle the author meant. The level's states are also kept by agreement when they are as close to unique.
    It comes after the kind of the changes on purpose: placed first (tried on the base-game test), it kept more edges where a clue
    was removed (91% against 89%) but where a clue was changed it beat the change back (the original puzzle again: 6 of 35 cases
    against 15): the known solutions follow the wrong clue, so a version that keeps it agrees with them more.
The deduction itself is unchanged.
Usage: python3 patch_core165.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v164",
              "// ================= SOLVER CORE (pure, unit-tested separately; v165 = v164 + Make unique: rose adds, ties go to the version closest to the known solutions; v164", 'banner')
    src = rep(src, ad("""  const found = [], seen = new Set(), tried = new Set();
"""), ad("""  const found = [], seen = new Set(), tried = new Set();
  let knownRef = null, consensus = null;                              // v165: the known solutions; how often each inner edge joins in them
  const agreeOf = sol => {                                            // v165: mean share of known solutions that agree with sol, edge by edge
    if(!knownRef || !knownRef.size) return 0;
    if(!consensus || consensus.n !== knownRef.size){
      const joins = new Map(), seenE = new Map();
      for(const S of knownRef.values()) for(const [k, a] of S.pid){ const [c, r] = k.split(',').map(Number);
        for(const k2 of [(c + 1) + ',' + r, c + ',' + (r + 1)]){ const b = S.pid.get(k2); if(b === undefined) continue; const e = k + '|' + k2;
          seenE.set(e, (seenE.get(e) || 0) + 1); if(a === b) joins.set(e, (joins.get(e) || 0) + 1); } }
      const frac = new Map(); for(const [e, n] of seenE) frac.set(e, (joins.get(e) || 0) / n);
      consensus = { n: knownRef.size, frac };
    }
    const X = sol.pid ? sol : muTiling(sol); let s = 0, n = 0;
    for(const [k, a] of X.pid){ const [c, r] = k.split(',').map(Number);
      for(const k2 of [(c + 1) + ',' + r, c + ',' + (r + 1)]){ const b = X.pid.get(k2); if(b === undefined) continue; const f = consensus.frac.get(k + '|' + k2); if(f === undefined) continue;
        s += a === b ? f : 1 - f; n++; } }
    return n ? s / n : 0;
  };
"""), 'agree')
    src = rep(src, ad("""    const key = f => [f.cost, f.adds, f.removes, f.mag, f.order];
"""), ad("""    for(const f of found) f.agree = Math.round(1000 * agreeOf(f.solution)) / 1000;   // v165: against every solution known at the end
    const key = f => [f.cost, f.adds, f.removes, f.mag, -f.agree, f.order];
"""), 'key')
    src = rep(src, "list: found.map(f => ({ cost: f.cost, adds: f.adds, removes: f.removes, mag: f.mag, ms: f.ms, order: f.order })) };",
              "list: found.map(f => ({ cost: f.cost, agree: f.agree, adds: f.adds, removes: f.removes, mag: f.mag, ms: f.ms, order: f.order })) };", 'list')
    src = rep(src, ad("""    return outp.map((ch, i) => ({ ch, d: near(ch.key), i })).sort((a, b) => a.d - b.d || a.i - b.i).slice(0, Math.max(6, set.width * 2)).map(o => o.ch);
"""), ad("""    const lim = Math.max(6, set.width * 2);
    const roseAdds = [];                                               // v165: a rose add changes the solutions (one more piece)
    if(set.add && allow.has('rose') && pz.roses.size){
      const cnt = new Map(); pz.roses.forEach(t => cnt.set(t, (cnt.get(t) || 0) + 1));
      const most = Math.max(...cnt.values());
      for(const [t, n] of cnt){
        if(cnt.size > 1 && n >= most) continue;                        // equal counts: one more of a type makes it impossible
        const mine = [...pz.roses].filter(([, u]) => u === t).map(([k]) => k.split(',').map(Number));
        for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
          const key = c + ',' + r; if(!muAct(pz, c, r) || muTileClue(pz, key)) continue;
          const far = Math.min(...mine.map(([x, y]) => Math.abs(x - c) + Math.abs(y - r)));
          roseAdds.push({ ch: { op: 'add', type: 'rose', key, value: t }, d: near(key), far });
        }
      }
      roseAdds.sort((a, b) => a.d - b.d || b.far - a.far);
    }
    return outp.map((ch, i) => ({ ch, d: near(ch.key), i })).sort((a, b) => a.d - b.d || a.i - b.i).slice(0, lim).map(o => o.ch)
      .concat(roseAdds.slice(0, lim).map(o => o.ch));
"""), 'rose-adds')
    src = rep(src, ad("""  const known = new Map(pool0.map(S => [S.sig, S]));                  // v164: the puzzle's known solutions (more come from level 1)
"""), ad("""  const known = new Map(pool0.map(S => [S.sig, S]));                  // v164: the puzzle's known solutions (more come from level 1)
  knownRef = known;
"""), 'known-ref')
    src = rep(src, ad("""    next.sort((a, b) => a.kills - b.kills);
"""), ad("""    for(const s of next) s.agree = agreeOf(s.T);                       // v165: as close to unique: the target closest to the known solutions
    next.sort((a, b) => a.kills - b.kills || b.agree - a.agree);
"""), 'level-sort')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
