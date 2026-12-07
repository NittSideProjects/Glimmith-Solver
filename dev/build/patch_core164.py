#!/usr/bin/env python3
"""Core v164 (on v163): Make unique keeps closer to the puzzle the author meant (the author, 7 Dec 2026, after the base-game test
dev/results/make_unique_v163.md: a puzzle broken by one removed clue was fixed in one change in only 72 of 93 cases, and the fix kept
the original solution in a third of them).
Every version is built around a target solution T (adds take their value from T). v163 used the first 3 solutions the solver found as
targets, so the one change that undoes the damage (it needs T = the solution the author meant) was found only when that solution
happened to be among them.
  - The known solutions (up to set.pool) are ordered by how central they are: the one that shares the most edges (wall or not) with
    all the others comes first. The author's own solution is unknown; the central one is the best guess of it, and it is what the
    deeper levels build on (it is level[0], where the first changes and the modifies are tried) and what wins a tie ("found first").
  - The first level takes every known solution as a target (v163: three), so a one-change fix around any of them is tried; the level's
    tries are still width * branch, spread over the targets (at least branch each), and a change already tried is not solved again.
  - A one-change fix only needs a known solution that agrees with the author's at that clue (re-adding a removed clue then is the same
    change). The solver finds few solutions of a puzzle with hundreds, and similar ones (the exhaustive search lists them in order).
    The versions of level 1 that stay non-unique bring two solutions each, forced by different clues, so varied: they are solutions of
    the puzzle itself (those changes only add), so they become targets too, round after round, until no new one comes or a quarter of
    the version budget went into level 1 (at most 64 known solutions).
  - The extra solutions at the start get up to 10 s (v163: 3 s; on a busy machine the exhaustive search can take longer to its first).
The deduction itself is unchanged.
Usage: python3 patch_core164.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v163",
              "// ================= SOLVER CORE (pure, unit-tested separately; v164 = v163 + Make unique: every known solution a target, the most central first; v163", 'banner')
    src = rep(src, ad("""  const clues0 = muClues(base);
"""), ad("""  // v164: the most central known solution first (it shares the most edges with the others): the best guess of the author's own
  if(pool0.length > 2){
    const agree = (A, B) => { let n = 0; for(const [k, a] of A.pid){ const [c, r] = k.split(',').map(Number);
      for(const k2 of [(c + 1) + ',' + r, c + ',' + (r + 1)]){ const a2 = A.pid.get(k2); if(a2 === undefined) continue; if((a2 === a) === (B.pid.get(k2) === B.pid.get(k))) n++; } } return n; };
    const score = pool0.map(A => pool0.reduce((s, B) => s + (A === B ? 0 : agree(A, B)), 0));
    const order = pool0.map((_, i) => i).sort((i, j) => score[j] - score[i] || i - j), sorted = order.map(i => pool0[i]);
    pool0.length = 0; for(const S of sorted) pool0.push(S);
  }
  const clues0 = muClues(base);
"""), 'central')
    src = rep(src, ad("""  for(let i = 0; i < Math.min(pool0.length, 3); i++) level.push("""),
              ad("""  for(let i = 0; i < pool0.length; i++) level.push("""), 'targets')     # v164: every known solution is a target at the first level
    # v164: at cost 1, the solutions that the non-unique versions bring (solutions of the puzzle itself: these changes only add) become
    # targets too, round after round, until none is new or a quarter of the version budget went into cost 1
    src = rep(src, ad("""  let level = [];                                                     // states { pz, changes, T, rivals }
"""), ad("""  let level = [];                                                     // states { pz, changes, T, rivals }
  const known = new Map(pool0.map(S => [S.sig, S]));                  // v164: the puzzle's known solutions (more come from level 1)
"""), 'known')
    src = rep(src, ad("""      const tl = res.sols.map(muTiling);
      const T = keepT ? st.T : tl[0];
"""), ad("""      const tl = res.sols.map(muTiling);
      if(cost === 1 && keepT) for(const S of tl) if(!known.has(S.sig) && known.size < 64) known.set(S.sig, S);   // v164
      const T = keepT ? st.T : tl[0];
"""), 'collect')
    src = rep(src, ad("""    let salt = 0;
    const per = Math.max(set.branch, Math.ceil(set.width * set.branch / level.length));   // the level's tries, spread over its states
    for(const st of level){
      if(stopped) break;
      salt++;
      for(const c of pick(keepCands(st.pz, st.T, st.rivals), per, salt, c => muValid(muApply(st.pz, c.ch), job, st.T))){ yield* tryChild(st, c.ch, true); if(stopped) break; }
      if(cost === 1 && !stopped && st === level[0]) for(const ch of exploreCands(st.pz)){ yield* tryChild(st, ch, false); if(stopped) break; }
    }
"""), ad("""    let salt = 0, round = level;
    const used = new Set(level.map(st => st.T.sig)), evals1 = evals;
    while(round.length && !stopped){
      const per = Math.max(set.branch, Math.ceil(set.width * set.branch / round.length));   // the round's tries, spread over its states
      for(const st of round){
        if(stopped) break;
        salt++;
        for(const c of pick(keepCands(st.pz, st.T, st.rivals), per, salt, c => muValid(muApply(st.pz, c.ch), job, st.T))){ yield* tryChild(st, c.ch, true); if(stopped) break; }
        if(cost === 1 && !stopped && st === level[0]) for(const ch of exploreCands(st.pz)){ yield* tryChild(st, ch, false); if(stopped) break; }
      }
      if(cost !== 1) break;
      const fresh = [...known.values()].filter(S => !used.has(S.sig));  // v164: new solutions of the puzzle: new targets
      if(!fresh.length || evals - evals1 >= set.maxEvals / 4) break;
      for(const S of fresh) used.add(S.sig);
      round = fresh.map(T => ({ pz: base, changes: [], T, rivals: [...known.values()].filter(S => S.sig !== T.sig) }));
    }
"""), 'rounds')
    src = rep(src, ad("""// Yields { type: 'mu-progress', ... }"""), ad("""// v164: the known solutions are ordered most central first (most edges shared with the others), and each is a target at level 1.
// Yields { type: 'mu-progress', ... }"""), 'doc')
    src = rep(src, "{ deadline: nowMs() + Math.min(3000, evalLim / 2) }", "{ deadline: nowMs() + Math.min(10000, evalLim) }", 'rivals-deadline')
    src = rep(src, "if(nowMs() - t1 > 3000 || stop()) break;", "if(nowMs() - t1 > 10000 || stop()) break;", 'rivals-time')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
