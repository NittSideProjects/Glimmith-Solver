// EXPERIMENT tool: node dev/tools/experiments/far_probe_check.js <puzzle.json> [seconds]. Needs a puzzle with its solution; prints the far pairs
// (rose groups in one piece of the solution, apart where logic stops) and whether assuming them apart contradicts.
// which far joins of the solution could a "far probe" (assume apart, propagate) prove at the point where logic stops?
const P='/home/user/Glimmith-Solver/dev/';
const LP=require(P+'loadpz.js'), L=require(P+'fuzzlib.js'), S=L.S;
const Q=LP.load(process.argv[2]); const lim=+process.argv[3]||20;
const ctx=S.buildSolverContext(Q.puzzle,Q.bank,Q.rules,null,Q.ban);
const sp=L.collectSpecialEdges(Q.puzzle.walls), W=Q.puzzle.w, H=Q.puzzle.h;
function run(extra, stopAtStage, ms){
  const t0=Date.now(); const ded=[], facts=[]; let end='?';
  for(const ev of S.deduceSolve(W,H,ctx,sp,Object.assign({stopScan:()=>Date.now()-t0>ms, deadline: performance.now()+ms},extra))){
    if(!ev) continue;
    if(ev.type==='deduce') ded.push([ev.spot.key, ev.value]);
    else if(ev.type==='fact' && ev.kind==='join') facts.push([ev.a.x??ev.a[0], ev.a.y??ev.a[1], ev.b.x??ev.b[0], ev.b.y??ev.b[1]]);
    else if(ev.type==='stage'){ end='stage'; if(stopAtStage) break; }
    else if(['solution','none','impossible','done','timeout','unique','multiple','nosolution'].includes(ev.type)){ end=ev.type; if(ev.type!=='solution') break; else break; }
    if(Date.now()-t0>ms+2000){ end='limit'; break; }
  }
  return { ded, facts, end, ms: Date.now()-t0 };
}
const base=run({}, true, 60000);
console.log('base', base.end, 'decided', base.ded.length, 'facts', base.facts.length, base.ms+'ms', JSON.stringify(base.facts[0]));
// solution pieces
const sol=Q.sol; const id=(c,r)=>r*W+c; const par=[...Array(W*H).keys()]; const f=x=>par[x]===x?x:(par[x]=f(par[x]));
const act=(c,r)=>Q.puzzle.active[r][c];
for(let r=0;r<H;r++)for(let c=0;c<W;c++){ if(!act(c,r)) continue; if(c+1<W&&act(c+1,r)&&!sol.has(`v:${c},${r}`))par[f(id(c,r))]=f(id(c+1,r)); if(r+1<H&&act(c,r+1)&&!sol.has(`h:${c},${r}`))par[f(id(c,r))]=f(id(c,r+1)); }
// stage groups
const gp=[...Array(W*H).keys()]; const g=x=>gp[x]===x?x:(gp[x]=g(gp[x]));
for(const [k,v] of base.ded){ if(v!=='same') continue; const m=k.match(/^([vh]):(\d+),(\d+)$/); const c=+m[2], r=+m[3]; const a=id(c,r), b=m[1]==='v'?id(c+1,r):id(c,r+1); gp[g(a)]=g(b); }
for(const [x1,y1,x2,y2] of base.facts) gp[g(id(x1,y1))]=g(id(x2,y2));
const roses=[...Q.puzzle.roses.keys()].map(k=>k.split(',').map(Number));
const reps=new Map(); for(const [c,r] of roses){ const k=g(id(c,r)); if(!reps.has(k)) reps.set(k,[c,r]); }
const R=[...reps.entries()];
const cand=[]; for(let i=0;i<R.length;i++) for(let j=i+1;j<R.length;j++){ const [ci,ri]=R[i][1],[cj,rj]=R[j][1]; if(f(id(ci,ri))===f(id(cj,rj))) cand.push([ci,ri,cj,rj]); }
console.log('rose groups at stage', R.length, 'far pairs together in the solution', cand.length);
let proved=0;
for(const pr of cand){
  const r=run({ preAssume: base.ded, preJoin: base.facts, preApart: [pr] }, true, lim*1000);
  const ok = r.end!=='stage' && r.end!=='limit' && r.end!=='solution';
  if(ok) proved++;
  console.log(JSON.stringify(pr), r.end, r.ms+'ms', 'decided', r.ded.length);
}
console.log('proved by a far probe', proved, 'of', cand.length);
