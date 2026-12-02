// pagepath.js: the page the tests use by default = the newest glimmith_solver_V1.<minor>[.<patch>].html at the top of the repository
// (V1.0.66 < V1.1 < V1.1.1 < V1.2; glimmith_solver_V1.html, the old stable V1, is never picked).
// Only the newest page is kept in the repository (git history has the others), so the tests never name a version.
'use strict';
const fs = require('fs'), path = require('path');
const top = path.join(__dirname, '..');
module.exports = function latestPage(){
  let best = null, bestV = null;
  for(const f of fs.readdirSync(top)){
    const m = f.match(/^glimmith_solver_V1\.(\d+)(?:\.(\d+))?\.html$/); if(!m) continue;
    const v = [+m[1], m[2] != null ? +m[2] : 0];
    if(!bestV || v[0] > bestV[0] || (v[0] === bestV[0] && v[1] > bestV[1])){ bestV = v; best = f; }
  }
  if(!best) throw new Error('no glimmith_solver_V1.x page at the top of the repository');
  return path.join(top, best);
};
