const fs = require('fs'), path = require('path'), root = '/home/user/Glimmith-Solver/dev';
const S = require(process.env.GLIMMITH_CORE || (root + '/reference/solver-core.v146.js')), L = require(root + '/fuzzlib.js');
const ix = JSON.parse(fs.readFileSync(root + '/game_puzzles_converted/index.json', 'utf8')).puzzles.filter(p => p.kind === 'game' && p.inCampaign);
const M = x => new Map(x || []), bs = {};
for(const rec of ix){
  const j = JSON.parse(fs.readFileSync(path.join(root, 'game_puzzles_converted', rec.file), 'utf8')).puzzles[0], st = j.state, p = st.puzzle;
  const P = { w: p.w, h: p.h, active: p.active, walls: M(p.walls), roses: M(p.roses), polyominoes: M(p.polyominoes), areaNumbers: M(p.areaNumbers), palisades: M(p.palisades), compasses: M(p.compasses), watchtowers: M(p.watchtowers) };
  const ctx = S.buildSolverContext(P, st.shapeBank || [], st.sizeRules, null, st.banShapes || []);
  const t1 = Date.now();
  for(const ev of S.deduceSolve(p.w, p.h, ctx, L.collectSpecialEdges(P.walls), { testMs: 0, stopScan: () => true, noScan: true, blockStats: bs })){
    if(ev.type === 'stage' || ev.type === 'solution' || ev.type === 'impossible-early' || Date.now() - t1 > 8000) break;
  }
}
fs.writeFileSync(process.argv[2], JSON.stringify(bs, null, 1)); console.log(Object.keys(bs).length, 'blocks');
