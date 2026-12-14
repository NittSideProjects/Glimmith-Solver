#!/usr/bin/env python3
"""Core v175 (on v174): rel-shape, the pieces on both sides of a wall that compares sizes, without Boxy (the author, 14 Dec 2026:
"still add the rule as a version without boxy as well, it can always be useful in some other cases with shape banks or stuff that
reduces possible shapes on both sides. specially since it doesn't seem to lose much in case where it isn't useful").
rel-place (v174) lists rectangles, so it only runs with Boxy. rel-shape does the same with any shape: for the two groups beside a wall
that compares sizes (diffN, lt, gt; gemini = same size) it lists every piece each group can grow into, made of whole groups joined by
open edges (Redelmeier's enumeration over the groups, each set once), with a size the domains of all its groups allow (area-rel's
domains of this pass, or need..cap), no wall inside, no two groups known apart, and an allowed shape: not a rectangle under Non-Boxy,
in the shape bank (or the shape of a stamp of the puzzle) when there is one, not banned, the stamp's shape when it covers a stamp.
Two pieces fit together as in rel-place: no overlap, every wall that compares sizes between them holds, a gemini wall between them
needs the same shape and a delta wall different shapes, Heterogeneous and Mismatch keep them different, two pieces that touch obey
Size Separation / Mingle Shape. Then every wall that compares sizes on the outline of either piece needs a piece across it that fits
(one level further too). An edge that is a link in every pair left (inside a piece) or a wall in every one (on an outline) is
decided; no pair left = impossible. Every check is one any tiling obeys, so nothing is lost.
Cost: it only lists what stays small. A group with a size above 12 in its domain is left alone; a group with more than 200 pieces is
left alone, and the second group of a wall may only have as many as keep the pairs at 6000 or fewer; each call has a work budget
(listing steps plus pair checks), and a wall whose pairs were not all checked decides nothing. Not with Boxy (rel-place does it),
not in the probes or the final search.
Tag rel-shape. Runs in the 'rel' block, where rel-place runs.
Usage: python3 patch_core175.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v174",
              "// ================= SOLVER CORE (pure, unit-tested separately; v175 = v174 + the pieces on both sides of a wall that compares sizes, without Boxy (rel-shape); v174", 'banner')
    src = rep(src, "  'rel-place': `no two rectangles fit on both sides of this wall that compares sizes, with the walls around them`,\n",
              "  'rel-place': `no two rectangles fit on both sides of this wall that compares sizes, with the walls around them`,\n"
              + ind + "  'rel-shape': `no two pieces fit on both sides of this wall that compares sizes, with the walls around them`,\n", 'why')
    src = rep(src, "'diff-clash', 'diff-small', 'rel-place', ", "'diff-clash', 'diff-small', 'rel-place', 'rel-shape', ", 'tags')
    src = rep(src, ad("""  function relStep(need, capOf, dmap, part){                 // v134: part 'bounds' (the sizes, no decision) | 'walls' (from the bounds of this pass) | both
"""), ad("""  // v175: rel-shape (see build/patch_core175.py): rel-place without Boxy, any shape
  const rsOn = opts.relShape !== false && !ctx.boxyRule;
  const RS_MAX = 12, RS_PL = 200, RS_WORK = 60000;
  let rsShapeEdge = null, rsKeys = null;                // tile pair -> [true = gemini (same shape) | false = delta]; the allowed shape keys (bank) or null
  function relShapeStep(need, capOf, dmap){
    if(!rpRel){ rpRel = new Map(); for(const re of relEdges){ for(const k of [re.a * N + re.b, re.b * N + re.a]){ if(!rpRel.has(k)) rpRel.set(k, []); rpRel.get(k).push(re); } } }
    if(!rsShapeEdge){
      rsShapeEdge = new Map();
      for(const se of (specialEdges || [])){
        if((se.kind !== 'gemini' && se.kind !== 'delta') || !ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
        const a = cid(se.c1, se.r1), b = cid(se.c2, se.r2);
        for(const k of [a * N + b, b * N + a]){ if(!rsShapeEdge.has(k)) rsShapeEdge.set(k, []); rsShapeEdge.get(k).push(se.kind === 'gemini'); }
      }
      if(ctx.useBank){
        rsKeys = new Set();
        for(const o of ctx.bankOrientations) if(!(banInfo && banInfo.keyBanned(o.canonicalKey))) rsKeys.add(o.canonicalKey);
        for(const sp of stampList) if(!(banInfo && banInfo.keyBanned(sp.key))) rsKeys.add(sp.key);
      }
    }
    const relAt = new Map(); for(const re of relEdges){ for(const t of [re.a, re.b]){ if(!relAt.has(t)) relAt.set(t, []); relAt.get(t).push(re); } }
    const domOf = rep => { const d = relPassDom && relPassDom.get(rep); if(d !== undefined) return d; return ((1n << BigInt(capOf.get(rep) + 1)) - 1n) & ~((1n << BigInt(need.get(rep))) - 1n); };
    const domN = rep => { const d = domOf(rep) & ((1n << BigInt(RS_MAX + 1)) - 1n); return Number(d); };
    const none = new Set(), cache = new Map(), nbrCache = new Map();
    let work = 0, broke = false;
    const keyOf = P => { if(P.key === undefined){ P.key = canonicalShapeKey(P.t.map(id => { const x = id % w; return [x, (id - x) / w]; })); } return P.key; };
    function nbrs(g){                                     // the groups next to g across an open edge
      let r = nbrCache.get(g); if(r) return r;
      const s = new Set();
      for(const t of members.get(g)) for(const { e, o } of adjE[t]) if(e.state === 0){ const go = find(o); if(go !== g) s.add(go); }
      r = [...s]; nbrCache.set(g, r); return r;
    }
    function places(rep, lim){                            // every piece this group can be part of (at most lim), or null (more, or too big)
      const c = cache.get(rep);
      if(c){ if(c.res !== null) return c.res.length <= lim ? c.res : null; if(c.lim >= lim) return null; }
      const d = domOf(rep);
      let res = [];
      if(d !== 0n && bitHi(d) > RS_MAX) res = null;
      else if(d !== 0n){
        const inS = new Uint8Array(N), tiles = [], reps = [], seen = new Set([rep]);
        let lo = 0, hi = RS_MAX, mask = (1 << (RS_MAX + 1)) - 1;
        const add = g => {
          const prev = [lo, hi, mask];
          for(const t of members.get(g)){ inS[t] = 1; tiles.push(t); }
          reps.push(g); lo = Math.max(lo, need.get(g)); hi = Math.min(hi, capOf.get(g)); mask &= domN(g);
          return prev;
        };
        const drop = (g, prev) => { for(const t of members.get(g)) inS[t] = 0; tiles.length -= members.get(g).length; reps.pop(); [lo, hi, mask] = prev; };
        const canAdd = g => {
          const n = tiles.length + members.get(g).length;
          if(n > hi || n > capOf.get(g)) return false;
          if(((mask & domN(g)) >>> n) === 0) return false;
          const ap = dmap.get(g) || none;
          for(const r of reps) if(ap.has(r)) return false;
          for(const t of members.get(g)) for(const { e, o } of adjE[t]) if(e.state === 1 && inS[o]) return false;
          return true;
        };
        const record = () => {
          const s = tiles.length;
          if(s < lo || s > hi || !((mask >>> s) & 1) || s < ctx.sizeLo || s > ctx.sizeHi) return;
          const P = { t: tiles.slice(), m: null, s, rep, key: undefined };
          let stampKey = null;
          for(const t of P.t){
            const x = t % w, y = (t - x) / w;
            const a = ctx.requiredAreaAt(x, y); if(a != null && a !== s) return;
            const si = stampAt[t];
            if(si){ const k = stampList[si - 1].key; if(stampKey === null) stampKey = k; else if(stampKey !== k) return; }
          }
          if(ctx.nonBoxyRule){
            let x0 = w, x1 = -1, y0 = h, y1 = -1;
            for(const t of P.t){ const x = t % w, y = (t - x) / w; if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
            if((x1 - x0 + 1) * (y1 - y0 + 1) === s) return;
          }
          if(stampKey !== null || rsKeys || banInfo){
            const k = keyOf(P);
            if(stampKey !== null && k !== stampKey) return;
            if(rsKeys && !rsKeys.has(k)) return;
            if(banInfo && banInfo.keyBanned(k)) return;
          }
          P.m = new Set(P.t);
          res.push(P);
        };
        const rec = untried => {
          const U = untried.slice();
          while(U.length > 0){
            if(res === null || broke) return;
            if(++work > RS_WORK){ broke = true; return; }
            const g = U.pop();
            if(!canAdd(g)) continue;
            const prev = add(g); record();
            if(res.length > lim){ res = null; return; }
            const nn = [];
            for(const u of nbrs(g)) if(!seen.has(u)){ seen.add(u); nn.push(u); }
            rec(U.concat(nn));
            for(const u of nn) seen.delete(u);
            drop(g, prev);
          }
        };
        if(need.get(rep) > RS_MAX) res = null;
        else {
          add(rep); record();
          if(res.length > lim) res = null;
          else { const nn = nbrs(rep); for(const u of nn) seen.add(u); rec(nn); }
        }
        if(broke) return null;
      }
      cache.set(rep, { lim, res }); return res;
    }
    const inR = (P, t) => P.m.has(t);
    function fits(A, B){                                  // two different pieces, placed: may they stand like that?
      work++;
      const [S, L] = A.t.length <= B.t.length ? [A, B] : [B, A];
      for(const t of S.t) if(L.m.has(t)) return false;
      if(ctx.heteroRule && A.s === B.s) return false;
      let touch = false, same = 0, diff = 0;
      for(const t of A.t) for(const { o } of adjE[t]){
        if(!B.m.has(o)) continue;
        touch = true;
        const rs = rpRel.get(t * N + o);
        if(rs) for(const re of rs){ const sa = re.a === t ? A.s : B.s, sb = re.a === t ? B.s : A.s; if(!(re.kind === 'lt' ? sa < sb : re.kind === 'gt' ? sa > sb : Math.abs(sa - sb) === re.value)) return false; }
        const ge = rsShapeEdge.get(t * N + o);
        if(ge) for(const g of ge){ if(g) same++; else diff++; }
      }
      if(touch && ctx.mingleAreaRule && A.s === B.s) return false;
      if(same > 0 || diff > 0 || ctx.mismatchRule || (touch && ctx.mingleShapeRule)){
        const eq = A.s === B.s && keyOf(A) === keyOf(B);
        if(same > 0 && !eq) return false;                 // a gemini wall: the same shape on both sides
        if(eq && (diff > 0 || ctx.mismatchRule || (touch && ctx.mingleShapeRule))) return false;
      }
      return true;
    }
    function supported(placed, depth){                    // every wall that compares sizes on an outline has a piece across it
      for(const P of placed){
        for(const t of P.t){
          const rs = relAt.get(t); if(!rs) continue;
          for(const re of rs){
            const o = re.a === t ? re.b : re.a;
            if(inR(P, o) || placed.some(Q => inR(Q, o))) continue;
            const C = places(find(o), RS_PL); if(broke) return true; if(C === null) continue;
            let any = false;
            for(const R of C){
              if(inR(R, t) || !placed.every(Q => fits(Q, R))) continue;
              if(depth > 0 && !supported(placed.concat([R]), depth - 1)) continue;
              any = true; break;
            }
            if(broke) return true;
            if(!any) return false;
          }
        }
      }
      return true;
    }
    const out = [], doneRel = new Set();
    for(const re of relEdges){
      if(broke) break;
      const ra = find(re.a), rb = find(re.b);
      if(ra === rb) continue;
      const pk = ra < rb ? ra * N + rb : rb * N + ra; if(doneRel.has(pk)) continue; doneRel.add(pk);
      const A = places(ra, RS_PL); if(A === null || broke) continue;
      const B = places(rb, A.length === 0 ? RS_PL : Math.floor(RP_PAIRS / A.length)); if(B === null || broke) continue;
      const vote = new Map(); let n = 0;
      for(const PA of A){
        for(const PB of B){
          if(!fits(PA, PB) || !supported([PA, PB], 1)) continue;
          if(broke) break;
          n++;
          const mine = new Map();
          for(const R of [PA, PB]) for(const t of R.t) for(const { e, o } of adjE[t]) if(e.state === 0) mine.set(e, R.m.has(o) ? 2 : 1);
          if(n === 1) for(const [e, v] of mine) vote.set(e, v);
          else for(const [e, v] of vote) if(mine.get(e) !== v) vote.delete(e);
        }
        if(broke || work > RS_WORK){ broke = true; break; }
      }
      if(broke) break;
      if(n === 0){ why = 'rel-shape'; markAt(why, members.get(ra).concat(members.get(rb))); return null; }
      for(const [e, v] of vote){
        if(e.state !== 0) continue;
        if(v === 2){ if(find(e.a) === find(e.b)) continue; e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'rel-shape' }); }
        else { e.state = 1; out.push({ e, value: 'wall', rule: 'rel-shape' }); }
      }
      if(out.length > 0) return out;
    }
    return out;
  }
  function relStep(need, capOf, dmap, part){                 // v134: part 'bounds' (the sizes, no decision) | 'walls' (from the bounds of this pass) | both
"""), 'step')
    src = rep(src, "if(rpOn && !inProbe && !searchLite){ const rp = relPlaceStep(need, capOf, dmap); if(rp === null){ failWhy = why; return null; } if(rp.length > 0) return rp; }   // v174\n",
              "if(rpOn && !inProbe && !searchLite){ const rp = relPlaceStep(need, capOf, dmap); if(rp === null){ failWhy = why; return null; } if(rp.length > 0) return rp; }   // v174\n"
              + ind + "          if(rsOn && !inProbe && !searchLite){ const rp = relShapeStep(need, capOf, dmap); if(rp === null){ failWhy = why; return null; } if(rp.length > 0) return rp; }   // v175\n", 'call')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
