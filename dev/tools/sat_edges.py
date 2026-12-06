#!/usr/bin/env python3
"""Uniqueness check by SAT on EDGE variables with lazy clauses (the encoding of lifthrasiir/aog's plain SAT backend, which solves
campaign 1434 in about 1.5 s), for rose puzzles: counts the tilings up to 2.
One variable per open edge (true = cut). Up front only: drawn walls are cut, no corner has exactly one cut edge, watchtowers of value 1
(four tiles) have their four edges uncut. Then each model is read as pieces (tiles joined by uncut edges) and every fault adds a short
clause, until a model has none:
  a cut edge inside one piece: it is uncut, or an edge on a path around it (inside the piece) is cut;
  two roses of one type in a piece: an edge on the path between them is cut;
  a piece missing a rose type: one of its border edges is uncut (it must grow).
A model with no fault is a tiling; it is blocked and the search goes on: none left = unique.
Supported: roses, watchtowers of value 1 on four tiles, plain walls, holes; anything else stops the tool.
Usage: python3 dev/tools/sat_edges.py <puzzle.glimmith.json> [index] [--other]
--other: forbid the saved solution (solutionWalls) up front and search once for another tiling."""
import sys, json, time
from collections import deque
from pysat.solvers import Solver
args = [a for a in sys.argv[1:] if not a.startswith('--')]
doc = json.load(open(args[0])); idx = int(args[1]) if len(args) > 1 else 0
entry = doc['puzzles'][idx] if 'puzzles' in doc else doc
st = entry['state']; P = st['puzzle']; W, H = P['w'], P['h']
for k, v in (st.get('sizeRules') or {}).items():
    if v not in (None, False): sys.exit(f'unsupported rule: {k}')
for k in ('polyominoes', 'areaNumbers', 'palisades', 'compasses'):
    if P.get(k): sys.exit(f'unsupported clue: {k}')
if st.get('shapeBank') or st.get('banShapes'): sys.exit('unsupported: shape bank / bans')
act = lambda c, r: 0 <= c < W and 0 <= r < H and P['active'][r][c] == 1
drawn = set()
for k, t in P.get('walls', []):
    if t != 'wall': sys.exit(f'unsupported wall kind: {t}')
    drawn.add(k)
tiles = [(c, r) for r in range(H) for c in range(W) if act(c, r)]
tid = {t: i for i, t in enumerate(tiles)}
ekey, evar, adj = [], {}, [[] for _ in tiles]          # adj[i] = [(j, var)]
def key(a, b):
    (c1, r1), (c2, r2) = a, b
    return f'v:{min(c1, c2)},{r1}' if r1 == r2 else f'h:{c1},{min(r1, r2)}'
for (c, r), i in tid.items():
    for o in ((c + 1, r), (c, r + 1)):
        if o in tid:
            k = key((c, r), o); ekey.append(k); v = len(ekey); evar[k] = v
            adj[i].append((tid[o], v)); adj[tid[o]].append((i, v))
S = Solver(name='cadical153')
for k in drawn:
    if k in evar: S.add_clause([evar[k]])
# corners: never exactly one cut edge (an edge outside the board or beside a hole counts as cut)
for y in range(H + 1):
    for x in range(W + 1):
        cells = [(x - 1, y - 1), (x, y - 1), (x - 1, y), (x, y)]        # nw ne sw se
        pairs = [(0, 1), (2, 3), (0, 2), (1, 3)]
        vs, fixed = [], 0
        for a, b in pairs:
            ea, eb = act(*cells[a]), act(*cells[b])
            if ea and eb: vs.append(evar[key(cells[a], cells[b])])
            elif ea or eb: fixed += 1
        if not vs: continue
        for m in range(1 << len(vs)):
            if bin(m).count('1') + fixed == 1:
                S.add_clause([(-v if m >> i & 1 else v) for i, v in enumerate(vs)])
for k, val in P.get('watchtowers', []):
    if val != 1: sys.exit('only watchtowers of value 1 are supported')
    x, y = map(int, k.split(','))
    cells = [(x - 1, y - 1), (x, y - 1), (x - 1, y), (x, y)]
    if not all(act(*c) for c in cells): sys.exit('watchtower of value 1 beside the outline or a hole: not supported')
    for a, b in ((0, 1), (2, 3), (0, 2), (1, 3)): S.add_clause([-evar[key(cells[a], cells[b])]])
rose = {}
for k, t in P['roses']:
    c, r = map(int, k.split(',')); rose[tid[(c, r)]] = t
types = sorted(set(rose.values()))
OTHER = '--other' in sys.argv
if OTHER:
    sw = set(entry.get('solutionWalls') or [])
    if not sw: sys.exit('--other needs a saved solution (solutionWalls)')
    S.add_clause([(-v if (k in sw or k in drawn) else v) for k, v in evar.items()])
def path(cut, a, b):                                    # uncut edges of a path from a to b
    prev = {a: None}; q = deque([a])
    while q:
        u = q.popleft()
        if u == b: break
        for o, v in adj[u]:
            if not cut[v] and o not in prev: prev[o] = (u, v); q.append(o)
    out = []; u = b
    while prev[u] is not None: u, v = prev[u]; out.append(v)
    return out
t0 = time.time(); found = []; rounds = 0; clauses = 0
while len(found) < (1 if OTHER else 2):
    if not S.solve(): break
    rounds += 1
    m = S.get_model(); cut = [False] * (len(ekey) + 1)
    for l in m:
        if 0 < l <= len(ekey): cut[l] = True
    of = [-1] * len(tiles); parts = []
    for s in range(len(tiles)):
        if of[s] >= 0: continue
        of[s] = len(parts); comp = [s]
        for u in comp:
            for o, v in adj[u]:
                if not cut[v] and of[o] < 0: of[o] = of[s]; comp.append(o)
        parts.append(comp)
    bad = 0
    for i in range(len(tiles)):
        for o, v in adj[i]:
            if o > i and cut[v] and of[i] == of[o]:
                S.add_clause([-v] + path(cut, i, o)); bad += 1
    for comp in parts:
        seen = {}
        for u in comp:
            t = rose.get(u)
            if t is None: continue
            if t in seen: S.add_clause(path(cut, seen[t], u)); bad += 1; break
            seen[t] = u
        else:
            if len(seen) < len(types):
                p = of[comp[0]]
                S.add_clause(sorted({-v for u in comp for o, v in adj[u] if of[o] != p})); bad += 1
    clauses += bad
    if bad: continue
    found.append(of[:]); S.add_clause([(-v if cut[v] else v) for v in range(1, len(ekey) + 1)])
print(f'{len(tiles)} tiles, {len(ekey)} edges, {len(types)} rose types; {rounds} models, {clauses} lazy clauses; {time.time() - t0:.1f} s')
if OTHER: print('another tiling than the saved solution:', 'none -> UNIQUE' if not found else 'found -> NOT UNIQUE')
else: print('tilings found:', len(found), '->', 'UNIQUE' if len(found) == 1 else 'NONE' if not found else 'NOT UNIQUE (at least 2)')
if found:
    lab = found[0]; sol = entry.get('solutionWalls')
    if sol and not OTHER:
        sw = set(sol) | drawn
        print('first tiling = the saved solution:', all((lab[i] != lab[o]) == (key(tiles[i], tiles[o]) in sw) for i in range(len(tiles)) for o, v in adj[i] if o > i))
    if len(found) == 2 or OTHER:
        b = found[-1]; A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        print('tiles whose piece differs: see the drawing');
        for r in range(H): print(''.join(A[b[tid[(c, r)]] % len(A)] if (c, r) in tid else ' ' for c in range(W)))
