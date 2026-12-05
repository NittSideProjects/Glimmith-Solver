#!/usr/bin/env python3
"""Independent uniqueness check by SAT (python-sat, CaDiCaL), for rose puzzles: counts the tilings up to 2.
Model (connectivity both up front, parents and depths, and lazily as a check): every tile gets one piece label, one label per rose of the first type (its anchor); every piece holds exactly one rose of every
type; watchtowers of value 1 put the four tiles around their corner in one piece; drawn plain walls and holes are respected. Connectivity
is added lazily: when a label comes out in several parts, a part without its anchor gets the clause "not all of these, or one of the
tiles next to them" and the solver runs again. A tiling found is blocked and the search goes on: none left = unique.
Supported: roses, watchtowers of value 1, plain walls, holes; anything else (other clues, size rules, Mismatch...) stops the tool.
Usage: python3 dev/tools/sat_unique.py <puzzle.glimmith.json> [index] [--other] [--fix=<edges.json>]
--fix: take the edges our solver proved as given ([key, 'wall'|'same'] list): smaller search, but it then trusts our solver.
--other: forbid the saved solution (solutionWalls) up front and search once for another tiling (found: not unique; none: unique)."""
import sys, json, time
from pysat.solvers import Solver
from pysat.card import CardEnc, EncType
args = [a for a in sys.argv[1:] if not a.startswith('--')]
doc = json.load(open(args[0])); idx = int(args[1]) if len(args) > 1 else 0
entry = doc['puzzles'][idx] if 'puzzles' in doc else doc
st = entry['state']; P = st['puzzle']; W, H = P['w'], P['h']
rules = st.get('sizeRules') or {}
for k, v in rules.items():
    if v not in (None, False): sys.exit(f'unsupported rule: {k}')
for k in ('polyominoes', 'areaNumbers', 'palisades', 'compasses'):
    if P.get(k): sys.exit(f'unsupported clue: {k}')
if st.get('shapeBank') or st.get('banShapes'): sys.exit('unsupported: shape bank / bans')
act = lambda c, r: 0 <= c < W and 0 <= r < H and P['active'][r][c] == 1
walls = set()
for k, t in P.get('walls', []):
    if t != 'wall': sys.exit(f'unsupported wall kind: {t}')
    walls.add(k)
def wall_between(c1, r1, c2, r2):      # v:c,r = between (c,r) and (c+1,r); h:c,r = between (c,r) and (c,r+1)
    if r1 == r2: return f'v:{min(c1, c2)},{r1}' in walls
    return f'h:{c1},{min(r1, r2)}' in walls
tiles = [(c, r) for r in range(H) for c in range(W) if act(c, r)]
tid = {t: i for i, t in enumerate(tiles)}
nbr = [[] for _ in tiles]
for (c, r), i in tid.items():
    for dc, dr in ((1, 0), (0, 1)):
        o = (c + dc, r + dr)
        if o in tid and not wall_between(c, r, *o): nbr[i].append(tid[o]); nbr[tid[o]].append(i)
roses = {}
for k, t in P['roses']:
    c, r = map(int, k.split(',')); roses[tid[(c, r)]] = t
types = sorted(set(roses.values())); anchors = sorted(i for i, t in roses.items() if t == types[0]); L = len(anchors)
for t in types:
    if sum(1 for v in roses.values() if v == t) != L: sys.exit('every rose type must appear equally often')
var = lambda i, l: i * L + l + 1
top = len(tiles) * L
cls = []
for i in range(len(tiles)):
    enc = CardEnc.equals(lits=[var(i, l) for l in range(L)], bound=1, top_id=top, encoding=EncType.seqcounter); top = max(top, enc.nv); cls += enc.clauses
for l, a in enumerate(anchors): cls.append([var(a, l)])
for (c, r), i in tid.items():                 # a drawn wall: the two tiles are different pieces
    for dc, dr in ((1, 0), (0, 1)):
        o = (c + dc, r + dr)
        if o in tid and wall_between(c, r, *o):
            for l in range(L): cls.append([-var(i, l), -var(tid[o], l)])
for t in types[1:]:
    rs = [i for i, v in roses.items() if v == t]
    for l in range(L):
        enc = CardEnc.equals(lits=[var(i, l) for i in rs], bound=1, top_id=top, encoding=EncType.seqcounter); top = max(top, enc.nv); cls += enc.clauses
for k, v in P.get('watchtowers', []):
    x, y = map(int, k.split(','))
    around = [tid[(c, r)] for c, r in ((x - 1, y - 1), (x, y - 1), (x - 1, y), (x, y)) if (c, r) in tid]
    if v != 1: sys.exit('only watchtowers of value 1 are supported')
    for a in around[1:]:
        for l in range(L): cls += [[-var(around[0], l), var(a, l)], [var(around[0], l), -var(a, l)]]
# connectivity, exact and up front: every tile but an anchor picks a parent among its neighbours, in its own piece, strictly
# shallower (order encoding: o(i, k) = depth of i >= k); so every tile reaches the anchor of its piece. Depth bound D = the largest
# piece possible (every piece holds a rose of every type), so no tiling is cut off.
D = len(tiles) - (L - 1) * len(types)
def nv():
    global top; top += 1; return top
o = [[nv() for _ in range(D)] for _ in tiles]          # o[i][k] = depth(i) >= k + 1
aset = set(anchors)
for i in range(len(tiles)):
    for k in range(D - 1): cls.append([-o[i][k + 1], o[i][k]])
    if i in aset: cls.append([-o[i][0]]); continue
    ps = []
    for j in nbr[i]:
        p = nv(); ps.append(p)
        for l in range(L): cls.append([-p, -var(i, l), var(j, l)])
        cls.append([-p, o[i][0]])
        for k in range(D - 1): cls.append([-p, -o[j][k], o[i][k + 1]])
        cls.append([-p, -o[j][D - 1]])
    cls.append(ps)
FIX = next((x.split('=', 1)[1] for x in sys.argv if x.startswith('--fix=')), None)
if FIX:      # edges proved by our solver (a JSON list of [key, 'wall'|'same']): no longer an independent check, only a smaller search
    nfix = 0
    for k, v in json.load(open(FIX)):
        d, xy = k.split(':'); c, r = map(int, xy.split(',')); o = (c + 1, r) if d == 'v' else (c, r + 1)
        if (c, r) not in tid or o not in tid: continue
        i, j = tid[(c, r)], tid[o]; nfix += 1
        for l in range(L): cls += [[-var(i, l), -var(j, l)]] if v.startswith('wall') else [[-var(i, l), var(j, l)], [var(i, l), -var(j, l)]]
    print(f'edges fixed from {FIX}: {nfix}', flush=True)
OTHER = '--other' in sys.argv
if OTHER and not entry.get('solutionWalls'): sys.exit('--other needs a saved solution (solutionWalls)')
S = Solver(name='cadical153', bootstrap_with=cls)
if OTHER:      # the saved solution is known valid: forbid it up front, one search for any other tiling
    sw = set(entry['solutionWalls']); slab = [None] * len(tiles)
    def sep(i, o):
        (c1, r1), (c2, r2) = tiles[i], tiles[o]
        return wall_between(c1, r1, c2, r2) or (f'v:{min(c1, c2)},{r1}' in sw if r1 == r2 else f'h:{c1},{min(r1, r2)}' in sw)
    for l, a in enumerate(anchors):
        slab[a] = l; comp = [a]
        for u in comp:
            for o in nbr[u]:
                if slab[o] is None and not sep(u, o): slab[o] = l; comp.append(o)
    assert None not in slab, 'saved solution does not cover every tile from the anchors'
    S.add_clause([-var(i, slab[i]) for i in range(len(tiles))]); print('saved solution forbidden; searching for another', flush=True)
t0 = time.time(); found = []; cuts = 0; rounds = 0
while len(found) < (1 if OTHER else 2):
    if not S.solve(): break
    m = S.get_model(); lab = [next(l for l in range(L) if m[var(i, l) - 1] > 0) for i in range(len(tiles))]
    bad = False
    for l in range(L):
        seen = set()
        for s in range(len(tiles)):
            if lab[s] != l or s in seen: continue
            comp = [s]; seen.add(s)
            for u in comp:
                for o in nbr[u]:
                    if lab[o] == l and o not in seen: seen.add(o); comp.append(o)
            if anchors[l] in comp: continue
            cs = set(comp); border = {o for u in comp for o in nbr[u] if o not in cs}
            S.add_clause([-var(u, l) for u in comp] + [var(o, l) for o in border]); cuts += 1; bad = True
    rounds += 1
    if rounds % 50 == 0: print(f'  round {rounds}, cuts {cuts}, {time.time() - t0:.0f} s', file=sys.stderr, flush=True)
    if bad: continue
    found.append(lab); S.add_clause([-var(i, lab[i]) for i in range(len(tiles))])
print(f'{len(tiles)} tiles, {L} pieces, {len(types)} rose types; connectivity cuts {cuts}; {time.time() - t0:.1f} s')
if OTHER: print('another tiling than the saved solution:', 'none -> UNIQUE' if not found else 'found -> NOT UNIQUE'); found = ([slab] + found) if found else []
else: print('tilings found:', len(found), '->', 'UNIQUE' if len(found) == 1 else 'NONE' if not found else 'NOT UNIQUE (at least 2)')
if len(found) == 2:
    a, b = found
    diff = [tiles[i] for i in range(len(tiles)) if a[i] != b[i]]
    print('tiles whose piece differs between the two tilings:', len(diff))
    for name, lab in (('first', a), ('second', b)):
        print(name); A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
        for r in range(H): print(''.join(A[lab[tid[(c, r)]]] if (c, r) in tid else ' ' for c in range(W)))
sol = entry.get('solutionWalls')
if sol and found and not OTHER:
    sw = set(sol); lab = found[0]
    same = all((lab[i] != lab[o]) == (wall_between(*tiles[i], *tiles[o]) or (f'v:{min(tiles[i][0], tiles[o][0])},{tiles[i][1]}' in sw if tiles[i][1] == tiles[o][1] else f'h:{tiles[i][0]},{min(tiles[i][1], tiles[o][1])}' in sw)) for i in range(len(tiles)) for o in nbr[i] if o > i)
    print('first tiling = the saved solution:', same)
