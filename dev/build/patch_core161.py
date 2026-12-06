#!/usr/bin/env python3
"""Core v161: rose-pass. rose-cover (v57) lists every way to split the rose groups into pieces that hold one rose of every type
(v156: two groups together in every way are one piece, rose-join). It knew nothing of narrow passages, so on a board of rooms joined
by narrow openings it listed thousands of ways that cannot happen, and ran out of its budget. The author's case (6 Dec 2026, base
game 1434): "the top area can only have 2 symbols for the new region and 4 singles which is 5 lines, which doesn't fit through the
opening".

A passage is a set C of tiles (a chain from the outline to the outline, at most 4 tiles, the fixed walls only) that cuts the board
into a part P and the rest. A piece that has tiles in P and tiles outside P and C goes through a tile of C, and a piece with a
tile of C holds it: two pieces never share a tile, so at most |C| pieces hold a tile of C or reach both sides. While it lists the
ways, rose-cover now counts for every passage the pieces of the way that do (a group's own tiles say which side it is on); a way
that puts more pieces through a passage than it has tiles is dropped as soon as the piece is complete. What is left gives the same
facts as before (never together: apart; always together: one piece, tag 'rose-join'), now under the reason 'rose-pass' when the
passages removed ways.

The passages come from the rose-cut search (v53), on the empty board with the fixed walls: every part next to a cut chain that holds
a rose, with a rose outside it too; for each part only the narrowest cut. Only cuts narrower than the number of pieces can matter.
opts.rosePass === false turns it off. Usage: python3 patch_core161.py <in.js> <out.js> [indent]"""
import sys

def rep(src, old, new, what, count=1):
    c = src.count(old)
    if c != count: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, "// ================= SOLVER CORE (pure, unit-tested separately; v160",
              "// ================= SOLVER CORE (pure, unit-tested separately; v161 = v160 + rose-pass (the ways of splitting the roses into pieces put at most n pieces through a passage n tiles wide); v160", 'banner')
    src = rep(src, "'area-sum', 'piece-sum', 'rose-join',", "'area-sum', 'piece-sum', 'rose-join', 'rose-pass',", 'tags')
    # the passages
    src = rep(src, ad("""  const roseCuts = [];                          // { C: [ids], into: [[edges from C[i] into P]] }   (static: empty board + fixed walls)
"""), ad("""  const roseCuts = [];                          // { C: [ids], into: [[edges from C[i] into P]] }   (static: empty board + fixed walls)
  const rosePass = [], rosePassKey = new Map();   // v161: { C: Uint8Array (tile in the cut), P: Uint8Array (tile in the part), n: |C| }
"""), 'rosePass')
    src = rep(src, ad("""  function rcSearch(isWall, visit, newOnly){"""), ad("""  function rcSearch(isWall, visit, newOnly, onParts){"""), 'rcSearch sig')
    src = rep(src, ad("""      if(restSize > 0) parts.push({ size: restSize, cnt: restCnt, rest: true });
"""), ad("""      if(restSize > 0) parts.push({ size: restSize, cnt: restCnt, rest: true });
      if(onParts && parts.length > 1) onParts(C, parts);           // v161
"""), 'onParts')
    src = rep(src, ad("""  if(rcOn){
    const factKeys = new Set(), pairKeys = new Set();
    rcSearch(e => e.fixed, (C, p, need) => {"""), ad("""  if(rcOn){
    const factKeys = new Set(), pairKeys = new Set();
    const nPieces = rcTotal.length ? Math.max(...rcTotal) : 0;
    const passHook = (opts.rosePass === false || K < 2) ? undefined : (C, parts) => {      // v161: the passages for rose-cover
      if(C.length >= nPieces) return;
      for(let p = 0; p < parts.length; p++){
        const pt = parts[p]; if(pt.rest) continue;
        const inside = pt.cnt.reduce((s, x) => s + x, 0); if(inside === 0) continue;
        let outside = 0; for(let b = 0; b < K; b++) outside += rcTotal[b] - pt.cnt[b];
        for(const c of C){ const m = roseMask[c]; if(m) for(let b = 0; b < K; b++) if(m & (1 << b)) outside--; }
        if(outside <= 0) continue;
        const P = new Uint8Array(N); let key = '';
        for(const id of activeIds) if(rcComp[id] === rcGen * 64 + p && rcInC[id] !== rcGen){ P[id] = 1; key += id + ','; }
        const old = rosePassKey.get(key);
        if(old !== undefined && rosePass[old].n <= C.length) continue;
        const CM = new Uint8Array(N); for(const c of C) CM[c] = 1;
        const pass = { C: CM, P, n: C.length };
        if(old !== undefined) rosePass[old] = pass; else { rosePassKey.set(key, rosePass.length); rosePass.push(pass); }
      }
    };
    rcSearch(e => e.fixed, (C, p, need) => {"""), 'passHook')
    # the static rcSearch call: pass the hook (the call ends with "    });\n  }\n  // dynamic part")
    src = rep(src, ad("""        if(!pairKeys.has(pk)){ pairKeys.add(pk); forbidden.push([C[i], C[j], 'rose-cut']); }
      }
    });
  }
  // dynamic part"""), ad("""        if(!pairKeys.has(pk)){ pairKeys.add(pk); forbidden.push([C[i], C[j], 'rose-cut']); }
      }
    }, false, passHook);
  }
  // dynamic part"""), 'static call')
    # rose-cover: count the passages
    src = rep(src, ad("""    const used = new Uint8Array(G), set = []; let ways = 0, nodes = 0, over = false;
    const budget = opts.roseCoverNodes || 30000;"""), ad("""    const used = new Uint8Array(G), set = []; let ways = 0, nodes = 0, over = false;
    const budget = opts.roseCoverNodes || 30000;
    // v161: per passage and group: 1 = has a tile in P, 2 = a tile outside P and C, 4 = a tile of C. A piece goes through the passage
    // when its groups together have 4, or 1 and 2. At most n pieces of a way go through a passage of n tiles.
    // Only the passages a piece of this listing can go through are kept, one for each way the groups sit on its sides (the narrowest).
    let NP = 0, pFlag = null, pN = null, pUse = new Int32Array(0);
    let passCut = 0;
    if(rosePass.length){
      const raw = Array.from({ length: G }, () => new Uint8Array(rosePass.length));
      for(let i = 0; i < G; i++){
        const mem = members.get(gs[i].rep) || [gs[i].rep];
        for(let q = 0; q < rosePass.length; q++){ const ps = rosePass[q]; let f = 0; for(const id of mem) f |= ps.C[id] ? 4 : ps.P[id] ? 1 : 2; raw[i][q] = f; }
      }
      const keep = new Map();
      for(let q = 0; q < rosePass.length; q++){
        let a = 0, b = 0, key = '';
        for(let i = 0; i < G; i++){ const f = raw[i][q]; if(f & 5) a = 1; if(f & 6) b = 1; key += f; }
        if(!a || !b) continue;
        const k = keep.get(key); if(k === undefined || rosePass[q].n < rosePass[k].n) keep.set(key, q);
      }
      const qs = [...keep.values()]; NP = qs.length;
      pFlag = Array.from({ length: G }, (_, i) => Uint8Array.from(qs, q => raw[i][q]));
      pN = Int32Array.from(qs, q => rosePass[q].n); pUse = new Int32Array(NP);
    }
    const passOk = S => {                               // adds the piece S to the counts; false (counts unchanged) when a passage is over
      for(let q = 0; q < NP; q++){
        let f = 0; for(const x of S) f |= pFlag[x][q];
        if((f & 4) || (f & 3) === 3){ if(pUse[q] + 1 > pN[q]){ for(let r = 0; r < q; r++){ let g = 0; for(const x of S) g |= pFlag[x][r]; if((g & 4) || (g & 3) === 3) pUse[r]--; } passCut++; return false; } pUse[q]++; }
      }
      return true;
    };
    const passDrop = S => { for(let q = 0; q < NP; q++){ let f = 0; for(const x of S) f |= pFlag[x][q]; if((f & 4) || (f & 3) === 3) pUse[q]--; } };
    // between two pieces: the groups left on one side only hold types unevenly; a type held m times there needs m pieces, and at most
    // as many pieces as the rarest type stay on that side, so the others go through: too many already = no way from here
    const pIn = new Int32Array(K), pOut = new Int32Array(K);
    const passRoom = () => {
      for(let q = 0; q < NP; q++){
        pIn.fill(0); pOut.fill(0);
        for(let i = 0; i < G; i++){
          if(used[i]) continue;
          const f = pFlag[i][q], m = gs[i].mask;
          const T = f === 1 ? pIn : f === 2 ? pOut : null; if(!T) continue;
          for(let b = 0; b < K; b++) if(m & (1 << b)) T[b]++;
        }
        let a1 = 0, z1 = Infinity, a2 = 0, z2 = Infinity;
        for(let b = 0; b < K; b++){ a1 = Math.max(a1, pIn[b]); z1 = Math.min(z1, pIn[b]); a2 = Math.max(a2, pOut[b]); z2 = Math.min(z2, pOut[b]); }
        if(pUse[q] + Math.max(a1 - z1, a2 - z2) > pN[q]){ passCut++; return false; }
      }
      return true;
    };
    const crossing = f => (f & 4) || (f & 3) === 3;
    const passAdd = (j, S) => {                         // a piece being built (S) takes group j: false when that already puts one piece too many through a passage
      for(let q = 0; q < NP; q++){
        if(pUse[q] < pN[q]) continue;
        let f = pFlag[j][q]; for(const x of S) f |= pFlag[x][q];
        if(crossing(f)){ passCut++; return false; }
      }
      return true;
    };
    // v161: groups nothing tells apart (same types, same open region, same possible partners, same side of every passage) can be
    // swapped in any way: each family of ways is listed once (a group is taken only after the groups like it with a lower number)
    const prevC = new Int32Array(G).fill(-1), csize = new Int32Array(G).fill(1), cls = new Int32Array(G);
    for(let i = 0; i < G; i++) cls[i] = i;
    if(opts.roseCoverSym !== false){
      const ck = new Map();
      for(let i = 0; i < G; i++){
        const k = gs[i].mask + '|' + reg[gs[i].tile] + '|' + can[i].join('') + (NP ? '|' + pFlag[i].join('') : '');
        const c = ck.get(k);
        if(c){ cls[i] = c.id; prevC[i] = c.last; c.last = i; csize[c.id]++; } else ck.set(k, { id: i, last: i });
      }
    }"""), 'pass counts')
    src = rep(src, ad("""    rec();
    if(over){ rcvOverG = G; return []; }
    if(ways === 0){ why = 'rose-cover'; return null; }"""), ad("""    rec();
    // v161: the listing is too long: one question per pair instead. Is there a way with these two together (else: apart), is there
    // a way with them apart (else: one piece)? Each question is a search for ONE way, which the passages make short; a way found
    // answers many questions at once. A question over its budget gives no fact.
    let pw = null;
    if(over && opts.rosePairs === true){                   // off unless asked: slow (tried on base-game 1434)
      const tog = Array.from({ length: G }, () => new Uint8Array(G)), sep = Array.from({ length: G }, () => new Uint8Array(G));
      const mate = new Int32Array(G).fill(-1); let ban = null, n2 = 0, lim2 = 0, out2 = false;
      const cur = [];
      const grow2 = (S, mask) => {
        if(out2) return false;
        if(mask === FULL){
          for(const x of S) if(mate[x] >= 0 && !S.includes(mate[x])) return false;
          if(NP && !passOk(S)) return false;
          cur.push(S.slice());
          if(rec2()) return true;
          cur.pop(); if(NP) passDrop(S);
          return false;
        }
        if(++n2 > lim2){ out2 = true; return false; }
        const need = FULL & ~mask, bit = need & -need;
        for(let j = 0; j < G; j++){
          if(used[j] || !(gs[j].mask & bit) || (gs[j].mask & mask)) continue;
          if(ban && ((ban[0] === j && S.includes(ban[1])) || (ban[1] === j && S.includes(ban[0])))) continue;
          let ok = true; for(const x of S) if(!can[x][j]){ ok = false; break; }
          if(!ok) continue;
          const m2 = mask | gs[j].mask;
          const mj = mate[j]; if(mj >= 0 && !S.includes(mj) && (used[mj] || (gs[mj].mask & m2))) continue;
          for(const x of S){ const m = mate[x]; if(m >= 0 && m !== j && !S.includes(m) && (gs[m].mask & gs[j].mask)){ ok = false; break; } }
          if(!ok || (NP && !passAdd(j, S))) continue;
          used[j] = 1; S.push(j);
          if(grow2(S, m2)) return true;
          S.pop(); used[j] = 0;
          if(out2) return false;
        }
        return false;
      };
      const rec2 = () => {
        if(out2) return false;
        if(++n2 > lim2){ out2 = true; return false; }
        let first = -1; for(let i = 0; i < G; i++) if(!used[i]){ first = i; break; }
        if(first < 0) return true;
        if(NP && !passRoom()) return false;
        used[first] = 1;
        if(grow2([first], gs[first].mask)) return true;
        used[first] = 0;
        return false;
      };
      let total = opts.rosePairNodes || 200000;
      const per = opts.rosePairEach || 20000;
      const ask = () => {                               // 'yes' (the way is recorded) | 'no' (no way at all) | 'over'
        if(total <= 0) return 'over';
        used.fill(0); pUse.fill(0); cur.length = 0; out2 = false; n2 = 0; lim2 = Math.min(per, total);
        const found = rec2(); total -= n2;
        if(out2) return 'over';
        if(!found) return 'no';
        const at = new Int32Array(G); cur.forEach((S, k) => { for(const x of S) at[x] = k; });
        for(let x = 0; x < G; x++) for(let y = 0; y < G; y++) if(x !== y){ if(at[x] === at[y]) tog[x][y] = 1; else sep[x][y] = 1; }
        return 'yes';
      };
      const r0 = ask();
      if(r0 === 'no'){ why = NP ? 'rose-pass' : 'rose-cover'; return null; }
      if(r0 === 'yes'){
        pw = { apart: new Set(), join: new Set() };
        for(let i = 0; i < G && total > 0; i++) for(let j = i + 1; j < G && total > 0; j++){
          if(!can[i][j] || tog[i][j]) continue;
          mate[i] = j; mate[j] = i; const r = ask(); mate[i] = mate[j] = -1;
          if(r === 'no') pw.apart.add(i * G + j);
        }
        for(let i = 0; i < G && total > 0; i++) for(let j = i + 1; j < G && total > 0; j++){
          if(!tog[i][j] || sep[i][j]) continue;
          ban = [i, j]; const r = ask(); ban = null;
          if(r === 'no') pw.join.add(i * G + j);
        }
      }
      used.fill(0); pUse.fill(0);
    }
    if(over && !pw){ rcvOverG = G; return []; }
    if(!pw && ways === 0){ why = 'rose-cover'; return null; }"""), 'pair mode')
    src = rep(src, ad("""        if(used[j] || !(gs[j].mask & bit) || (gs[j].mask & mask)) continue;
        let ok = true; for(const x of set)"""),
              ad("""        if(used[j] || !(gs[j].mask & bit) || (gs[j].mask & mask)) continue;
        if(prevC[j] >= 0 && !used[prevC[j]]) continue;  // v161: the groups like it with a lower number first
        let ok = true; for(const x of set)"""), 'sym skip')
    src = rep(src, ad("""    let added = false;
    for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++){
      if(together[i][j]) continue;"""), ad("""    let added = false;
    const togC = new Set();                            // v161: classes together in some way (any two of their groups can be swapped in)
    for(let i = 0; i < G; i++) for(let j = 0; j < G; j++) if(together[i][j]) togC.add(cls[i] * G + cls[j]);
    for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++){
      if(pw ? !pw.apart.has(i * G + j) : (together[i][j] || togC.has(cls[i] * G + cls[j]))) continue;"""), 'class together')
    src = rep(src, ad("""      try { for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++) if(always[i][j] === ways && find(gs[i].rep) !== find(gs[j].rep)){"""),
              ad("""      try { for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++) if((pw ? pw.join.has(i * G + j) : (always[i][j] === ways && csize[cls[i]] === 1 && csize[cls[j]] === 1)) && find(gs[i].rep) !== find(gs[j].rep)){"""), 'always singles')
    src = rep(src, ad("""    const rec = () => {
      if(over) return; if(++nodes > budget){ over = true; return; }
      let first = -1; for(let i = 0; i < G; i++) if(!used[i]){ first = i; break; }
      if(first < 0){"""), ad("""    const rec = () => {
      if(over) return; if(++nodes > budget){ over = true; return; }
      let first = -1; for(let i = 0; i < G; i++) if(!used[i]){ first = i; break; }
      if(first >= 0 && NP && !passRoom()) return;     // v161
      if(first < 0){"""), 'rec room')
    src = rep(src, ad("""        const mine = set.slice();
        const before = ways; done.push(mine); rec(); done.pop(); set.length = 0; for(const x of mine) set.push(x);"""), ad("""        const mine = set.slice();
        if(NP && !passOk(mine)) return;                 // v161: a passage would hold more pieces than it has tiles
        const before = ways; done.push(mine); rec(); done.pop(); set.length = 0; for(const x of mine) set.push(x);
        if(NP) passDrop(mine);"""), 'pass check')
    src = rep(src, ad("""        let ok = true; for(const x of set) if(!can[x][j]){ ok = false; break; }
        if(!ok) continue;"""), ad("""        let ok = true; for(const x of set) if(!can[x][j]){ ok = false; break; }
        if(!ok || (NP && !passAdd(j, set))) continue;    // v161"""), 'partial check')
    src = rep(src, ad("""      forbidden.push([a.tile, b.tile, 'rose-cover']); added = true;"""),
              ad("""      forbidden.push([a.tile, b.tile, passCut ? 'rose-pass' : 'rose-cover']); added = true;"""), 'apart tag')
    src = rep(src, ad("""      factTag = 'rose-join';
      try { for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++) if("""), ad("""      factTag = passCut ? 'rose-pass' : 'rose-join';
      try { for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++) if("""), 'join tag')
    src = rep(src, ad("""      if(out.again) for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'rose-join' }); }"""),
              ad("""      if(out.again) for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: passCut ? 'rose-pass' : 'rose-join' }); }"""), 'link tag')
    return src

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf8').read()
    open(sys.argv[2], 'w', encoding='utf8').write(patch(src, sys.argv[3] if len(sys.argv) > 3 else '')); print('ok', sys.argv[2])
