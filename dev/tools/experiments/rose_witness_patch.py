#!/usr/bin/env python3
"""EXPERIMENT, not in the page: rose-cover by witnesses. When listing every way goes over budget (the ways multiply), search for single
ways instead: find one way W; for every pair of groups together in W, search a way with them apart (none, search complete = one piece,
a far join); for every pair never seen together, search a way with them together (none = never together). Every way found marks its pairs.
Apply after rose_geo_patch.py. opts.roseWitness false = off; opts.roseWitnessNodes per search (20000), opts.roseWitnessMs per call (1500).
Usage: python3 rose_witness_patch.py <core.js> <out.js>"""
import sys
src=open(sys.argv[1]).read()
def rep(old,new):
    global src
    assert src.count(old)==1,(src.count(old),old[:80]); src=src.replace(old,new)
rep("""      if(over){ cOver[c] = 1; anyOver = true; continue; }""","""      if(over && opts.roseWitness !== false){ const r = rwCluster(c); if(r === null){ why = 'rose-cover'; used.fill(0); return null; } if(r){ cWays[c] = -1; rwRes.set(c, r); continue; } }
      if(over){ cOver[c] = 1; anyOver = true; continue; }""")
rep("""    used.fill(0);
    if(anyOver) rcvOverG = G;""","""    used.fill(0);
    for(const [c, r] of rwRes){ for(const [i, j] of r.sep) together[i][j] = together[j][i] = 0; for(let i = 0; i < G; i++) for(let j = 0; j < G; j++) if(comp[i] === c && comp[j] === c){ together[i][j] = r.tog[i * G + j]; always[i][j] = r.alw[i * G + j] ? -1 : 0; } }
    if(anyOver) rcvOverG = G;""")
rep("""if(comp[i] === comp[j] && !cOver[comp[i]] && always[i][j] === cWays[comp[i]] && find(gs[i].rep) !== find(gs[j].rep))""",
    """if(comp[i] === comp[j] && !cOver[comp[i]] && always[i][j] === cWays[comp[i]] && i < j && find(gs[i].rep) !== find(gs[j].rep))""")
rep("""    // EXP: the groups that can share a piece fall into clusters""","""    // EXP witness search inside cluster c: one way with every pair in `sep` apart and every pair in `tog` together
    const rwRes = new Map(); let rwEnd = 0;
    function rwFind(c, sepA, sepB, togA, togB){
      const u = new Uint8Array(G); for(let i = 0; i < G; i++) u[i] = comp[i] === c ? 0 : 1;
      const sets = [], cur = []; let n = 0, ov = false;
      const R = () => {
        if(ov) return false; if(++n > (opts.roseWitnessNodes || 20000) || ((n & 255) === 0 && nowMs() > rwEnd)){ ov = true; return false; }
        let first = -1; for(let i = 0; i < G; i++) if(!u[i]){ first = i; break; }
        if(first < 0) return true;
        u[first] = 1; cur.length = 0; cur.push(first);
        const f = Gr(gs[first].mask); u[first] = 0; return f;
      };
      const Gr = mask => {
        if(ov) return false;
        if(mask === FULL){
          if(geo && !rgSetOk(cur)) return false;
          if(togA >= 0 && (cur.includes(togA) !== cur.includes(togB))) return false;
          const mine = cur.slice(); sets.push(mine);
          if(R()) return true;
          sets.pop(); cur.length = 0; for(const x of mine) cur.push(x); return false;
        }
        if(++n > (opts.roseWitnessNodes || 20000)){ ov = true; return false; }
        const need = FULL & ~mask, bit = need & -need;
        for(let j = 0; j < G; j++){
          if(u[j] || !(gs[j].mask & bit) || (gs[j].mask & mask)) continue;
          let ok = true; for(const x of cur) if(!can[x][j] || (sepA >= 0 && ((x === sepA && j === sepB) || (x === sepB && j === sepA)))){ ok = false; break; }
          if(!ok) continue;
          u[j] = 1; cur.push(j);
          if(Gr(mask | gs[j].mask)) return true;
          cur.pop(); u[j] = 0;
          if(ov) return false;
        }
        return false;
      };
      const f = R();
      return ov ? 'over' : f ? sets : false;
    }
    function rwCluster(c){
      rwEnd = nowMs() + (opts.roseWitnessMs || 1500);
      const tog = new Uint8Array(G * G), alw = new Uint8Array(G * G), sep = [];
      const mark = W => { for(const S of W) for(const x of S) for(const y of S) tog[x * G + y] = 1; };
      const W0 = rwFind(c, -1, -1, -1, -1);
      if(W0 === 'over') return false;
      if(W0 === false) return null;
      mark(W0);
      for(const S of W0) for(const a of S) for(const b of S){
        if(a >= b) continue;
        const W = rwFind(c, a, b, -1, -1);
        if(W === false) alw[a * G + b] = alw[b * G + a] = 1;
        else if(W !== 'over') mark(W);
      }
      for(let a = 0; a < G; a++) for(let b = a + 1; b < G; b++){
        if(comp[a] !== c || comp[b] !== c || tog[a * G + b] || !can[a][b]) continue;
        const W = rwFind(c, -1, -1, a, b);
        if(W === false) sep.push([a, b]);
        else if(W !== 'over') mark(W);
        else tog[a * G + b] = tog[b * G + a] = 1;        // unknown: keep it possible
      }
      if(globalThis.__rwStats) globalThis.__rwStats.push([G, W0.length, alw.reduce((s, x) => s + x, 0) / 2, sep.length]);
      return { tog, alw, sep };
    }
    // EXP: the groups that can share a piece fall into clusters""")
# joins for witness clusters: cWays = -1 and always = -1 marks
rep("""&& always[i][j] === cWays[comp[i]] && i < j""","""&& always[i][j] === cWays[comp[i]] && (cWays[comp[i]] !== 0) && i < j""")
open(sys.argv[2],'w').write(src)
