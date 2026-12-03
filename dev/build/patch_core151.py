#!/usr/bin/env python3
"""Core v151: apart cover. Two tiles known to be in different pieces cannot both be in one piece, so the tiles OUTSIDE a piece hold
at least one of every such pair (the author, 3 Dec 2026: "if two tiles are known to be different, the total available size is -1"; his
example is a base-game 6x6 with one area number 26 and ten walls: 36 - 26 = 10 tiles outside the 26, one beside each wall, so every
tile beside no wall is in the 26).
For a group with a lowest piece size m on a board of T tiles, the tiles outside its piece P are at most T - m. They are:
  * the groups known to be other pieces than P's group (dmap: a wall, Gemini / Delta, two area numbers, roses, forbidden pairs...):
    `base` tiles;
  * and enough of the other groups to cover every pair of groups known apart (a pair a, b: all of a or all of b is outside P).
How many tiles that takes at least: the largest fractional matching of the groups (each group can take as many units as it has tiles),
which is no more than the smallest cover (LP duality), worked out as a max flow on the doubled graph, halved and rounded up. For walls
between single tiles (a two-coloured graph) it is exactly the smallest cover. It never counts more than the truth, so all is sound:
  * base + cover > T - m: impossible ('apart-cover');
  * a group g put outside P needs base + |g| + cover(without g) > T - m: g is in P (a far join, fact 'apart-cover');
  * a group g beside P's group put inside P sends the groups known apart from g outside: base + their tiles + cover(without all
    those) > T - m: the open edges between P's group and g are walls.
It does not run inside the exhaustive search (searchLite): there it only cost time. opts.apartCover === false turns it off.
Usage: python3 patch_core151.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v150 (V1.1.11)",
              "// ================= SOLVER CORE (pure, unit-tested separately; v151 = v150 + apart cover (the tiles outside a piece hold one of every pair known apart); v150 (V1.1.11)", 'banner')
    src = rep(src, ad("""  'half-turn': `the two pieces are not turned copies of each other`,
"""), ad("""  'half-turn': `the two pieces are not turned copies of each other`,
  'apart-cover': `there are not enough tiles left outside this piece to take one of every two tiles known to be in different pieces`,
"""), 'why')
    src = rep(src, "'pal-count', 'pal-wall', 'pal-link', 'half-turn', 'pal-pair'", "'pal-count', 'pal-wall', 'pal-link', 'half-turn', 'apart-cover', 'pal-pair'", 'tags')
    src = rep(src, ad("""  function briVertexStep(dmap){
"""), ad("""  // ---- v151: apart cover (see build/patch_core151.py): the tiles outside a piece hold one of every pair known apart ----
  function acCover(gs, wt, dmap){                         // at least how many tiles cover every pair of groups in gs known apart
    const n = gs.length; if(n < 2) return 0;
    const ix = new Map(); gs.forEach((g, i) => ix.set(g, i));
    const V = 2 * n + 2, S = 2 * n, Tn = 2 * n + 1, head = new Int32Array(V).fill(-1), to = [], cap = [], nxt = [];
    const add = (u, v, c) => { to.push(v); cap.push(c); nxt.push(head[u]); head[u] = to.length - 1; to.push(u); cap.push(0); nxt.push(head[v]); head[v] = to.length - 1; };
    let edges0 = 0;
    for(let i = 0; i < n; i++){ const d = dmap.get(gs[i]); if(!d) continue; for(const x of d){ const j = ix.get(x); if(j === undefined) continue; add(i, n + j, 1e9); edges0++; } }
    if(edges0 === 0) return 0;
    for(let i = 0; i < n; i++){ add(S, i, wt[i]); add(n + i, Tn, wt[i]); }
    const lvl = new Int32Array(V), it = new Int32Array(V);
    const bfs = () => { lvl.fill(-1); lvl[S] = 0; const q = [S]; for(let k = 0; k < q.length; k++){ const u = q[k]; for(let e = head[u]; e >= 0; e = nxt[e]) if(cap[e] > 0 && lvl[to[e]] < 0){ lvl[to[e]] = lvl[u] + 1; q.push(to[e]); } } return lvl[Tn] >= 0; };
    const dfs = (u, f) => { if(u === Tn) return f; for(; it[u] >= 0; it[u] = nxt[it[u]]){ const e = it[u], v = to[e]; if(cap[e] > 0 && lvl[v] === lvl[u] + 1){ const r = dfs(v, Math.min(f, cap[e])); if(r > 0){ cap[e] -= r; cap[e ^ 1] += r; return r; } } } return 0; };
    let flow = 0;
    while(bfs()){ for(let u = 0; u < V; u++) it[u] = head[u]; let f; while((f = dfs(S, 1e9)) > 0) flow += f; }
    return Math.ceil(flow / 2);
  }
  function apartCoverStep(need, dmap){
    const tag = 'apart-cover', T = activeIds.length;
    if(dmap.size === 0) return [];
    const reps = [...members.keys()], size = g => members.get(g).length;
    let maxG = 0; for(const g of reps) if(size(g) > maxG) maxG = size(g);
    const allCover = acCover(reps, reps.map(size), dmap);    // no piece's cover is bigger than this
    const out = [], g0 = members.size, h0 = farHeld.length;
    for(const rep of reps){
      const mem = members.get(rep), B = T - need.get(rep);
      if(B >= T - 1) continue;
      const apart = dmap.get(rep); let base = 0;
      if(apart) for(const g of apart) base += size(g);
      if(base > B){ why = tag; markAt(tag, mem); return null; }
      if(base + allCover + maxG <= B) continue;               // nothing can go over
      const free = reps.filter(g => g !== rep && !(apart && apart.has(g)));
      const coverOf = skip => { const gs = free.filter(g => !skip.has(g)); return acCover(gs, gs.map(size), dmap); };
      const C0 = coverOf(new Set());
      if(base + C0 > B){ why = tag; markAt(tag, mem); return null; }
      const join = [];
      for(const g of free){
        if(base + size(g) + C0 <= B) continue;                // the cover only gets smaller without g
        if(base + size(g) + coverOf(new Set([g])) > B) join.push(g);
      }
      const near = new Set();                                 // the groups beside rep's group across an open edge
      for(const id of mem) for(const { e, o } of adjE[id]) if(e.state === 0){ const g = find(o); if(g !== rep && !join.includes(g)) near.add(g); }
      const wallTo = [];
      for(const g of near){
        const ga = dmap.get(g), sk = new Set([g]); let add = 0;
        if(ga) for(const x of ga){ if(apart && apart.has(x)) continue; add += size(x); sk.add(x); }
        if(base + add + C0 <= B) continue;
        if(base + add + coverOf(sk) > B) wallTo.push(g);
      }
      if(join.length === 0 && wallTo.length === 0) continue;
      for(const g of wallTo) for(const id of mem) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) === g){ e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
      if(join.length){
        const ts = join.map(g => members.get(g)[0]);
        factTag = tag; try { for(const t of ts) union(mem[0], t); } finally { factTag = ''; }
      }
      if(members.size !== g0 || farHeld.length !== h0) out.again = true;
      return out;
    }
    return out;
  }
  function briVertexStep(dmap){
"""), 'step')
    src = rep(src, '"areaplace", "halfturn"]', '"areaplace", "halfturn", "apartcover"]', 'names')
    src = rep(src, ", 29, 43, 30, 33,", ", 29, 43, 44, 30, 33,", 'order')
    src = rep(src, "41, 42, 43] :", "41, 42, 43, 44] :", 'old order')
    src = rep(src, ad("""        case 30: {                                                // bankblock
"""), ad("""        case 44: {                                                // apartcover (v151)
          if(!ensureNeed()) return null;
        if(opts.apartCover !== false && !searchLite){ const wc = apartCoverStep(need, dmap); if(wc === null){ failWhy = why; return null; } if(wc.length > 0 || wc.again) return wc; }
        } break;
        case 30: {                                                // bankblock
"""), 'case')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
