// ================= SOLVER CORE (pure, unit-tested separately; v175 (V1.1.40) = v174 + the pieces on both sides of a wall that compares sizes, without Boxy (rel-shape); v174 (V1.1.39) = v173 + the rectangles on both sides of a wall that compares sizes (rel-place); v173 (V1.1.38) = v172 + a compass that already has its number on one side walls off that side (cmp-full); v172 (V1.1.37) = v171 + a tiling held back for the edge steps is announced at once ('held'); v171 (V1.1.33) = v170 + find all: every tiling of the final search given at once; v170 (V1.1.32) = v169 + the wall ends on each border of an area of at most two pieces (region-ends); v169 (V1.1.31) = v168 + two (or three) colours in each area closed in by walls (region-colour); v168 (V1.1.29) = v167 + the wall budget of each area closed in by walls (region-budget); v167 (V1.1.27) = v166 + a finished piece has its own shape in the shape domains (Mingle Shape), any size; v166 (V1.1.26) = v165 + Mismatch compares finished pieces of any size; v165 (V1.1.25) = v164 + Make unique: rose adds, ties go to the version closest to the known solutions; v164 (V1.1.24) = v163 + Make unique: every known solution a target, the most central first; v163 (V1.1.23) = v162 + Make unique (makeUnique: versions of a puzzle with exactly one solution); v162 (V1.1.22) = v160 + two pieces: the two-piece DP in the final search (not the deduction), the Match orientation probe in the deduction (match-iso); v160 (V1.1.21) = v159 + edge steps without the scan (the search path under case splits, the clue slice early, no second search per edge, the edge slice before the Match SAT search, the probes near each step); v159 (V1.1.20) = v158 + edge steps (opts.edgeSteps: the final search decides one edge per step, then the rules again); v158 (V1.1.19) = v156 again (v157, the asked edge of V1.1.18, taken out); v157 (V1.1.18) = v156 + the asked edge; v156 (V1.1.17) = v155 + rose-join (rose groups together in every way of splitting the roses are one piece); v155 (V1.1.16) = v154 + the Gemini orientation probe (every orientation case of a Gemini pair tried during deduction; gemini-line and gemini-anchor off) + piece sizes from the board's area (exact count: known sizes leave the rest to the other pieces); v154 (V1.1.15) = v153 + Loopy and Bricky together (a corner has no wall or two: the four colours around it never alternate); v153 (V1.1.14) = v152 + two-piece sizes (two pieces: the walls that compare sizes pin them); v152 (V1.1.13) = v151 + two sizes (two pieces and an inequality wall: bigger sides one piece, smaller sides the other); v151 (V1.1.12) = v150 + apart cover (the tiles outside a piece hold one of every pair known apart); v150 (V1.1.11) = v149 + a cold scan (nothing proved yet) stops after 12 time-outs in a row; v149 (V1.1.10) = v148 + half-turn (two congruent pieces filling a rectangle are turned copies); v148 (V1.1.9) = v147 + the scan's time cap counts from its last decision; v147 (V1.1.2) = v146 + each exhaustive search slice announced ({ type: 'search', on }); v146 (V1.1.1) = v145 + far joins last (held back in a pass until nothing else applies; pair probes after the edge by edge scan); v145 (V1.0.66) = v144 + delta-place (placements across Delta walls named apart), no Heterogeneous corner step, the Solitude count reason split in two; v144 (V1.0.65) = v143 with the author's reason texts (WHY_TEXT), and without the min-grow reason (never a failure); v143 (V1.0.62) = v142 - reason texts no user can see, the Gemini line step always named for Gemini; v142 (V1.0.61) = v141 + Loopy's two colours take the palisades in (loo-pal); v141 (V1.0.60) = v140 + forced growth and reach name the clue that raised the minimum; v140 = v139 + the reach cap for every group where a maximum is read; v139 = v138 + roses give a group a minimum size by distance; v138 = v137 + a compass group's minimum counts the tiles it already has; v137 = v136 + the clue size table (palisade / compass size bounds per tile, read by pieceInfo and Match); v136 = v135 + compass maximums on every puzzle, Match takes every tile's size range; v135 (V1.0.59) = v134 - pal-pair, stamp-pair and the shape-fit walls; v134 (V1.0.57) = v133 + the propagation steps run in the author's order; v133 (V1.0.56) = v132 + the probes try the most promising edges first; v132 (V1.0.55) = v131 + the reach cap of size-comparing walls uses the group-size check; v131 (V1.0.54) = v130 + reach does not walk into a group that would make the piece too big; v130 (V1.0.53) = v129 + Show cases rings the smallest closed-in area of a wrong size, whole; v129 (V1.0.50) = v128 - matchCover, reachCompass; v128 (V1.0.49) = v127 - seven steps the base game never needs (areaColourReach, boxAfterRel, boxAllProbe, compassCap, reachParts, splitGrow, mingleConnect); v127 (V1.0.48) = v126 + the compass tile probes share one time budget per solve; v126 (V1.0.47) = v125 + the shape key of a finished group is cached, the reach cap and the label-join stay out of the final search; v125 (V1.0.46) = v124 + the compass budget counts the tiles that join a split group; v124 (V1.0.45) = v123 + the tile-size changed flag is rolled back with a trial; v123 (V1.0.44) = v122 + a SAT final search for Match; v122 (V1.0.43) = v121 + known-different walls first, two area numbers in one closed-in area; v121 (V1.0.37) = v120 + far joins only between groups that do not touch; v120 (V1.0.36) = v119 + the page gets the nested-pass fix of v105; v119 (V1.0.35) = v118 + Wally: the dead-end budget per wall; v118 (V1.0.34) = v117 without the Size Separation relation of v115 (step 3 dropped); v117 (V1.0.33) = v116 + the box per tile cuts the placements; v116 (V1.0.33) = v115 + Gemini shares the shape list across its walls; v115 (V1.0.33) = v114 + Size Separation walls as size relations; v114 (V1.0.31) = v113 + the shared step of every rule tag (RULE_FAMILY); v113 (V1.0.31) = v112 + one corner-pattern checker (Bricky / Loopy); v112 (V1.0.31) = v111 + a box per tile (tBx); v111 (V1.0.31) = v110 + one forced-growth step (growNeed); v110 (V1.0.30) = v109 + one count step for the closed-in areas (areaCountStep); v109 (V1.0.29) = v108 with one shared placement decision (placeDecide); v108 (V1.0.28) = v107 + tile shapes (the shapes a tile's piece is known not to be); v107 (V1.0.27) = v106 with size sets up to 15 and Non-boxy as a Minimum of 3 written once; v106 (V1.0.26) = v105 + tile size sets (the exact sizes a tile's piece can have, holes included); v105 (V1.0.25) = v104 + tile sizes (every tile keeps the size range of its piece); v104 (V1.0.24) = v103 + piece count (fewest .. most pieces, shared by every rule); v103 (V1.0.20) = v102 + more checks say where they fail (markAt); v102 (V1.0.19) = v101 + opts.explain (the cases behind a proof by contradiction); v101 (V1.0.18) = v100 + reach cap (a group on a size wall has at most the tiles it can reach); v100 (V1.0.17) = v99 without the experimental guess layer (sketch, guessLayer, jointTest); v99 (V1.0.9) = v98 + same-piece links at once, facts in order; v98 (V1.0.6) = v97 + label-join; v97 (V1.0.5) = v96 + gemini-anchor; v96 (V1.0.3) = v95 + wally-ends; v95 (V1.0.2) = v94 + propagation steps fastest first; v94 (V1.0.1) = v93 + wally-line; v93 = v92 + fact events; v92 = v91 + clue grouping; v91 = v90 + Wally counts the outline (no T tetromino); v90 = v89 + Links / Heterogeneous (custom rules); v89 = v88 + Wally (custom rule); v88 = v87 + cross-mark / tight-space pair probes; v87 = v86 + cross / pair probes; v86 = v85 + boxy-place after area-rel; v85 = v84 + boxy-place locks / whole sets; v84 = v83 + match-hole; v83 = v82 + match-anchor (palisades, area numbers); v82 = v78 + match-compass (v79-v81 parked); v78 = v77 + two-piece DP; v77 = v76 + area-join; v76 = v75 + gemini copy; v75 = v74 + place-probe; v74 = v73 + match-cover sees plain walls; v73 = v72 + box-shapes / box-all; v72 = v71 + closed pieces for size separation; v71 = v70 + scan time-out run; v70 = v69 + match-cover; v69 = v68 + compass half-board cap; v68 = v67 + palisade dead ends in reach; v67 = v66 + compass strip count; v66 = v65 + region-merge; v65 = v64 + exact compass minimum, minimums fill the board; v64 = v63 + gemini-place; v63 = v62 + hall cache, size 7; v62 = v61 + size count; v61 = v60 + cmp-box; v60 = v59 + mismatch-hall; v59 = v58 + box-hall; v58 = v57 + region labels; v57 = v56 + rose-cover; v56 = v55 + diff-small; v55 = v54 + diff-clash / closed-size; v54 = v53 + cmp-budget; v53 = v52 + rose-cut; v52 = v50 + mingle-area-pocket / place / connect; kept byte-identical to solver-core.js) =================

// ---- shape symmetry helpers ----

function normalizeCells(cells){
  const minX = Math.min(...cells.map(p => p[0]));
  const minY = Math.min(...cells.map(p => p[1]));
  return cells.map(([x,y]) => [x-minX, y-minY]);
}

function cellsKey(cells){
  return cells.map(([x,y]) => `${x},${y}`).sort().join('|');
}

const TRANSFORMS = [
  ([x,y]) => [x,y],
  ([x,y]) => [-y,x],
  ([x,y]) => [-x,-y],
  ([x,y]) => [y,-x],
  ([x,y]) => [-x,y],
  ([x,y]) => [y,x],
  ([x,y]) => [x,-y],
  ([x,y]) => [-y,-x],
];

// all distinct orientations (rotations + reflections) of a shape, normalized to (0,0)-anchored bounding box
function shapeOrientations(cells){
  const seen = new Map();
  for(const t of TRANSFORMS){
    const transformed = normalizeCells(cells.map(t));
    const key = cellsKey(transformed);
    if(!seen.has(key)) seen.set(key, transformed);
  }
  return [...seen.values()];
}

// a single canonical key identifying the shape's equivalence class under rotation/reflection
function canonicalShapeKey(cells){
  const keys = TRANSFORMS.map(t => cellsKey(normalizeCells(cells.map(t))));
  keys.sort();
  return keys[0];
}

// ---- on-demand candidate generation ----
//
// Rather than pre-enumerating every possible piece placement across the whole board
// (which can explode combinatorially for free-form shapes with a large size rule, even
// though the actual grid/walls would reject almost all of them), candidates are generated
// only for the one cell the search is currently trying to cover, scoped to the cells that
// are still free at that point in the search. Most branches die quickly once walls or
// already-placed pieces shrink the remaining region, so the search naturally avoids ever
// materializing the vast majority of "in principle possible" shapes.

// Redelmeier-style enumeration: every connected cell-set of exactly `size` that contains
// every cell in `initialCells` (which must already be mutually connected to each other),
// using only cells accepted by isValidCell and edges accepted by edgeAllowed. Binary
// include/exclude branching on the frontier (with a persisted exclusion set) means each
// connected region is generated exactly once, with no duplicates.
// mustContain (optional, 'c,r' key): only regions that include that cell are produced. Growth is pruned as soon as the
// cell can no longer be reached with the cells still to be added, so this stays cheap even when most regions miss it.
function* enumerateConnectedSubsetsFrom(initialCells, size, isValidCell, edgeAllowed, tick, mustContain, partialOk){
  for(const cell of initialCells){ if(!isValidCell(cell[0], cell[1])) return; }
  if(initialCells.length > size) return;
  if(partialOk && !partialOk(initialCells, size)) return;
  const mustKey = mustContain || null;

  function neighborsOf([c,r]){ return [[c+1,r],[c-1,r],[c,r+1],[c,r-1]]; }
  function key([c,r]){ return c+','+r; }

  function checkNoWraparoundBlock(cellsList, cellsSet){
    // The growth path only guarantees connectivity via SOME allowed edge; it says nothing
    // about other pairs of cells that end up geometrically adjacent in the finished shape
    // (e.g. a square whose growth path went around three sides can still "wrap around" a
    // wall blocking the fourth side). Reject any candidate with two adjacent cells that
    // have a blocked edge between them, regardless of which edges were used to connect it.
    for(const [c,r] of cellsList){
      const rk = key([c+1,r]);
      if(cellsSet.has(rk) && !edgeAllowed(c,r,c+1,r)) return false;
      const dk = key([c,r+1]);
      if(cellsSet.has(dk) && !edgeAllowed(c,r,c,r+1)) return false;
    }
    return true;
  }

  if(initialCells.length === size){
    const cellsSet = new Set(initialCells.map(key));
    if(mustKey && !cellsSet.has(mustKey)) return;
    if(checkNoWraparoundBlock(initialCells, cellsSet)) yield initialCells.slice();
    return;
  }

  // can the required cell still be reached by adding at most `budget` more cells (never through excluded cells)?
  function canReach(cellsSet, excludedSet, budget){
    let layer = Array.from(cellsSet);
    const seen = new Set(layer);
    for(let d = 1; d <= budget; d++){
      const next = [];
      for(const k of layer){
        const [c,r] = k.split(',').map(Number);
        for(const [nc,nr] of [[c+1,r],[c-1,r],[c,r+1],[c,r-1]]){
          const nk = nc+','+nr;
          if(seen.has(nk) || excludedSet.has(nk)) continue;
          if(!isValidCell(nc,nr) || !edgeAllowed(c,r,nc,nr)) continue;
          if(nk === mustKey) return true;
          seen.add(nk); next.push(nk);
        }
      }
      if(next.length === 0) return false;
      layer = next;
    }
    return false;
  }

  function discoverNewNeighbors(cell, cellsSet, frontierSet, excludedSet){
    const found = [];
    for(const nb of neighborsOf(cell)){
      if(!isValidCell(nb[0], nb[1])) continue;
      if(!edgeAllowed(cell[0], cell[1], nb[0], nb[1])) continue;
      const k = key(nb);
      if(cellsSet.has(k) || frontierSet.has(k) || excludedSet.has(k)) continue;
      found.push(nb);
    }
    return found;
  }

  function* recurse(cellsList, cellsSet, frontierList, frontierSet, excludedSet){
    if(tick) tick();
    if(mustKey && !cellsSet.has(mustKey) && !canReach(cellsSet, excludedSet, size - cellsList.length)) return;
    if(partialOk && !partialOk(cellsList, size, k => excludedSet.has(k))) return;
    if(cellsList.length === size){
      if(mustKey && !cellsSet.has(mustKey)) return;
      if(checkNoWraparoundBlock(cellsList, cellsSet)) yield cellsList.slice();
      return;
    }
    if(frontierList.length === 0) return;
    const c = frontierList[0];
    const ck = key(c);
    const restList = frontierList.slice(1);
    const restSet = new Set(frontierSet); restSet.delete(ck);

    const newCellsList = cellsList.concat([c]);
    const newCellsSet = new Set(cellsSet); newCellsSet.add(ck);
    const newFound = discoverNewNeighbors(c, newCellsSet, restSet, excludedSet);
    const newFrontierList = restList.concat(newFound);
    const newFrontierSet = new Set(restSet);
    for(const nf of newFound) newFrontierSet.add(key(nf));
    yield* recurse(newCellsList, newCellsSet, newFrontierList, newFrontierSet, excludedSet);

    const newExcludedSet = new Set(excludedSet); newExcludedSet.add(ck);
    yield* recurse(cellsList, cellsSet, restList, restSet, newExcludedSet);
  }

  const cellsSet = new Set(initialCells.map(key));
  const frontierSet = new Set();
  const frontierList = [];
  for(const cell of initialCells){
    for(const nb of discoverNewNeighbors(cell, cellsSet, frontierSet, new Set())){
      const k = key(nb);
      if(!frontierSet.has(k)){ frontierSet.add(k); frontierList.push(nb); }
    }
  }
  yield* recurse(initialCells.slice(), cellsSet, frontierList, frontierSet, new Set());
}

function* enumerateConnectedSubsetsContaining(seed, size, isValidCell, edgeAllowed, tick, partialOk){
  yield* enumerateConnectedSubsetsFrom([seed], size, isValidCell, edgeAllowed, tick, null, partialOk);
}

// ---- must-link support (used by the deduction solver) ----
//
// A 'link' says two adjacent cells are in the SAME piece. Links are transitive, so they form groups of cells
// that must always travel together. ctx.linkRep maps a cell key to its group's representative key and
// ctx.linkMembers maps a representative to the group's cells (cells with no link are not in either map).
// This enumerator is enumerateConnectedSubsetsFrom with whole groups as the unit of growth: a group is either
// entirely in a region or entirely out of it, so no region that splits a group is ever generated (rather than
// being generated and filtered). A group heavier than `size` can never be added, which makes the weight prune
// below exact (unlike pruning on the frontier size, see HANDOFF section 8).
function* enumerateLinkedRegions(initialCells, size, isValidCell, edgeAllowed, ctx, tick, mustContain, partialOk){
  const mustKey = mustContain || null;
  const key = (c,r) => c+','+r;
  const repOf = k => ctx.linkRep.get(k) || k;
  const cellCache = new Map();
  function membersOf(rep){
    let m = cellCache.get(rep);
    if(!m){
      m = ctx.linkMembers.get(rep);
      if(!m){ const [c,r] = rep.split(',').map(Number); m = [[c,r]]; }
      cellCache.set(rep, m);
    }
    return m;
  }
  function usable(rep){ for(const [c,r] of membersOf(rep)) if(!isValidCell(c,r)) return false; return true; }
  function neighborsOfRep(rep){
    const out = [];
    for(const [c,r] of membersOf(rep)){
      for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nc = c+dc, nr = r+dr;
        if(!isValidCell(nc,nr)) continue;
        if(!edgeAllowed(c,r,nc,nr)) continue;
        const nrep = repOf(key(nc,nr));
        if(nrep === rep || out.indexOf(nrep) >= 0) continue;
        out.push(nrep);
      }
    }
    return out;
  }
  function cellsOf(reps){
    const cells = [];
    for(const rep of reps) for(const cell of membersOf(rep)) cells.push([cell[0], cell[1]]);
    return cells;
  }
  function noWraparound(cells){
    const set = new Set(cells.map(([c,r]) => key(c,r)));
    for(const [c,r] of cells){
      if(set.has(key(c+1,r)) && !edgeAllowed(c,r,c+1,r)) return false;
      if(set.has(key(c,r+1)) && !edgeAllowed(c,r,c,r+1)) return false;
    }
    return true;
  }

  const initReps = [];
  for(const [c,r] of initialCells){
    const rep = repOf(key(c,r));
    if(initReps.indexOf(rep) < 0) initReps.push(rep);
  }
  let weight0 = 0;
  for(const rep of initReps){ if(!usable(rep)) return; weight0 += membersOf(rep).length; }
  if(weight0 > size) return;

  // can the required cell still be reached? (lower bound: at least one new cell per hop; never through excluded groups)
  function canReach(inc, excluded, budget){
    const seen = new Set();
    let layer = [];
    for(const rep of inc) for(const [c,r] of membersOf(rep)){ const k = key(c,r); seen.add(k); layer.push(k); }
    if(seen.has(mustKey)) return true;
    for(let d = 1; d <= budget; d++){
      const next = [];
      for(const k of layer){
        const [c,r] = k.split(',').map(Number);
        for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const nc = c+dc, nr = r+dr, nk = key(nc,nr);
          if(seen.has(nk)) continue;
          if(!isValidCell(nc,nr) || !edgeAllowed(c,r,nc,nr) || excluded.has(repOf(nk))) continue;
          if(nk === mustKey) return true;
          seen.add(nk); next.push(nk);
        }
      }
      if(next.length === 0) return false;
      layer = next;
    }
    return false;
  }

  function* recurse(inc, incSet, weight, frontier, frontierSet, excluded){
    if(tick) tick();
    if(mustKey && !canReach(inc, excluded, size - weight)) return;
    if(partialOk && !partialOk(cellsOf(inc), size, k => excluded.has(repOf(k)))) return;
    if(weight === size){
      const cells = cellsOf(inc);
      if(mustKey && !cells.some(([c,r]) => key(c,r) === mustKey)) return;
      if(noWraparound(cells)) yield cells;
      return;
    }
    if(frontier.length === 0) return;
    const rep = frontier[0];
    const rest = frontier.slice(1);
    const restSet = new Set(frontierSet); restSet.delete(rep);
    const w = membersOf(rep).length;
    if(weight + w <= size && usable(rep)){
      const newInc = inc.concat([rep]);
      const newIncSet = new Set(incSet); newIncSet.add(rep);
      const newFrontier = rest.slice();
      const newFrontierSet = new Set(restSet);
      for(const nrep of neighborsOfRep(rep)){
        if(newIncSet.has(nrep) || newFrontierSet.has(nrep) || excluded.has(nrep)) continue;
        newFrontier.push(nrep); newFrontierSet.add(nrep);
      }
      yield* recurse(newInc, newIncSet, weight + w, newFrontier, newFrontierSet, excluded);
    }
    const newExcluded = new Set(excluded); newExcluded.add(rep);
    yield* recurse(inc, incSet, weight, rest, restSet, newExcluded);
  }

  const incSet = new Set(initReps);
  const frontier = [], frontierSet = new Set();
  for(const rep of initReps){
    for(const nrep of neighborsOfRep(rep)){
      if(incSet.has(nrep) || frontierSet.has(nrep)) continue;
      frontier.push(nrep); frontierSet.add(nrep);
    }
  }
  yield* recurse(initReps, incSet, weight0, frontier, frontierSet, new Set());
}

// shortest connecting path between two cells (BFS), used to seed enumeration when two
// area-numbered cells are provably forced into the same piece -- growing from a guaranteed
// connected path avoids ever exploring regions that were never going to reach the target.
function shortestPathBetween(start, end, isValidCell, edgeAllowed){
  function key([c,r]){ return c+','+r; }
  const startKey = key(start), endKey = key(end);
  if(startKey === endKey) return [start];
  const visited = new Set([startKey]);
  const prev = new Map();
  const queue = [start];
  let qi = 0;
  while(qi < queue.length){
    const cur = queue[qi++];
    for(const nb of [[cur[0]+1,cur[1]],[cur[0]-1,cur[1]],[cur[0],cur[1]+1],[cur[0],cur[1]-1]]){
      if(!isValidCell(nb[0], nb[1])) continue;
      if(!edgeAllowed(cur[0], cur[1], nb[0], nb[1])) continue;
      const nk = key(nb);
      if(visited.has(nk)) continue;
      visited.add(nk);
      prev.set(nk, cur);
      if(nk === endKey){
        const path = [end];
        let c = end;
        while(key(c) !== startKey){ c = prev.get(key(c)); path.push(c); }
        return path.reverse();
      }
      queue.push(nb);
    }
  }
  return null;
}


// puzzleState: { w, h, active: number[][] (1/0), walls: Map<string,string>,
//                roses: Map<string,number>, polyominoes: Map<string,{cells,canonicalKey}> }
// bankShapes: [{ id, cells:[[c,r]...] }]  (empty array => any connected shape is allowed)
// rules: { precision, min, max,          -- each nullable
//          mismatch, match,              -- global: every piece differs / every piece matches
//          mingleShape, mingleArea,      -- local: every orthogonally-adjacent pair of pieces
//                                           must differ in shape / in cell count
//          solitude,                     -- every piece holds exactly one symbol in total
//          boxy, nonBoxy }               -- every piece is a rectangle / no piece is a rectangle
//
// hints (optional) -- SOLVER-ONLY limits the designer deduced by hand. They are not puzzle rules and are
// never saved with the puzzle; they only narrow the search so it can finish. They can only ever REMOVE
// candidate tilings, so a 'solution' found under them is always a real solution, but 'unique' / 'impossible'
// are only as trustworthy as the limits themselves.
//   maxRegionSize  no piece may have more cells than this (tightens, never loosens, a Maximum / Precision rule)
//   maxRegions     no tiling may use more pieces than this
function buildSolverContext(puzzleState, bankShapes, rules, hints, banShapes){
  const banInfo = banInfoFor(banShapes);                 // v29: Shape ban't (null = nothing banned)
  const activeSet = new Set();
  for(let r=0; r<puzzleState.h; r++)
    for(let c=0; c<puzzleState.w; c++)
      if(puzzleState.active[r][c]) activeSet.add(`${c},${r}`);

  const blocked = new Set();                             // v90: a 'link' is not a wall
  const puzzleLinks = [];                                // v90: [[c1,r1,c2,r2]] tiles that must be one piece (custom rule Links)
  for(const [k, t] of puzzleState.walls){
    if(t !== 'link'){ blocked.add(k); continue; }
    const m = /^([vh]):(\d+),(\d+)$/.exec(k); if(!m) continue;
    const c1 = +m[2], r1 = +m[3], c2 = m[1] === 'v' ? c1 + 1 : c1, r2 = m[1] === 'v' ? r1 : r1 + 1;
    if(activeSet.has(`${c1},${r1}`) && activeSet.has(`${c2},${r2}`)) puzzleLinks.push([c1, r1, c2, r2]);
  }
  // v40: typed-array lookups (same answers as the Set / string versions, which cost a template string per call)
  const gW = puzzleState.w, gH = puzzleState.h, actArr = new Uint8Array(gW * gH), blkV = new Uint8Array(gW * gH), blkH = new Uint8Array(gW * gH);
  for(let r=0; r<gH; r++) for(let c=0; c<gW; c++) if(puzzleState.active[r][c]) actArr[r * gW + c] = 1;
  for(const k of blocked){ const m = /^([vh]):(\d+),(\d+)$/.exec(k); if(m && +m[2] < gW && +m[3] < gH) (m[1] === 'v' ? blkV : blkH)[+m[3] * gW + +m[2]] = 1; }
  function edgeAllowed(c1,r1,c2,r2){
    if(r1 === r2){ const cc = Math.min(c1,c2); return !(cc >= 0 && cc < gW && r1 >= 0 && r1 < gH && blkV[r1 * gW + cc]); }
    const rr = Math.min(r1,r2); return !(c1 >= 0 && c1 < gW && rr >= 0 && rr < gH && blkH[rr * gW + c1]);
  }
  function isActive(c,r){ return c >= 0 && r >= 0 && c < gW && r < gH && actArr[r * gW + c] === 1; }

  const useBank = bankShapes.length > 0;
  let bankOrientations = null;
  if(useBank){
    bankOrientations = [];
    // shape identity is the canonical key (rotations/reflections are the same shape), so a shape added to the bank
    // twice -- or a rotated copy of one -- is still ONE shape. Keeping both would make the same partition show up as
    // several 'different' solutions (same cells, different bank id).
    const seenBankKeys = new Set();
    bankShapes.forEach(shape => {
      const canonicalKey = canonicalShapeKey(shape.cells);
      if(seenBankKeys.has(canonicalKey)) return;
      seenBankKeys.add(canonicalKey);
      if(banInfo && banInfo.keyBanned(canonicalKey)) return;      // v29: a bank shape that contains a banned shape can never be used
      const orientations = shapeOrientations(shape.cells);
      orientations.forEach(oriCells => {
        bankOrientations.push({ shapeId: shape.id, canonicalKey, cells: oriCells });
      });
    });
  }

  let sizeLo, sizeHi;
  if(rules && rules.precision != null){ sizeLo = rules.precision; sizeHi = rules.precision; }
  else {
    sizeLo = (rules && rules.min != null) ? rules.min : 1;
    sizeHi = (rules && rules.max != null) ? rules.max : activeSet.size;
  }
  if(rules && rules.nonBoxy) sizeLo = Math.max(sizeLo, 3);                  // v107: every piece of 1 or 2 tiles is a rectangle: Non-boxy is a Minimum of 3
  const asLimit = v => (Number.isInteger(v) && v >= 1) ? v : null;
  const maxRegionSize = hints ? asLimit(hints.maxRegionSize) : null;
  const maxRegions = hints ? asLimit(hints.maxRegions) : null;
  if(maxRegionSize !== null) sizeHi = Math.min(sizeHi, maxRegionSize);
  // v29: every shape bigger than M contains a banned shape (M = biggest size with an allowed shape; Infinity when unknown)
  const hiBeforeBan = sizeHi; let banCut = false, banWhy = false;
  if(banInfo && banInfo.maxSize < sizeHi){ sizeHi = banInfo.maxSize; banCut = true; }

  // roses: every piece in the final tiling must contain EXACTLY one rose of each type
  // that appears anywhere on the grid (a piece touching zero roses is just as invalid
  // as one touching two of the same type).
  const roses = puzzleState.roses || new Map();
  const activeRoseTypes = new Set();
  const roseCountByType = new Map();
  roses.forEach(type => {
    activeRoseTypes.add(type);
    roseCountByType.set(type, (roseCountByType.get(type)||0) + 1);
  });
  function roseTypeAt(c,r){ return roses.get(`${c},${r}`); }

  let pieceCapRose = null, pieceCapSol = null;          // v42: exact piece counts the symbols give
  // v23 'rose-size': a piece holds exactly one rose tile per type, so it has k tiles of that kind plus some tiles without a
  // rose: size >= k and size <= k + (active tiles with no rose). When all rose types appear n times the tiling has exactly n
  // pieces, which pins the sizes further (the other n-1 pieces take at least `lo` / at most `hi` cells each).
  if(activeRoseTypes.size > 0){
    const k = activeRoseTypes.size, perType = new Map();
    let roseTiles = 0;
    roses.forEach((type, key) => { if(activeSet.has(key)){ perType.set(type, (perType.get(type) || 0) + 1); roseTiles++; } });
    sizeLo = Math.max(sizeLo, k);
    sizeHi = Math.min(sizeHi, k + (activeSet.size - roseTiles));
    const counts = [...activeRoseTypes].map(t => perType.get(t) || 0), n = counts[0];
    if(n > 0 && counts.every(c => c === n)){
      pieceCapRose = n;
      const total = activeSet.size;
      for(let round = 0; round < 2; round++){
        sizeHi = Math.min(sizeHi, total - (n - 1) * sizeLo);
        sizeLo = Math.max(sizeLo, total - (n - 1) * sizeHi);
      }
    }
  }

  // v31 'solitude-size': every piece holds exactly one symbol, so with S symbols (no tile holding two) there are exactly S pieces
  if(rules && rules.solitude){
    let S = 0, dbl = false;
    const pol = puzzleState.polyominoes || new Map(), arN = puzzleState.areaNumbers || new Map(), pal = puzzleState.palisades || new Map(), cmp = puzzleState.compasses || new Map();
    activeSet.forEach(key => {
      const sc = (roses.get(key) != null ? 1 : 0) + (pol.get(key) ? 1 : 0) + (arN.get(key) != null ? 1 : 0) + (pal.has(key) ? 1 : 0) + (cmp.has(key) ? 1 : 0);
      S += sc; if(sc > 1) dbl = true;
    });
    if(S > 0 && !dbl && activeRoseTypes.size === 0){          // with roses the rose-size fact above already counts the pieces; mixing roses with other symbols is decided by the propagation
      pieceCapSol = S;
      const total = activeSet.size;
      for(let round = 0; round < 2; round++){
        sizeHi = Math.min(sizeHi, total - (S - 1) * sizeLo);
        sizeLo = Math.max(sizeLo, total - (S - 1) * sizeHi);
      }
    }
  }

  // v26 'range-count': pieces of lo..hi tiles must cover the T tiles exactly. No cover = impossible; a size that fits no cover is removed,
  // so sizeLo / sizeHi become the smallest / biggest size that occurs in some cover (e.g. 13 tiles, 4..6 -> 4..5). Over-estimates only.
  let rangeInfo = null, rangeInfeasible = false, bankWhy = false, bankMatters = false;
  // v33 'bank-count': with a shape bank a piece has the size of a bank shape (or of a stamp's shape, a stamp need not be in the bank)
  let bankSizes = null;
  if(useBank){
    bankSizes = new Set(bankOrientations.map(o => o.cells.length));
    (puzzleState.polyominoes || new Map()).forEach(p => { if(p && p.cells && !(banInfo && p.canonicalKey && banInfo.keyBanned(p.canonicalKey))) bankSizes.add(p.cells.length); });
  }
  {
    const T = activeSet.size, lo2 = Math.max(sizeLo, 1), hi2 = Math.min(sizeHi, T);
    if(T > 0 && (lo2 > 1 || hi2 < T || bankSizes)){
      const rc = rangeCover(T, lo2, hi2, bankSizes);
      if(!rc.ok){ rangeInfeasible = true; if(banCut && rangeCover(T, lo2, Math.min(hiBeforeBan, T)).ok) banWhy = true; else if(bankSizes && rangeCover(T, lo2, hi2).ok) bankWhy = true; }
      else { if(bankSizes){ const pl = rangeCover(T, lo2, hi2); if(!pl.ok || pl.usable.length !== rc.usable.length) bankMatters = true; } sizeLo = rc.usable[0]; sizeHi = rc.usable[rc.usable.length - 1]; rangeInfo = rc; }
    }
  }

  // polyominoes: a marked cell requires whatever piece covers it to match that exact
  // shape, up to rotation/reflection (a rose bank shape is not required for this).
  const polyominoes = puzzleState.polyominoes || new Map();
  function requiredShapeAt(c,r){
    const entry = polyominoes.get(`${c},${r}`);
    return entry ? entry.canonicalKey : null;
  }

  // area numbers: a marked cell requires whatever piece covers it to have exactly that
  // many cells, independent of shape.
  const areaNumbers = puzzleState.areaNumbers || new Map();
  function requiredAreaAt(c,r){
    const v = areaNumbers.get(`${c},${r}`);
    return v != null ? v : null;
  }

  // if exactly two cells share the same area number V, and two separate V-sized pieces
  // couldn't both fit in the grid (2V > total active cells), they're provably forced into
  // the same piece. Detecting this up front lets candidate generation seed the region
  // search with a path connecting them directly, instead of blindly enumerating regions
  // around one of them and hoping one happens to reach the other -- which is intractable
  // once V is a large fraction of the grid, since almost none of them will.
  const forcedPairPartner = new Map();
  {
    const byValue = new Map();
    areaNumbers.forEach((value, key) => {
      if(!byValue.has(value)) byValue.set(value, []);
      byValue.get(value).push(key);
    });
    byValue.forEach((keys, value) => {
      if(keys.length === 2 && 2*value > activeSet.size){
        forcedPairPartner.set(keys[0], keys[1]);
        forcedPairPartner.set(keys[1], keys[0]);
      }
    });
  }

  // v19 symbols: palisade (tile, '0','1','2c','2s','3','4'), compass (tile, {n,e,s,w} each null|0..99),
  // watchtower (grid VERTEX 'vc,vr' = top-left corner of tile (vc,vr), value 1..4)
  const palisades = puzzleState.palisades || new Map();
  const compasses = puzzleState.compasses || new Map();
  const watchtowers = puzzleState.watchtowers || new Map();
  const brickyRule = !!(rules && rules.bricky), loopyRule = !!(rules && rules.loopy);
  const wallyRule = !!(rules && rules.wally);                                       // v89: Wally (custom)
  const heteroRule = !!(rules && rules.heterogeneous);                              // v90: Heterogeneous (custom)
  // v42: an upper bound on the number of pieces (every piece has >= sizeLo tiles; exact counts from roses / solitude; the user's hint)
  let pieceCapMax = Math.floor(activeSet.size / Math.max(1, sizeLo));
  if(maxRegions !== null) pieceCapMax = Math.min(pieceCapMax, maxRegions);
  if(pieceCapRose !== null) pieceCapMax = Math.min(pieceCapMax, pieceCapRose);
  if(pieceCapSol !== null) pieceCapMax = Math.min(pieceCapMax, pieceCapSol);
  if(heteroRule){                                         // v90: k pieces of different sizes need lo + (lo+1) + ... + (lo+k-1) tiles
    let k = 0, sum = 0; for(let s = Math.max(1, sizeLo); sum + s <= activeSet.size; s++){ sum += s; k++; }
    pieceCapMax = Math.min(pieceCapMax, Math.max(1, k));
  }
  if(!(pieceCapMax >= 1)) pieceCapMax = null;
  // v67: active tiles per row / column (compass strip count)
  const activeRows = new Array(puzzleState.h).fill(0), activeCols = new Array(puzzleState.w).fill(0);
  for(let r = 0; r < puzzleState.h; r++) for(let c = 0; c < puzzleState.w; c++) if(isActive(c, r)){ activeRows[r]++; activeCols[c]++; }
  const ctxOut = { activeRows, activeCols, banInfo, pieceCapMax, heteroRule, puzzleLinks, mingleAreaReal: !!(rules && rules.mingleArea), banWhy, bankWhy, bankMatters, rangeInfo, rangeInfeasible, palisades, compasses, watchtowers, brickyRule, loopyRule, wallyRule,
           localRules: brickyRule || loopyRule || wallyRule || palisades.size > 0 || watchtowers.size > 0,
           edgeAllowed, isActive, useBank, bankOrientations, sizeLo, sizeHi, maxRegions, maxRegionSize, totalActive: activeSet.size,
           activeRoseTypes, roseCountByType, roseTypeAt, requiredShapeAt, requiredAreaAt, forcedPairPartner,
           mismatchRule: !!(rules && rules.mismatch), matchRule: !!(rules && rules.match),
           mingleShapeRule: !!(rules && rules.mingleShape), mingleAreaRule: !!(rules && (rules.mingleArea || rules.heterogeneous)),
           solitudeRule: !!(rules && rules.solitude),
           boxyRule: !!(rules && rules.boxy), nonBoxyRule: !!(rules && rules.nonBoxy) };
  if(!rangeInfeasible){                                                             // v104: the number of pieces
    const pc = pieceCountInfo(ctxOut, puzzleState.w, puzzleState.h);
    if(pc && !pc.ok) ctxOut.countInfeasible = true;
    else if(pc){
      ctxOut.pieceLo = pc.lo; ctxOut.pieceHi = pc.hi; ctxOut.pieceMult = pc;
      ctxOut.pieceCapMax = ctxOut.pieceCapMax == null ? pc.hi : Math.min(ctxOut.pieceCapMax, pc.hi);
      if(pc.sizes && pc.sizes.length){
        const nlo = Math.max(ctxOut.sizeLo, pc.sizes[0]), nhi = Math.min(ctxOut.sizeHi, pc.sizes[pc.sizes.length - 1]);
        if(nlo !== ctxOut.sizeLo || nhi !== ctxOut.sizeHi){
          ctxOut.sizeLo = nlo; ctxOut.sizeHi = nhi;
          if(rangeInfo){ const rc = rangeCover(activeSet.size, nlo, nhi, bankSizes); if(rc.ok) ctxOut.rangeInfo = rc; }
        }
      }
    }
  }
  if(puzzleLinks.length) linkGroupsInto(ctxOut, puzzleLinks);                       // v90
  return ctxOut;
}

// v104 'piece count' (see build/patch_core104.py): the fewest / most pieces of any tiling, and of each size. null = nothing to count.
function pieceCountInfo(ctx, w, h){
  const T = ctx.totalActive;
  if(!(T > 0) || T > 2500 || ctx.matchRule) return null;   // Match: its own size list (matchSizeCandidates) is stricter, no need to count twice
  const f = gatherFacts(ctx, w, h);
  const lo = Math.max(1, ctx.sizeLo), hi = Math.min(ctx.sizeHi, T);
  if(lo > hi) return { ok: false };
  let cLo = 1, cHi = T;                                     // the count the symbols / the user's limit give
  if(ctx.maxRegions != null) cHi = Math.min(cHi, ctx.maxRegions);
  if(ctx.activeRoseTypes.size > 0){
    if(f.roseCounts.size < ctx.activeRoseTypes.size) return { ok: false };
    const n = [...f.roseCounts.values()][0];
    if([...f.roseCounts.values()].some(c => c !== n)) return { ok: false };
    cLo = Math.max(cLo, n); cHi = Math.min(cHi, n);
  } else if(ctx.solitudeRule){
    let S = 0, dbl = false;
    for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){ if(!ctx.isActive(c, r)) continue; const n = symbolCountAt(c, r, ctx); S += n; if(n > 1) dbl = true; }
    if(S === 0) return { ok: false };
    if(!dbl){ cLo = Math.max(cLo, S); cHi = Math.min(cHi, S); }
  }
  if(cLo > cHi) return { ok: false };
  // the sizes a piece can have
  const allowed = new Uint8Array(hi + 1);
  let bankSz = null;
  if(ctx.useBank){
    bankSz = new Set(ctx.bankOrientations.map(o => o.cells.length));
    for(const [key, n] of f.stampKeys) if(!(ctx.banInfo && ctx.banInfo.keyBanned(key))) bankSz.add(n);
  }
  for(let k = lo; k <= hi; k++) if((!bankSz || bankSz.has(k)) && (!ctx.rangeInfo || ctx.rangeInfo.usable.includes(k))) allowed[k] = 1;
  // the fewest pieces of each size the clues force
  const mand = new Map(), areaTiles = new Map(), stampTiles = new Map();
  for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
    if(!ctx.isActive(c, r)) continue;
    const a = ctx.requiredAreaAt(c, r); if(a != null) areaTiles.set(a, (areaTiles.get(a) || 0) + 1);
    const s = ctx.requiredShapeAt(c, r); if(s != null) stampTiles.set(s, (stampTiles.get(s) || 0) + 1);
  }
  const stampBySize = new Map();
  for(const [key, m] of stampTiles){ const n = f.stampKeys.get(key); stampBySize.set(n, (stampBySize.get(n) || 0) + Math.ceil(m / n)); }
  for(const [v, m] of areaTiles) mand.set(v, Math.ceil(m / v));
  for(const [n, p] of stampBySize) mand.set(n, Math.max(mand.get(n) || 0, p));
  for(const [k] of mand) if(k > hi || k < 1 || !allowed[k]) return { ok: false };
  // the most pieces of each size the rules allow
  const cap = new Array(hi + 1).fill(Infinity);
  if(ctx.heteroRule) cap.fill(1);
  if(ctx.mismatchRule){
    const mi = mismatchSizeInfo(ctx, w, h, f);
    if(!mi.ok) return { ok: false };
    if(mi.q) for(let k = lo; k <= hi; k++) cap[k] = Math.min(cap[k], mi.q[k] || 0);
  }
  // place the forced pieces first, then count the ways to cover the rest
  let M = 0, A = 0;
  for(const [k, m] of mand){ if(m > cap[k]) return { ok: false }; M += m; A += m * k; }
  const R = T - A;
  if(R < 0) return { ok: false };
  const K = [], left = new Array(hi + 1).fill(0);
  for(let k = lo; k <= Math.min(hi, Math.max(R, lo)); k++){
    if(!allowed[k]) continue;
    left[k] = Math.min(cap[k] - (mand.get(k) || 0), Math.floor(R / k));
    if(left[k] > 0) K.push(k);
  }
  const nLo = Math.max(0, cLo - M), nHi = Math.min(cHi - M, R);
  if(nHi < nLo) return { ok: false };
  const rows = nHi + 1;
  let cost = 0; for(const k of K) cost += left[k] >= Math.floor(R / k) ? 1 : Math.ceil(Math.log2(left[k] + 1));
  if(rows * cost > 1500000) return null;                    // too big to count: keep the old bounds
  const mask = (1n << BigInt(R + 1)) - 1n;
  const dp = skip => {                                     // reach[n]: bit m set = m tiles can be covered by n pieces
    const reach = new Array(rows).fill(0n); reach[0] = 1n;
    for(const k of K){
      if(k === skip) continue;
      const c = left[k], bk = BigInt(k);
      if(c >= Math.floor(R / k)){ for(let n = 1; n < rows; n++) reach[n] |= (reach[n - 1] << bk) & mask; continue; }
      for(let p = 1, rest = c; rest > 0; p *= 2){
        const q = Math.min(p, rest); rest -= q;
        const sh = BigInt(q * k);
        for(let n = rows - 1; n >= q; n--) reach[n] |= (reach[n - q] << sh) & mask;
      }
    }
    return reach;
  };
  const bit = 1n << BigInt(R);
  const full = dp(-1);
  let plo = -1, phi = -1;
  for(let n = nLo; n <= nHi; n++) if(full[n] & bit){ if(plo < 0) plo = n; phi = n; }
  if(plo < 0) return { ok: false };
  const mlo = new Array(hi + 1).fill(0), mhi = new Array(hi + 1).fill(0);
  for(const [k, m] of mand){ mlo[k] = m; mhi[k] = m; }
  let sizes = null;
  if(rows * cost * (K.length + 1) <= 4000000){              // per size: how many pieces of k tiles some count uses
    for(const k of K){
      const others = dp(k), m0 = mand.get(k) || 0;
      let jlo = -1, jhi = -1;
      for(let j = 0; j <= left[k]; j++){
        const b = 1n << BigInt(R - j * k);
        for(let n = Math.max(0, nLo - j); n <= nHi - j; n++) if(others[n] & b){ if(jlo < 0) jlo = j; jhi = j; break; }
      }
      mlo[k] = m0 + Math.max(0, jlo); mhi[k] = m0 + Math.max(0, jhi);
    }
    sizes = [];
    for(let k = lo; k <= hi; k++) if(mhi[k] > 0) sizes.push(k);
  } else {
    for(const k of K){ mhi[k] = (mand.get(k) || 0) + left[k]; }
    for(let k = lo; k <= hi; k++) if(!allowed[k]) mhi[k] = 0;
  }
  return { ok: true, lo: M + plo, hi: M + phi, sizes, mlo, mhi };
}

// a connected set of cells is a rectangle iff it exactly fills its own bounding box
// ============================================================================================================
// v29: SHAPE BAN'T (custom rule, not in the base game). The opposite of the shape bank: no piece may CONTAIN a banned shape,
// i.e. no placement of a banned shape (rotated / reflected, translated) may lie completely inside the cells of one piece.
// A piece that IS the banned shape contains it too; a P pentomino contains the O tetromino; and so on.
// Facts used (all hold in every valid tiling):
//   - containing is monotone: once a group of tiles that must be one piece contains a banned shape, no bigger piece can be valid
//   - the allowed pieces form a down-closed family (take a connected piece, remove a tile that does not cut it: still connected, still
//     allowed), so the allowed sizes are 1..M for some M (or all sizes). M is found by growing the allowed free polyominoes size by size.
// banInfoFor(banShapes) -> null (nothing banned) or { shapes (minimal set), minSize, maxSize (M or Infinity), cellsBanned(cells, key), keyBanned(key), countAt(k) }
// ============================================================================================================
const BAN_CACHE = new Map();
const BAN_LEVEL_MAX = 12, BAN_LEVEL_CAP = 4000;
function containsShapeSet(shapes, cells){
  const n = cells.length;
  const K = (x, y) => (x + 1024) * 4096 + (y + 1024);
  let set = null;
  for(const sh of shapes){
    if(sh.size > n) continue;
    if(set === null){ set = new Set(); for(const [c, r] of cells) set.add(K(c, r)); }
    for(const ori of sh.orients){
      const [ax, ay] = ori[0], m = ori.length;
      for(const [c, r] of cells){
        const dx = c - ax, dy = r - ay;
        let ok = true;
        for(let i = 1; i < m; i++){ if(!set.has(K(ori[i][0] + dx, ori[i][1] + dy))){ ok = false; break; } }
        if(ok) return true;
      }
    }
  }
  return false;
}
function banInfoFor(banShapes){
  if(!banShapes || banShapes.length === 0) return null;
  const byKey = new Map();
  for(const s of banShapes){
    if(!s || !s.cells || s.cells.length === 0) continue;
    const key = canonicalShapeKey(s.cells);
    if(!byKey.has(key)) byKey.set(key, normalizeCells(s.cells));
  }
  if(byKey.size === 0) return null;
  const sig = [...byKey.keys()].sort().join('#');
  const hit = BAN_CACHE.get(sig);
  if(hit) return hit;
  // minimal set: a banned shape that contains another banned shape adds nothing
  const sorted = [...byKey.entries()].sort((a, b) => a[1].length - b[1].length);
  const kept = [];
  for(const [key, cells] of sorted){
    if(containsShapeSet(kept, cells)) continue;
    kept.push({ key, size: cells.length, orients: shapeOrientations(cells) });
  }
  const memo = new Map();
  const info = { shapes: kept, minSize: kept[0].size, maxSize: Infinity, horizon: 1, counts: [0, 0], sig };
  info.cellsBanned = (cells, key) => {
    if(cells.length < info.minSize) return false;
    if(key == null) return containsShapeSet(kept, cells);
    let m = memo.get(key);
    if(m === undefined){ m = containsShapeSet(kept, cells); if(memo.size > 200000) memo.clear(); memo.set(key, m); }
    return m;
  };
  info.keyBanned = key => {
    let m = memo.get(key);
    if(m === undefined){ m = containsShapeSet(kept, key.split('|').map(s => s.split(',').map(Number))); memo.set(key, m); }
    return m;
  };
  info.countAt = k => k <= info.horizon ? info.counts[k] : Infinity;
  // allowed free polyominoes size by size (each allowed k-omino grows from an allowed (k-1)-omino)
  let level = containsShapeSet(kept, [[0, 0]]) ? [] : [[[0, 0]]];
  info.counts[1] = level.length;
  if(level.length === 0) info.maxSize = 0;
  for(let k = 2; level.length > 0 && k <= BAN_LEVEL_MAX; k++){
    const next = new Map();
    for(const cells of level){
      const have = new Set(cells.map(([x, y]) => x + ',' + y));
      for(const [x, y] of cells) for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){
        const nx = x + dx, ny = y + dy;
        if(have.has(nx + ',' + ny)) continue;
        const grown = normalizeCells(cells.concat([[nx, ny]])), key = canonicalShapeKey(grown);
        if(next.has(key)) continue;
        if(!containsShapeSet(kept, grown)) next.set(key, grown);
      }
    }
    level = [...next.values()];
    info.counts[k] = level.length; info.horizon = k;
    if(level.length === 0){ info.maxSize = k - 1; break; }
    if(level.length > BAN_LEVEL_CAP) break;
  }
  if(BAN_CACHE.size > 200) BAN_CACHE.clear();
  BAN_CACHE.set(sig, info);
  return info;
}
// the partial test the piece enumerators call on a growing set of cells: compass look-ahead and / or 'no banned shape inside yet'
function partialOkFor(ctx, isFree){
  const comp = (ctx.compasses && ctx.compasses.size > 0) ? (cells, size, isExcl) => compassPartialOk(ctx, cells, size, isExcl, isFree) : null;
  const ban = ctx.banInfo ? (cells) => !ctx.banInfo.cellsBanned(cells, null) : null;
  if(comp && ban) return (cells, size, isExcl) => ban(cells) && comp(cells, size, isExcl);
  return comp || ban;
}

function isRectangular(cells){
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for(const [x,y] of cells){
    if(x < minX) minX = x; if(x > maxX) maxX = x;
    if(y < minY) minY = y; if(y > maxY) maxY = y;
  }
  return cells.length === (maxX - minX + 1) * (maxY - minY + 1);
}

// ---- compass reasoning (v20) ----
// A compass on tile (c,r) with n/e/s/w says: the piece holding it has exactly that many cells strictly above / right of /
// below / left of the tile (anywhere in the piece, not only in line). Consequences used by the solver:
//  * a 0 forbids its whole half-plane (e:0 => no cell with x > c in that piece);
//  * a non-zero count forbids nothing but needs that many cells (lower bound) -- never more (upper bound);
//  * two compasses in one piece must agree: same column => equal e and w, same row => equal n and s, and a compass
//    strictly east of another one is itself one of the cells east of it (e_A >= e_B + 1, w_B >= w_A + 1), etc.
// compassCannotShare(ctx, X, Y) is a SOUND static test: true => no piece can hold both tiles.
const DIRS = ['n','e','s','w'];
function compassSides(c, r, x, y){       // which of n/e/s/w the tile (x,y) lies in, relative to the compass tile (c,r)
  const out = [];
  if(y < r) out.push('n'); else if(y > r) out.push('s');
  if(x > c) out.push('e'); else if(x < c) out.push('w');
  return out;
}
// v67: the strip count (see build/patch_core67.py): true = A and B can not be one piece
function compassStripConflict(ctx, c1, r1, A, c2, r2, B){
  const rows = (a, b) => { let s = 0; for(let y = a; y <= b; y++) s += ctx.activeRows[y] || 0; return s; };
  const cols = (a, b) => { let s = 0; for(let x = a; x <= b; x++) s += ctx.activeCols[x] || 0; return s; };
  const test = (P, py, px, Q, qy, qx) => {           // Q above P (qy < py) / left of P (qx < px)
    if(qy < py){
      if(P.n != null && Q.n != null && P.n > Q.n + rows(qy, py - 1)) return true;
      if(Q.s != null && P.s != null && Q.s > P.s + rows(qy + 1, py)) return true;
    }
    if(qx < px){
      if(P.w != null && Q.w != null && P.w > Q.w + cols(qx, px - 1)) return true;
      if(Q.e != null && P.e != null && Q.e > P.e + cols(qx + 1, px)) return true;
    }
    return false;
  };
  return test(A, r1, c1, B, r2, c2) || test(B, r2, c2, A, r1, c1);
}
function compassPairConflict(c1, r1, A, c2, r2, B){
  // A on (c1,r1), B on (c2,r2): can one piece hold both? (false = they can coexist as far as these two symbols know)
  const sA = compassSides(c1, r1, c2, r2);          // where B lies relative to A
  const sB = compassSides(c2, r2, c1, r1);          // where A lies relative to B
  for(const d of sA) if(A[d] === 0) return true;
  for(const d of sB) if(B[d] === 0) return true;
  const opp = { n:'s', s:'n', e:'w', w:'e' };
  for(const d of sA){                               // B is on side d of A: A[d] counts B and everything B counts on side d
    if(A[d] != null && A[d] < 1 + (B[d] != null ? B[d] : 0)) return true;
    const o = opp[d];                               // A is on side o of B: B[o] counts A and everything A counts on side o
    if(B[o] != null && B[o] < 1 + (A[o] != null ? A[o] : 0)) return true;
  }
  if(c1 === c2){ if(A.e != null && B.e != null && A.e !== B.e) return true; if(A.w != null && B.w != null && A.w !== B.w) return true; }
  if(r1 === r2){ if(A.n != null && B.n != null && A.n !== B.n) return true; if(A.s != null && B.s != null && A.s !== B.s) return true; }
  return false;
}
// smallest piece a compass can sit in: n+s+1 and e+w+1 (cells in its own row / column), and k+1 for any single count k
const CMP_MIN_MEMO = new Map();
function compassMinSize(cp){                          // v65a: exact (see build/patch_core65.py), the old bound as fallback
  const key = [cp.n, cp.e, cp.s, cp.w].join(',');
  if(CMP_MIN_MEMO.has(key)) return CMP_MIN_MEMO.get(key);
  const v = compassMinExact(cp);
  CMP_MIN_MEMO.set(key, v);
  return v;
}
function compassMinExact(cp){
  const D = ['n', 'e', 's', 'w'], known = D.map(d => cp[d] != null), c = D.map(d => cp[d] != null ? cp[d] : 0);
  const old = compassMinOld(cp);
  if(!known.some(k => k)) return 1;
  const rng = D.map((d, i) => known[i] ? c[i] + 1 : 2);
  if(rng[0] * rng[1] * rng[2] * rng[3] > 200000) return old;
  const B = Math.max(...c);
  let best = Infinity;
  for(let an = 0; an < rng[0]; an++) for(let ae = 0; ae < rng[1]; ae++) for(let as = 0; as < rng[2]; as++) for(let aw = 0; aw < rng[3]; aw++){
    const A = an + ae + as + aw; if(1 + A >= best) continue;
    const Rn = c[0] - an, Re = c[1] - ae, Rs = c[2] - as, Rw = c[3] - aw;
    for(let qne = 0; qne <= B; qne++){
      if(qne > 0 && !an && !ae) break;
      for(let qsw = 0; qsw <= B; qsw++){
        if(qsw > 0 && !as && !aw) break;
        const qnw = known[0] ? Rn - qne : known[3] ? Rw - qsw : 0;
        const qse = known[1] ? Re - qne : known[2] ? Rs - qsw : 0;
        if(qnw < 0 || qse < 0) continue;
        if(known[0] && qne + qnw !== Rn) continue;
        if(known[1] && qne + qse !== Re) continue;
        if(known[2] && qse + qsw !== Rs) continue;
        if(known[3] && qsw + qnw !== Rw) continue;
        if(qnw > 0 && !an && !aw) continue;
        if(qse > 0 && !as && !ae) continue;
        const T = 1 + A + qne + qse + qsw + qnw;
        if(T < best) best = T;
      }
    }
  }
  return best === Infinity ? old : Math.max(best, old);
}
function compassMinOld(cp){
  let m = 1;
  for(const d of DIRS) if(cp[d] != null) m = Math.max(m, cp[d] + 1);
  if(cp.n != null && cp.s != null) m = Math.max(m, cp.n + cp.s + 1);
  if(cp.e != null && cp.w != null) m = Math.max(m, cp.e + cp.w + 1);
  return m;
}
function compassCannotShare(ctx, x1, y1, x2, y2){
  const comp = ctx.compasses;
  if(!comp || comp.size === 0) return false;
  const A = comp.get(`${x1},${y1}`), B = comp.get(`${x2},${y2}`);
  // v38: reaching a tile j columns east needs a tile in each of those j columns, so e >= j (same for the other sides)
  const far = (cp, ax, ay, bx, by) => (cp.e != null && bx - ax > cp.e) || (cp.w != null && ax - bx > cp.w) || (cp.s != null && by - ay > cp.s) || (cp.n != null && ay - by > cp.n);
  if((A && far(A, x1, y1, x2, y2)) || (B && far(B, x2, y2, x1, y1))) return true;
  if(A && B){
    if(compassPairConflict(x1, y1, A, x2, y2, B)) return true;
    if(ctx.activeRows && compassStripConflict(ctx, x1, y1, A, x2, y2, B)) return true;     // v67
    return false;
  }
  if(A){ for(const d of compassSides(x1, y1, x2, y2)) if(A[d] === 0) return true; }
  if(B){ for(const d of compassSides(x2, y2, x1, y1)) if(B[d] === 0) return true; }
  // a compass whose smallest piece is bigger than the area number sitting on the other tile
  const areaOf = ctx.requiredAreaAt;
  if(A){ const a = areaOf(x2, y2); if(a != null && a < compassMinSize(A)) return true; }
  if(B){ const a = areaOf(x1, y1); if(a != null && a < compassMinSize(B)) return true; }
  return false;
}
// pruning for the region enumerators: can this PARTIAL region (a connected set of cells that will be grown to exactly
// `size` cells) still become a piece that satisfies every compass it already contains? Sound: counts only grow, so a
// count above its number is final; a count that cannot reach its number with the cells still to add is final too.
function compassPartialOk(ctx, cells, size, isExcluded, isValid){
  const comp = ctx.compasses;
  let list = null;
  for(const [c,r] of cells){
    const cp = comp.get(`${c},${r}`);
    if(cp){ if(!list) list = []; list.push([c, r, cp]); }
  }
  if(!list) return true;
  const rem = size - cells.length;
  // cells that could still join: reachable from the region without crossing a wall, an excluded cell or a used cell
  let reach = null;
  if(isExcluded && isValid && rem > 0){
    const have = new Set(cells.map(([c,r]) => `${c},${r}`)), queue = cells.slice();
    reach = [];
    for(let qi = 0; qi < queue.length; qi++){
      const [c,r] = queue[qi];
      for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nc = c + dc, nr = r + dr, k = `${nc},${nr}`;
        if(have.has(k) || !isValid(nc, nr) || isExcluded(k) || !ctx.edgeAllowed(c, r, nc, nr)) continue;
        have.add(k); queue.push([nc, nr]); reach.push([nc, nr]);
      }
    }
  }
  for(let i = 0; i < list.length; i++){
    const [c, r, cp] = list[i];
    for(let j = i + 1; j < list.length; j++) if(compassPairConflict(c, r, cp, list[j][0], list[j][1], list[j][2])) return false;
    let n = 0, e = 0, so = 0, w = 0, row = 0, col = 0;
    for(const [x,y] of cells){
      if(y < r) n++; else if(y > r) so++; else row++;
      if(x > c) e++; else if(x < c) w++; else col++;
    }
    if(cp.n != null && (n > cp.n || n + rem < cp.n)) return false;
    if(cp.s != null && (so > cp.s || so + rem < cp.s)) return false;
    if(cp.e != null && (e > cp.e || e + rem < cp.e)) return false;
    if(cp.w != null && (w > cp.w || w + rem < cp.w)) return false;
    if(reach){
      let rn = 0, re = 0, rs = 0, rw = 0;
      for(const [x,y] of reach){ if(y < r) rn++; else if(y > r) rs++; if(x > c) re++; else if(x < c) rw++; }
      if(cp.n != null && n + rn < cp.n) return false;
      if(cp.s != null && so + rs < cp.s) return false;
      if(cp.e != null && e + re < cp.e) return false;
      if(cp.w != null && w + rw < cp.w) return false;
    }
    if(cp.n != null && cp.s != null && row > size - cp.n - cp.s) return false;     // row cells = size - n - s
    if(cp.e != null && cp.w != null && col > size - cp.e - cp.w) return false;     // column cells = size - e - w
  }
  return true;
}

// counts how many distinct symbols sit on a cell -- a single source of truth for
// "solitude", extended with one more `if` whenever a new symbol type is introduced.
function symbolCountAt(c, r, ctx){
  let count = 0;
  if(ctx.roseTypeAt(c,r) != null) count++;
  if(ctx.requiredShapeAt(c,r) != null) count++;
  if(ctx.requiredAreaAt(c,r) != null) count++;
  if(ctx.palisades && ctx.palisades.has(`${c},${r}`)) count++;
  if(ctx.compasses && ctx.compasses.has(`${c},${r}`)) count++;
  return count;
}

// a candidate placement is only valid if it satisfies every rose-count, polyomino-shape,
// area-number, solitude, and boxy/non-boxy requirement of the cells it covers.
function passesMarkers(cells, canonicalKey, ctx){
  if(ctx.activeRoseTypes.size > 0){
    const counts = new Map();
    for(const t of ctx.activeRoseTypes) counts.set(t, 0);
    for(const [c,r] of cells){
      const t = ctx.roseTypeAt(c,r);
      if(t != null && counts.has(t)) counts.set(t, counts.get(t) + 1);
    }
    for(const t of ctx.activeRoseTypes){ if(counts.get(t) !== 1) return false; }
  }
  for(const [c,r] of cells){
    const req = ctx.requiredShapeAt(c,r);
    if(req != null && req !== canonicalKey) return false;
    const reqArea = ctx.requiredAreaAt(c,r);
    if(reqArea != null && reqArea !== cells.length) return false;
  }
  if(ctx.compasses && ctx.compasses.size > 0){
    // compass: the piece holding it needs exactly A cells strictly above / right of / below / left of the compass tile
    for(const [c,r] of cells){
      const cp = ctx.compasses.get(`${c},${r}`);
      if(!cp) continue;
      let n = 0, e = 0, so = 0, w = 0;
      for(const [x,y] of cells){ if(y < r) n++; else if(y > r) so++; if(x > c) e++; else if(x < c) w++; }
      if((cp.n != null && cp.n !== n) || (cp.e != null && cp.e !== e) || (cp.s != null && cp.s !== so) || (cp.w != null && cp.w !== w)) return false;
    }
  }
  if(ctx.solitudeRule){
    let total = 0;
    for(const [c,r] of cells) total += symbolCountAt(c,r,ctx);
    if(total !== 1) return false;
  }
  if(ctx.boxyRule && !isRectangular(cells)) return false;
  if(ctx.nonBoxyRule && isRectangular(cells)) return false;
  if(ctx.banInfo && ctx.banInfo.cellsBanned(cells, canonicalKey)) return false;       // v29: Shape ban't
  if(ctx.hasLinks){
    // must-link groups travel together: a piece holding one cell of a group must hold all of it
    const inPiece = new Set(cells.map(([c,r]) => `${c},${r}`));
    for(const [c,r] of cells){
      const members = ctx.linkMembers.get(ctx.linkRep.get(`${c},${r}`));
      if(!members) continue;
      for(const [mc,mr] of members) if(!inPiece.has(`${mc},${mr}`)) return false;
    }
  }
  return true;
}

// boxy fast path: every rectangle of exactly `size` cells that contains (cellC,cellR), using only
// cells accepted by isValidCell and with no wall between any two adjacent cells inside it.
// Used instead of enumerating every connected region and then filtering, which is vastly
// cheaper when the boxy rule is on (a size-N region count grows exponentially; the number of
// N-cell rectangles is at most N * d(N)).
function* enumerateRectanglesContaining(cellC, cellR, size, isValidCell, edgeAllowed){
  for(let width = 1; width <= size; width++){
    if(size % width !== 0) continue;
    const height = size / width;
    for(let offC = cellC - width + 1; offC <= cellC; offC++){
      for(let offR = cellR - height + 1; offR <= cellR; offR++){
        const cells = [];
        let ok = true;
        outer: for(let dr = 0; dr < height; dr++){
          for(let dc = 0; dc < width; dc++){
            const cc = offC + dc, rr = offR + dr;
            if(!isValidCell(cc, rr)){ ok = false; break outer; }
            cells.push([cc, rr]);
          }
        }
        if(!ok) continue;
        // internal walls: check each adjacent pair inside the rectangle
        for(let dr = 0; dr < height && ok; dr++){
          for(let dc = 0; dc < width; dc++){
            const cc = offC + dc, rr = offR + dr;
            if(dc + 1 < width && !edgeAllowed(cc, rr, cc+1, rr)){ ok = false; break; }
            if(dr + 1 < height && !edgeAllowed(cc, rr, cc, rr+1)){ ok = false; break; }
          }
        }
        if(!ok) continue;
        yield cells;
      }
    }
  }
}

// all valid placements covering (cellC,cellR) right now, given isFree(c,r) reflecting the
// current search state (active AND not yet claimed by another piece). Yielded lazily: for
// free-form mode especially, this matters -- without a size rule, sizes near half the grid
// can have an astronomical number of possible regions, but the search usually only needs
// the first handful of candidates (often much smaller pieces) to make progress. Building
// the full list eagerly before trying any of them would mean paying that cost every time,
// even when the very first candidate leads straight to a solution.
//
// forcedSize (optional): once the match rule has locked in a required shape, every
// candidate must be exactly that shape's size -- anything else is guaranteed rejection
// regardless of what it looks like. Without this, backtracking would still fully generate
// (and then throw away) every other size for every cell it revisits, which is exactly the
// kind of "enumerate everything just to reject it" cost this function exists to avoid.
// An area number on the target cell itself is an even more direct version of the same
// thing and takes priority when present, since it pins the size down regardless of match.
// allowedSize (optional): a predicate on piece size, supplied by the solver when an area-relation wall
// (lt / gt / diff) next to the target cell already has its other side placed -- sizes that cannot
// satisfy it are skipped without being enumerated at all.
function* candidatesForCell(ctx, cellC, cellR, isFree, forcedSize, allowedSize){
  const tick = ctx.tick || null;
  const cellArea = ctx.requiredAreaAt(cellC, cellR);
  const effectiveForcedSize = cellArea != null ? cellArea : forcedSize;
  if(ctx.useBank){
    for(const ori of ctx.bankOrientations){
      const size = ori.cells.length;
      if(effectiveForcedSize != null && size !== effectiveForcedSize) continue;
      if(size < ctx.sizeLo || size > ctx.sizeHi) continue;
      if(allowedSize && !allowedSize(size)) continue;
      // try aligning each cell of this orientation onto the target, in turn
      for(const [dx,dy] of ori.cells){
        if(tick) tick();
        const offC = cellC - dx, offR = cellR - dy;
        const translated = ori.cells.map(([x,y]) => [x+offC, y+offR]);
        let ok = true;
        for(const [c,r] of translated){ if(!isFree(c,r)){ ok = false; break; } }
        if(!ok) continue;
        const local = new Set(translated.map(([c,r]) => `${c},${r}`));
        for(const [c,r] of translated){
          if(local.has(`${c+1},${r}`) && !ctx.edgeAllowed(c,r,c+1,r)){ ok = false; break; }
          if(local.has(`${c},${r+1}`) && !ctx.edgeAllowed(c,r,c,r+1)){ ok = false; break; }
        }
        if(!ok) continue;
        if(!passesMarkers(translated, ori.canonicalKey, ctx)) continue;
        yield { cells: translated, shapeId: ori.shapeId, canonicalKey: ori.canonicalKey };
      }
    }
    return;
  }
  // free-form: a forced size (area number, or the Match lock) must still respect the size rules -- an area
  // number of 5 under 'max 3' (or under a max-region-size limit) can never be satisfied.
  if(effectiveForcedSize != null && (effectiveForcedSize < ctx.sizeLo || effectiveForcedSize > ctx.sizeHi)) return;
  // if this cell is provably paired with another (see forcedPairPartner above) and that
  // partner is still free, every valid candidate must include both.
  const cellKeyStr = `${cellC},${cellR}`;
  const partnerKey = ctx.forcedPairPartner.get(cellKeyStr);
  if(partnerKey != null){
    const [pc, pr] = partnerKey.split(',').map(Number);
    if(isFree(pc, pr)){
      if(effectiveForcedSize != null){
        // every valid piece contains both cells, so enumerate the pieces that contain this cell AND reach the
        // partner (growth is pruned once the partner can no longer be reached). This must not be narrowed to
        // pieces containing one particular shortest path between the two: a piece may connect them another way.
        const pairSource = ctx.hasLinks
          ? enumerateLinkedRegions([[cellC,cellR]], effectiveForcedSize, isFree, ctx.edgeAllowed, ctx, tick, partnerKey, partialOkFor(ctx, isFree))
          : enumerateConnectedSubsetsFrom([[cellC,cellR]], effectiveForcedSize, isFree, ctx.edgeAllowed, tick, partnerKey, partialOkFor(ctx, isFree));
        for(const cells of pairSource){
          if(tick) tick();
          const ck = canonicalShapeKey(cells);
          if(!passesMarkers(cells, ck, ctx)) continue;
          yield { cells, shapeId: null, canonicalKey: ck };
        }
      }
      return;
    }
  }
  const pOk = partialOkFor(ctx, isFree);
  const lo = effectiveForcedSize != null ? effectiveForcedSize : ctx.sizeLo;
  const hi = effectiveForcedSize != null ? effectiveForcedSize : Math.min(ctx.sizeHi, ctx.totalActive);
  for(let size = lo; size <= hi; size++){
    if(allowedSize && !allowedSize(size)) continue;
    const source = ctx.boxyRule
      ? enumerateRectanglesContaining(cellC, cellR, size, isFree, ctx.edgeAllowed)
      : ctx.hasLinks
        ? enumerateLinkedRegions([[cellC,cellR]], size, isFree, ctx.edgeAllowed, ctx, tick, null, pOk)
        : enumerateConnectedSubsetsContaining([cellC,cellR], size, isFree, ctx.edgeAllowed, tick, pOk);
    for(const cells of source){
      if(tick) tick();
      const ck = canonicalShapeKey(cells);
      if(!passesMarkers(cells, ck, ctx)) continue;
      yield { cells, shapeId: null, canonicalKey: ck };
    }
  }
}

// ---- exact-cover solver (generator, yields progress / solution / budget-exceeded) ----

// ---- search-time options (used by the deduction solver; plain solvePuzzle callers never need them) ----
const nowMs = (typeof performance !== 'undefined' && performance.now) ? () => performance.now() : () => Date.now();
const SEARCH_TIMEOUT = { timeout: true };

// derives a context with extra constraints layered on the base one, without touching the base:
//   opts.extraWalls  Set of 'v:c,r' / 'h:c,r' keys: extra physical walls (the two cells end up in different pieces)
//   opts.links       [[c1,r1,c2,r2], ...] adjacent cell pairs that must be in the SAME piece
//   opts.deadline    nowMs() timestamp after which the search throws SEARCH_TIMEOUT (turned into a 'timeout' event)
// v90: the must-link groups of `links` (plus a flag for a link across a wall) written into the context d
function linkGroupsInto(d, links){
  const parent = new Map();
  const find = k => { let root = k; while(parent.has(root) && parent.get(root) !== root) root = parent.get(root); return root; };
  d.linkAcrossWall = false;
  for(const [c1,r1,c2,r2] of links){
    const a = `${c1},${r1}`, b = `${c2},${r2}`;
    if(!parent.has(a)) parent.set(a, a);
    if(!parent.has(b)) parent.set(b, b);
    const ra = find(a), rb = find(b);
    if(ra !== rb) parent.set(ra, rb);
    if(!d.edgeAllowed(c1,r1,c2,r2)) d.linkAcrossWall = true;               // a link across a wall can never be satisfied
  }
  d.linkRep = new Map();
  d.linkMembers = new Map();
  for(const k of parent.keys()){
    const rep = find(k);
    d.linkRep.set(k, rep);
    if(!d.linkMembers.has(rep)) d.linkMembers.set(rep, []);
    const [c,r] = k.split(',').map(Number);
    d.linkMembers.get(rep).push([c,r]);
  }
  d.hasLinks = true;
}
function deriveContext(ctx, opts){
  if(!opts) return ctx;
  const hasWalls = !!(opts.extraWalls && opts.extraWalls.size > 0);
  const hasLinks = !!(opts.links && opts.links.length > 0) || (hasWalls && !!(ctx.puzzleLinks && ctx.puzzleLinks.length));   // v90
  if(!hasWalls && !hasLinks && opts.deadline == null) return ctx;
  const d = Object.assign({}, ctx);
  if(hasWalls){
    const base = ctx.edgeAllowed, extra = opts.extraWalls;
    d.edgeAllowed = (c1,r1,c2,r2) => {
      if(!base(c1,r1,c2,r2)) return false;
      if(r1 === r2) return !extra.has(`v:${Math.min(c1,c2)},${r1}`);
      return !extra.has(`h:${c1},${Math.min(r1,r2)}`);
    };
  }
  if(hasLinks) linkGroupsInto(d, (ctx.puzzleLinks || []).concat(opts.links || []));     // v90: + the puzzle's own links
  if(opts.deadline != null){
    let n = 0;
    const deadline = opts.deadline;
    d.tick = () => { if((++n & 63) === 0 && nowMs() > deadline) throw SEARCH_TIMEOUT; };
  }
  return d;
}

// specialEdges: one entry per hand-placed wall that carries a relation between the two pieces it
// separates: { c1, r1, c2, r2, kind, value? } where (c1,r1)/(c2,r2) are the two cells either side of
// the wall and kind is one of
//   'delta'   the pieces must be different shapes
//   'gemini'  the pieces must be the same shape
//   'lt'      area of the piece on (c1,r1) is LESS than the area of the piece on (c2,r2)
//   'gt'      area of the piece on (c1,r1) is GREATER than the area of the piece on (c2,r2)
//   'diff'    |area1 - area2| === value   (value 0..9; 0 means equal areas)
// For a 'v:c,r' wall (c1,r1) is the left cell; for an 'h:c,r' wall it is the top cell.
// Every wall kind is also a physical barrier -- that is handled by ctx.edgeAllowed, not here.
//
// Events yielded: { type:'solution', pieces } | { type:'progress', nodes, fraction, rootBranches } |
//                 { type:'budget-exceeded', nodes, fraction }
// `fraction` is a rough 0..1 estimate of how much of the search is done (null = cannot be estimated); see the
// progress-estimate comment inside. Internal option opts.rootCountOnly (used for that estimate) makes the call just
// count the viable first pieces and yield one { type:'root-count', n } event, n being null when there are too many to count.
//
// Optional search-time constraints in opts (all additive; see deriveContext): extraWalls, links, deadline, and
//   opts.focus  [[c,r], ...]  cells to search around first: the next cell to cover is the uncovered one closest to
//                             them, so contradictions that come from the neighbourhood of a decision show up early.
// An extra event { type:'timeout', nodes } is yielded (and the search stops) when opts.deadline passes.
// ============================================================================================================
// v25: counting facts for MATCH (every piece has the same shape) and MISMATCH (every piece has a different shape).
// Pure functions of the context: they hold in EVERY valid tiling, so the exact search uses them as 'return before searching'
// shortcuts and the deduction uses them to rule sizes out. All numbers are OVER-estimates (more possibilities than there
// really are), so 'impossible' is always certain.
// ============================================================================================================
// number of free polyominoes (rotations / reflections count once) with n cells, n = 0..10 (OEIS A000105; bigger n: unknown = 'any')
const v25QuickCache = new WeakMap();
let FREE_BASE_CACHE = null; const FREE_FULL_CACHE = [];
const FREE_POLY_COUNT = [0, 1, 1, 2, 5, 12, 35, 108, 369, 1285, 4655];
// rectangles with k cells (a <= b): as shapes, optionally only those that fit the w x h grid (turned or not)
function rectShapesOf(k, w, h, fitBoard){
  let n = 0;
  for(let a = 1; a * a <= k; a++) if(k % a === 0){ const b = k / a; if(!fitBoard || (a <= Math.min(w, h) && b <= Math.max(w, h))) n++; }
  return n;
}
// what the grid says about the pieces: active tiles, area numbers, stamp shapes, roses per type, symbols (for Solitude)
function gatherFacts(ctx, w, h){
  const f = { T: 0, areaVals: new Set(), stampKeys: new Map(), roseCounts: new Map(), symbols: 0 };
  for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
    if(!ctx.isActive(c, r)) continue;
    f.T++;
    const a = ctx.requiredAreaAt(c, r); if(a != null) f.areaVals.add(a);
    const k = ctx.requiredShapeAt(c, r); if(k != null && !f.stampKeys.has(k)) f.stampKeys.set(k, k.split('|').length);
    const t = ctx.roseTypeAt(c, r); if(t != null) f.roseCounts.set(t, (f.roseCounts.get(t) || 0) + 1);
    f.symbols += symbolCountAt(c, r, ctx);
  }
  return f;
}
// MATCH: all pieces have the same size s. Returns the sizes s that are still possible ([] = impossible).
function matchSizeCandidates(ctx, f){
  const T = f.T;
  let lo = Math.max(ctx.sizeLo, 1); const hi = Math.min(ctx.sizeHi, T);
  let sizes = [];
  for(let s = lo; s <= hi; s++) if(T % s === 0) sizes.push(s);   // the pieces tile the board: s divides the tile count
  if(f.areaVals.size > 1 || f.stampKeys.size > 1) return [];     // two different area numbers / two different stamp shapes: no common piece
  if(f.areaVals.size === 1){ const a = [...f.areaVals][0]; sizes = sizes.filter(s => s === a); }
  if(f.stampKeys.size === 1){ const m = [...f.stampKeys.values()][0]; sizes = sizes.filter(s => s === m); }
  else if(ctx.useBank){ const bs = new Set(ctx.bankOrientations.map(o => o.cells.length)); sizes = sizes.filter(s => bs.has(s)); }
  if(ctx.activeRoseTypes.size > 0){                          // n roses per type = n pieces, so s = T / n
    if(f.roseCounts.size < ctx.activeRoseTypes.size) return [];
    const counts = [...f.roseCounts.values()], n = counts[0];
    if(counts.some(c => c !== n)) return [];
    sizes = sizes.filter(s => T / s === n);
  }
  if(ctx.solitudeRule) sizes = sizes.filter(s => f.symbols > 0 && T / s === f.symbols);   // one symbol per piece: pieces = symbols
  if(ctx.maxRegions != null) sizes = sizes.filter(s => T / s <= ctx.maxRegions);
  return sizes;
}
// MISMATCH: all pieces have different shapes. A piece of k cells uses up one of the (few) shapes with k cells, so the
// pieces' sizes must be a way of covering the T tiles with at most q(k) pieces of k cells. Returns { ok, sizes }:
// ok = false when no cover exists; sizes = the sizes that occur in at least one cover (null = no restriction found).
function mismatchSizeInfo(ctx, w, h, f){
  const T = f.T;
  let lo = Math.max(ctx.sizeLo, 1); const hi = Math.min(ctx.sizeHi, T);
  if(lo > hi) return { ok: false, sizes: null };
  const q = new Array(hi + 1).fill(0);                       // q[k] = how many different shapes with k cells a piece could have
  if(ctx.useBank){
    const per = new Map();
    const add = (key, cells) => {
      const n = cells.length; if(n < lo || n > hi) return;
      const rect = isRectangular(cells);
      if((ctx.boxyRule && !rect) || (ctx.nonBoxyRule && rect)) return;
      if(!per.has(n)) per.set(n, new Set()); per.get(n).add(key);
    };
    for(const o of ctx.bankOrientations) add(o.canonicalKey, o.cells);
    for(const [key] of f.stampKeys) add(key, key.split('|').map(s => s.split(',').map(Number)));     // a stamp's shape need not be in the bank
    for(const [n, set] of per) q[n] = set.size;
  } else {
    for(let k = lo; k <= hi; k++){
      let n = k < FREE_POLY_COUNT.length ? FREE_POLY_COUNT[k] : Infinity;
      if(ctx.boxyRule) n = rectShapesOf(k, w, h, true);
      else if(ctx.nonBoxyRule && n !== Infinity) n -= rectShapesOf(k, w, h, false);
      if(ctx.banInfo) n = Math.min(n, ctx.banInfo.countAt(k));
      q[k] = n;
    }
  }
  const qq = k => Math.min(q[k], Math.floor(T / k));
  let total = 0; for(let k = lo; k <= hi; k++) total += qq(k);
  if(ctx.activeRoseTypes.size > 0 && f.roseCounts.size === ctx.activeRoseTypes.size){
    const counts = [...f.roseCounts.values()];
    if(counts.every(c => c === counts[0]) && counts[0] > total) return { ok: false, sizes: null };   // more pieces than different shapes
  }
  const cover = skip => {                                    // which totals can be reached (one shape fewer of size `skip`)
    let reach = new Uint8Array(T + 1); reach[0] = 1;
    for(let k = lo; k <= hi; k++){
      const m = qq(k) - (k === skip ? 1 : 0);
      if(m <= 0) continue;
      const next = reach.slice();
      for(let s = 0; s <= T; s++){ if(!reach[s]) continue; for(let c = 1, t = s + k; c <= m && t <= T; c++, t += k) next[t] = 1; }
      reach = next;
    }
    return reach;
  };
  if(!cover(-1)[T]) return { ok: false, sizes: null };
  let sizes = null;
  if(hi - lo + 1 <= 40){
    const used = [];
    for(let k = lo; k <= hi; k++){ if(qq(k) <= 0) continue; if(cover(k)[T - k]) used.push(k); }
    if(used.length < hi - lo + 1) sizes = used;
  }
  return { ok: true, sizes, q: q.map((n, k) => k >= lo ? qq(k) : 0) };       // v62: the per-size counts too
}

// ============================================================================================================
// v26: counting facts for MINIMUM / MAXIMUM / RANGE (and Precision) of the piece size.
// Pure functions of (tile count, lowest size, highest size): they hold in EVERY valid tiling.
//   rangeCover(T, lo, hi)  -> { ok, usable: sorted sizes that occur in SOME cover of T tiles by pieces of lo..hi cells,
//                               reach[m]: m tiles can be covered by pieces of usable sizes (reach[0] = 1),
//                               minN[m] / maxN[m]: fewest / most pieces such a cover of m tiles can have }
// ============================================================================================================
function rangeCover(T, lo, hi, allowed){
  lo = Math.max(lo, 1); hi = Math.min(hi, T);
  if(lo > hi) return { ok: false };
  const sizes = []; for(let k = lo; k <= hi; k++) if(!allowed || allowed.has(k)) sizes.push(k);
  const dp = (list) => {
    const reach = new Uint8Array(T + 1), minN = new Int32Array(T + 1).fill(1e9), maxN = new Int32Array(T + 1).fill(-1);
    reach[0] = 1; minN[0] = 0; maxN[0] = 0;
    for(let m = 1; m <= T; m++){
      for(const k of list){
        if(k > m) break;
        if(!reach[m - k]) continue;
        reach[m] = 1;
        if(minN[m - k] + 1 < minN[m]) minN[m] = minN[m - k] + 1;
        if(maxN[m - k] + 1 > maxN[m]) maxN[m] = maxN[m - k] + 1;
      }
    }
    return { reach, minN, maxN };
  };
  const first = dp(sizes);
  if(!first.reach[T]) return { ok: false };
  // a size k is usable when the other T - k tiles can still be covered
  const usable = sizes.filter(k => first.reach[T - k]);
  const second = usable.length === sizes.length ? first : dp(usable);
  return { ok: true, usable, reach: second.reach, minN: second.minN, maxN: second.maxN };
}

function* solvePuzzle(puzzleW, puzzleH, ctx, specialEdges, nodeBudget, opts){
  const cellKey = (c,r) => `${c},${r}`;
  const baseCtx = ctx;
  ctx = deriveContext(baseCtx, opts);
  if(ctx.linkAcrossWall) return;

  const activeCells = [];
  for(let r=0; r<puzzleH; r++)
    for(let c=0; c<puzzleW; c++)
      if(ctx.isActive(c,r)) activeCells.push(cellKey(c,r));

  const totalActive = activeCells.length;
  if(totalActive === 0){ yield { type:'solution', pieces: [] }; return; }

  // focus: distance (through active cells, ignoring walls) from the cells the search should start around
  // opts.focusMode: 'near' (default when focus is given) orders every pick by distance from the focus cells;
  // 'first' only covers the focus cells first and then uses the normal ordering (fewest free neighbours).
  const focusFirst = (opts && opts.focus && opts.focusMode === 'first') ? opts.focus.map(([c,r]) => cellKey(c,r)) : null;
  let focusDist = null;
  if(opts && opts.focus && opts.focus.length && opts.focusMode !== 'first' && opts.focusMode !== 'none'){
    focusDist = new Map();
    const queue = [];
    for(const [c,r] of opts.focus){
      const k = cellKey(c,r);
      if(ctx.isActive(c,r) && !focusDist.has(k)){ focusDist.set(k, 0); queue.push([c,r]); }
    }
    for(let qi = 0; qi < queue.length; qi++){
      const [c,r] = queue[qi];
      const d = focusDist.get(cellKey(c,r));
      for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nc = c+dc, nr = r+dr, nk = cellKey(nc,nr);
        if(!ctx.isActive(nc,nr) || focusDist.has(nk)) continue;
        focusDist.set(nk, d+1); queue.push([nc,nr]);
      }
    }
  }

  // cheap, always-valid shortcut (v26): no way to cover the board with pieces of the allowed sizes (generalises the fixed-size test below)
  if(ctx.rangeInfeasible) return;
  if(ctx.countInfeasible) return;                                                    // v104

  // cheap, always-valid shortcut: with a fixed exact size, the total active cell count
  // must be a multiple of it, or no tiling can possibly exist -- skip the search entirely.
  if(ctx.sizeLo === ctx.sizeHi && totalActive % ctx.sizeLo !== 0){
    return;
  }

  // cheap, always-valid shortcut: every piece needs exactly one rose of each active type,
  // so every active rose type must appear the same number of times on the grid (that
  // common count is necessarily the number of pieces in any valid tiling).
  if(ctx.activeRoseTypes.size > 0){
    const counts = [...ctx.roseCountByType.values()];
    if(counts.some(c => c !== counts[0])) return;
  }

  // cheap, always-valid shortcut: solitude requires every piece to have exactly one
  // symbol, so if there are no symbols anywhere on the grid, no tiling can satisfy it.
  if(ctx.solitudeRule){
    let totalSymbols = 0;
    for(const ck of activeCells){
      const [c,r] = ck.split(',').map(Number);
      totalSymbols += symbolCountAt(c,r,ctx);
    }
    if(totalSymbols === 0) return;
  }

  // cheap, always-valid shortcut: boxy and non-boxy contradict each other (every piece is a
  // rectangle vs. no piece is), so with at least one piece neither tiling can exist.
  if(ctx.boxyRule && ctx.nonBoxyRule) return;

  // cheap, always-valid shortcut: every piece of 1 or 2 cells is a rectangle, so non-boxy needs
  // pieces of at least 3 cells.
  if(ctx.nonBoxyRule && ctx.sizeHi < 3) return;

  // cheap, always-valid shortcut: mismatch requires every piece to have a distinct shape;
  // with a fixed piece count (known from a fixed precision) and a fixed shape bank, there
  // must be at least that many distinct shapes available or no tiling can exist.
  if(ctx.mismatchRule && ctx.useBank && ctx.sizeLo === ctx.sizeHi){
    const pieceCount = totalActive / ctx.sizeLo;
    const distinctShapes = new Set(ctx.bankOrientations.map(o => o.canonicalKey)).size;
    if(pieceCount > distinctShapes) return;
  }

  // cheap, always-valid shortcuts (v25) for Match / Mismatch, from counting alone:
  //  - Match: all pieces have the same size, which must divide the tile count and agree with the size limits, the bank, area numbers,
  //    stamps and the rose piece count; Mismatch: there must be enough different shapes of the right sizes to cover the board;
  //    both together allow a single piece only.
  if(ctx.matchRule || ctx.mismatchRule){
    let q = v25QuickCache.get(ctx);
    if(q === undefined){
      const f25 = gatherFacts(ctx, puzzleW, puzzleH);
      q = { ok: true };
      if(ctx.matchRule && matchSizeCandidates(ctx, f25).length === 0) q.ok = false;
      if(ctx.mismatchRule && !mismatchSizeInfo(ctx, puzzleW, puzzleH, f25).ok) q.ok = false;
      if(ctx.matchRule && ctx.mismatchRule && (f25.T < ctx.sizeLo || f25.T > ctx.sizeHi)) q.ok = false;
      v25QuickCache.set(ctx, q);
    }
    if(!q.ok) return;
  }

  // ---- 'max regions' (solver-only limit, see buildSolverContext) ----
  // Every piece has at most maxAvailSize cells, so covering R more cells needs at least ceil(R / maxAvailSize)
  // more pieces. That lower bound prunes hopelessly fragmented branches long before they are explored, and
  // (via the size filter below) lets candidate generation skip piece sizes that can no longer fit the budget.
  const maxRegions = ctx.maxRegions != null ? ctx.maxRegions : null;
  let maxAvailSize = Math.min(ctx.sizeHi, totalActive);
  if(ctx.useBank){
    let m = 0;
    for(const o of ctx.bankOrientations){
      const n = o.cells.length;
      if(n >= ctx.sizeLo && n <= maxAvailSize && n > m) m = n;
    }
    maxAvailSize = m;
  }
  // can `remaining` cells still be covered when `placed` pieces are down and no future piece exceeds `hi` cells?
  function regionCountOk(placed, remaining, hi){
    if(remaining <= 0) return placed <= maxRegions;
    if(hi < 1) return false;
    return placed + Math.ceil(remaining / hi) <= maxRegions;
  }
  // largest size any piece placed AFTER one of `sz` cells can have: under Match every piece is the same size
  let matchShapeSize = null;             // set once the first piece is placed, when matchRule is on
  function hiAfterFor(sz){
    if(ctx.matchRule) return matchShapeSize !== null ? matchShapeSize : sz;
    return maxAvailSize;
  }
  if(maxRegions !== null && !regionCountOk(0, totalActive, maxAvailSize)) return;

  // cheap, always-valid shortcuts for the area-relation walls (lt / gt / diff). Whether a relation
  // can ever hold depends only on which piece sizes are available at all, so rule out hopeless
  // layouts up front instead of letting the search discover it one tiling at a time:
  //  - every piece has the same area when Match is on, or when the size range / bank offers only
  //    one size, so '<', '>' and a non-zero difference can never be satisfied;
  //  - 'diff N' needs two available sizes exactly N apart;
  //  - if both cells of a wall carry area numbers the relation is already decided.
  if(specialEdges && specialEdges.length){
    const hiSize = Math.min(ctx.sizeHi, totalActive);
    let bankSizes = null;
    if(ctx.useBank){
      bankSizes = new Set();
      for(const o of ctx.bankOrientations){
        const n = o.cells.length;
        if(n >= ctx.sizeLo && n <= hiSize) bankSizes.add(n);
      }
    }
    const sizesDifferingBy = n => {            // can two pieces differ in area by exactly n (n >= 1)?
      if(ctx.matchRule) return false;
      if(bankSizes){ for(const a of bankSizes) if(bankSizes.has(a + n)) return true; return false; }
      return hiSize - ctx.sizeLo >= n;
    };
    for(const e of specialEdges){
      if(e.kind === 'lt' || e.kind === 'gt'){
        // v39: an arrow needs two DIFFERENT available sizes (not two sizes exactly 1 apart: a bank {1,3} is fine)
        if(ctx.matchRule) return;
        if(bankSizes ? bankSizes.size < 2 : hiSize - ctx.sizeLo < 1) return;
      } else if(e.kind === 'diff' && e.value > 0){
        if(!sizesDifferingBy(e.value)) return;
      } else continue;
      const a1 = ctx.requiredAreaAt(e.c1, e.r1), a2 = ctx.requiredAreaAt(e.c2, e.r2);
      if(a1 != null && a2 != null){
        if(e.kind === 'lt' && !(a1 < a2)) return;
        if(e.kind === 'gt' && !(a1 > a2)) return;
        if(e.kind === 'diff' && Math.abs(a1 - a2) !== e.value) return;
      }
    }
    // diff0 with two different area numbers is also decided up front
    for(const e of specialEdges){
      if(e.kind !== 'diff' || e.value !== 0) continue;
      const a1 = ctx.requiredAreaAt(e.c1, e.r1), a2 = ctx.requiredAreaAt(e.c2, e.r2);
      if(a1 != null && a2 != null && a1 !== a2) return;
    }
  }

  const specialNeighbors = new Map();
  function addSpecial(c1,r1,c2,r2,kind,value){
    const k1 = cellKey(c1,r1), k2 = cellKey(c2,r2);
    if(!specialNeighbors.has(k1)) specialNeighbors.set(k1, []);
    if(!specialNeighbors.has(k2)) specialNeighbors.set(k2, []);
    if(kind === 'lt' || kind === 'gt'){
      // directional: the second cell sees the relation from its own side, i.e. flipped
      specialNeighbors.get(k1).push({ nk:k2, kind });
      specialNeighbors.get(k2).push({ nk:k1, kind: kind === 'lt' ? 'gt' : 'lt' });
    } else {
      // symmetric: delta, gemini, diff
      specialNeighbors.get(k1).push({ nk:k2, kind, value });
      specialNeighbors.get(k2).push({ nk:k1, kind, value });
    }
  }
  (specialEdges || []).forEach(e => addSpecial(e.c1, e.r1, e.c2, e.r2, e.kind, e.value));

  const hasAreaRelations = (specialEdges || []).some(e => e.kind === 'lt' || e.kind === 'gt' || e.kind === 'diff');
  const AREA_KINDS = { lt:1, gt:1, diff:1 };
  // the size relation `kind` imposes on THIS cell's piece, given the already-placed piece of size n next to it
  function sizePredicate(kind, n, value){
    if(kind === 'lt') return sz => sz < n;
    if(kind === 'gt') return sz => sz > n;
    return sz => Math.abs(sz - n) === value;
  }

  const coverGrid = {};
  let coveredCount = 0;
  let nodes = 0;
  let placeCounter = 0;
  let matchShapeKey = null;              // set once the first piece is placed, when matchRule is on
  // (matchShapeSize -- its size, so later cells can skip straight to it -- is declared with the region-count helpers above)
  let placedCount = 0;                   // pieces currently on the grid
  const usedSizes = new Set();           // v90: sizes already used, when heteroRule is on
  const usedShapeKeys = new Set();       // shapes already used anywhere, when mismatchRule is on

  function isFree(c,r){ return ctx.isActive(c,r) && !coverGrid[cellKey(c,r)]; }

  // cheap structural proxy for "most constrained cell": fewest reachable free neighbors.
  // (a true count of valid placements would require generating candidates for every
  // uncovered cell just to pick one, which is exactly the up-front cost we're avoiding.)
  function chooseNextCell(){
    if(focusFirst){
      for(const fk of focusFirst) if(!coverGrid[fk]) return fk;
    }
    let best = null, bestScore = Infinity, bestDist = Infinity;
    for(const ck of activeCells){
      if(coverGrid[ck]) continue;
      const [c,r] = ck.split(',').map(Number);
      let score = 0;
      for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
        if(isFree(c+dc,r+dr) && ctx.edgeAllowed(c,r,c+dc,r+dr)) score++;
      }
      if(focusDist){
        const d = focusDist.has(ck) ? focusDist.get(ck) : 1e9;
        if(d < bestDist || (d === bestDist && score < bestScore)){ bestDist = d; bestScore = score; best = ck; }
        continue;
      }
      if(score < bestScore){ bestScore = score; best = ck; if(bestScore === 0) break; }
    }
    return best;
  }

  // predicate on the size of the piece covering cell `ck`, from the area-relation walls whose other
  // side is already placed (null when there is nothing to restrict)
  function allowedSizeFor(ck){
    const specials = specialNeighbors.get(ck);
    if(!specials) return null;
    let preds = null;
    for(const { nk, kind, value } of specials){
      if(!AREA_KINDS[kind]) continue;
      const other = coverGrid[nk];
      if(!other) continue;
      (preds || (preds = [])).push(sizePredicate(kind, other.cellCount, value));
    }
    if(!preds) return null;
    return sz => { for(const f of preds) if(!f(sz)) return false; return true; };
  }

  // forward check: after placing p, every still-uncovered cell across an area-relation wall from p
  // must have SOME piece size left that satisfies the relation (and fits in the remaining cells).
  const bankSizeSet = ctx.useBank ? new Set(ctx.bankOrientations.map(o => o.cells.length)) : null;
  function forwardCheckOk(p){
    const remaining = totalActive - coveredCount - p.cells.length;
    const hiEff = Math.min(ctx.sizeHi, remaining);
    for(const [c,r] of p.cells){
      const specials = specialNeighbors.get(cellKey(c,r));
      if(!specials) continue;
      for(const { nk, kind, value } of specials){
        if(!AREA_KINDS[kind] || coverGrid[nk]) continue;
        // `kind` is the relation p's piece must have TO the neighbor's piece, so the neighbor's size
        // must satisfy the flipped relation against p's size
        const pred = sizePredicate(kind === 'lt' ? 'gt' : kind === 'gt' ? 'lt' : kind, p.cells.length, value);
        const [nc, nr] = nk.split(',').map(Number);
        const fixed = ctx.requiredAreaAt(nc, nr);
        if(fixed != null){ if(!pred(fixed) || fixed > remaining) return false; continue; }
        if(matchShapeSize !== null && ctx.matchRule){ if(!pred(matchShapeSize)) return false; continue; }
        let ok = false;
        for(let sz = ctx.sizeLo; sz <= hiEff; sz++){
          if(bankSizeSet && !bankSizeSet.has(sz)) continue;
          if(pred(sz)){ ok = true; break; }
        }
        if(!ok) return false;
      }
    }
    return true;
  }

  function specialOk(p){
    for(const [c,r] of p.cells){
      const specials = specialNeighbors.get(cellKey(c,r));
      if(!specials) continue;
      for(const { nk, kind, value } of specials){
        const other = coverGrid[nk];
        if(!other) continue;
        if(kind === 'delta'  && other.canonicalKey === p.canonicalKey) return false;
        if(kind === 'gemini' && other.canonicalKey !== p.canonicalKey) return false;
        if(kind === 'lt'     && !(p.cells.length < other.cellCount)) return false;
        if(kind === 'gt'     && !(p.cells.length > other.cellCount)) return false;
        if(kind === 'diff'   && Math.abs(p.cells.length - other.cellCount) !== value) return false;
      }
    }
    return true;
  }

  // mingle rules are "ambient": unlike the special wall relations (only at hand-placed walls), they apply
  // to every orthogonally-adjacent pair of DIFFERENT pieces anywhere on the grid, wall or not.
  function mingleOk(p){
    if(!ctx.mingleShapeRule && !ctx.mingleAreaRule) return true;
    const cellSet = new Set(p.cells.map(([c,r]) => cellKey(c,r)));
    for(const [c,r] of p.cells){
      for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nk = cellKey(c+dc, r+dr);
        if(cellSet.has(nk)) continue;
        const other = coverGrid[nk];
        if(!other) continue;
        if(ctx.mingleShapeRule && other.canonicalKey === p.canonicalKey) return false;
        if(ctx.mingleAreaRule && other.cellCount === p.cells.length) return false;
      }
    }
    return true;
  }

  // ---- wall-pattern rules: bricky / loopy (grid vertices), palisade (tiles), watchtower (vertices) ----
  // An edge between two active cells is a WALL when they end up in different pieces (hand-placed walls always
  // are). While the search runs it is: 1 = certainly a wall (hand/decided wall, or exactly one side already
  // covered -- the other side then belongs to a later piece), 0 = certainly the same piece, 2 = not known yet.
  // The outline (and any empty tile) counts as a wall for palisade, bricky and loopy. Watchtowers only count pieces.
  function edgeState(c1,r1,c2,r2){
    if(!ctx.edgeAllowed(c1,r1,c2,r2)) return 1;
    const k1 = cellKey(c1,r1), k2 = cellKey(c2,r2);
    const a = coverGrid[k1], b = coverGrid[k2];
    if(a && b) return a.placementId === b.placementId ? 0 : 1;
    if(a || b) return 1;
    if(ctx.hasLinks){ const ra = ctx.linkRep.get(k1); if(ra !== undefined && ra === ctx.linkRep.get(k2)) return 0; }
    return 2;
  }
  // one of the four segments meeting at a grid point: a wall when it separates two different pieces, or a piece
  // from the outline / an empty tile; two empty tiles side by side have no wall between them
  function segState(c1,r1,c2,r2){
    const a = ctx.isActive(c1,r1), b = ctx.isActive(c2,r2);
    if(!a && !b) return 0;
    if(a !== b) return 1;
    return edgeState(c1,r1,c2,r2);
  }
  function vertexOk(vx,vy){
    const act = (c,r) => ctx.isActive(c,r);
    if(ctx.brickyRule || ctx.loopyRule){
      let W = 0, U = 0;
      for(const s of [segState(vx-1,vy-1,vx,vy-1), segState(vx,vy-1,vx,vy), segState(vx-1,vy,vx,vy), segState(vx-1,vy-1,vx-1,vy)]){
        if(s === 1) W++; else if(s === 2) U++;
      }
      if(ctx.brickyRule && W === 4) return false;              // four walls meet here
      if(ctx.loopyRule && U === 0 && W === 3) return false;    // exactly three walls meet here
    }
    const tower = ctx.watchtowers.get(`${vx},${vy}`);
    if(tower != null){
      const ids = new Set(); let uncovered = 0;
      for(const [c,r] of [[vx-1,vy-1],[vx,vy-1],[vx-1,vy],[vx,vy]]){
        if(!act(c,r)) continue;
        const g = coverGrid[cellKey(c,r)];
        if(g) ids.add(g.placementId); else uncovered++;
      }
      if(ids.size + (uncovered > 0 ? 1 : 0) > tower || ids.size + uncovered < tower) return false;
    }
    return true;
  }
  function palisadeOk(c,r){
    const type = ctx.palisades.get(`${c},${r}`);
    if(type == null || !ctx.isActive(c,r)) return true;
    const st = [[0,-1],[1,0],[0,1],[-1,0]].map(([dc,dr]) => ctx.isActive(c+dc,r+dr) ? edgeState(c,r,c+dc,r+dr) : 1);   // N E S W; a side on the outline / next to an empty tile is a wall
    const unk = []; st.forEach((v,i) => { if(v === 2) unk.push(i); });
    for(let m = 0; m < (1 << unk.length); m++){
      const sd = st.slice(); unk.forEach((i,j) => { sd[i] = (m >> j) & 1; });
      const n = sd[0] + sd[1] + sd[2] + sd[3];
      const ok = type === '0' ? n === 0 : type === '1' ? n === 1 : type === '3' ? n === 3 : type === '4' ? n === 4
               : type === '2c' ? (n === 2 && sd[0] + sd[2] === 1) : (n === 2 && (sd[0] + sd[2] === 2 || sd[1] + sd[3] === 2));
      if(ok) return true;
    }
    return false;
  }
  // v89 / v91: Wally: at most 2 neighbours in the own piece (the outline and empty tiles count as neighbours outside it) = no T tetromino
  function wallyOk(c,r){
    if(!ctx.isActive(c,r)) return true;
    let n = 0;
    for(const [dc,dr] of [[0,-1],[1,0],[0,1],[-1,0]]) if(!ctx.isActive(c+dc,r+dr) || edgeState(c,r,c+dc,r+dr) !== 0) n++;
    return n >= 2;
  }
  // after a piece goes down only the vertices touching it and the tiles in/next to it can have changed
  function localOk(cells){
    if(!ctx.localRules) return true;
    const vs = new Set(), ts = new Set();
    for(const [c,r] of cells){
      for(const dx of [0,1]) for(const dy of [0,1]) vs.add(`${c+dx},${r+dy}`);
      for(const [dc,dr] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]) ts.add(`${c+dc},${r+dr}`);
    }
    for(const k of vs){ const [x,y] = k.split(',').map(Number); if(!vertexOk(x,y)) return false; }
    if(ctx.palisades.size) for(const k of ts){ if(ctx.palisades.has(k)){ const [x,y] = k.split(',').map(Number); if(!palisadeOk(x,y)) return false; } }
    if(ctx.wallyRule) for(const k of ts){ const [x,y] = k.split(',').map(Number); if(!wallyOk(x,y)) return false; }   // v89
    return true;
  }
  function allLocalOk(){
    if(!ctx.localRules) return true;
    for(let y = 0; y <= puzzleH; y++) for(let x = 0; x <= puzzleW; x++) if(!vertexOk(x,y)) return false;
    for(const k of ctx.palisades.keys()){ const [x,y] = k.split(',').map(Number); if(!palisadeOk(x,y)) return false; }
    if(ctx.wallyRule) for(let y = 0; y < puzzleH; y++) for(let x = 0; x < puzzleW; x++) if(!wallyOk(x,y)) return false;   // v89
    return true;
  }

  function collectPieces(){
    const groups = new Map();
    for(const ck of activeCells){
      const info = coverGrid[ck];
      if(!groups.has(info.placementId)) groups.set(info.placementId, { shapeId: info.shapeId, canonicalKey: info.canonicalKey, cells: [] });
      const [c,r] = ck.split(',').map(Number);
      groups.get(info.placementId).cells.push([c,r]);
    }
    return [...groups.values()];
  }

  // ---- progress estimate ----
  // The size of the search tree is unknown in advance, so 'percent done' is an ESTIMATE. It walks the path from
  // the root to the node being explored and, at every level, counts how many of that node's viable children are
  // already finished, assuming each child is an equal share of its parent. The root's child count is measured
  // exactly (see maybeProbeRoot); deeper levels use the average child count seen so far at that depth. Real
  // subtrees are rarely equal in size, so treat it as a rough guide that can stall or jump, not a promise.
  // fraction === null means no estimate is available (yet, or because the root has too many children to count).
  // Searches that finish in a fraction of a second never pay for any of this: the root is only counted once the
  // search has already been running for PROBE_AFTER_MS.
  const ROOT_PEEK_CAP = 20000, ROOT_PEEK_MS = 100;
  const PROBE_AFTER_MS = (opts && opts.probeAfterMs != null) ? opts.probeAfterMs : 150;   // (opts.probeAfterMs: test hook)
  const searchStart = Date.now();
  let rootProbed = false;
  const pathIdx = [];                    // pathIdx[d]: viable children the node at depth d has started so far
  const pathTotal = [null];              // pathTotal[d]: exact viable-child count of the node at depth d, if known
  const statSum = [], statCnt = [];      // per depth: total / number of children counts of finished nodes
  let curDepth = 0;
  // Work is NOT spread evenly over a node's children: pieces are tried small-first, which leaves big remainders
  // and so big subtrees early on, with later children cheaper. So instead of a straight line, the search learns
  // the real skew as it goes: for every finished node of any size it records what share of that node's work each
  // child POSITION (first eighth, second eighth, ...) took, pools those shares, and uses the pooled cumulative
  // curve to turn 'k of n children done' into 'fraction of the node's work done'.
  const BINS = 8;
  const profBin = new Array(BINS).fill(0);   // pooled work (nodes) by relative child position
  let profAll = 0;
  const childWork = [];                      // childWork[d]: nodes spent in each child of the node now open at depth d
  function profileCdf(u){                    // fraction of a node's work done once relative position u (0..1) is passed
    if(profAll < 300) return u;              // not enough finished work to know the skew yet -> assume even
    const x = Math.min(Math.max(u, 0), 1) * BINS;
    const b = Math.min(BINS - 1, Math.floor(x));
    let acc = 0;
    for(let k = 0; k < b; k++) acc += profBin[k];
    acc += profBin[b] * (x - b);
    return acc / profAll;
  }
  function estimateFraction(){
    if(pathTotal[0] == null) return null;
    let frac = 0, weight = 1;
    for(let d = 0; d <= curDepth; d++){
      const i = pathIdx[d];
      if(!i) break;
      let n = pathTotal[d] != null ? Math.max(pathTotal[d], i) : null;
      if(n == null) n = statCnt[d] ? Math.max(statSum[d] / statCnt[d], i) : i + 1;
      const before = profileCdf((i - 1) / n), after = profileCdf(i / n);
      frac += weight * before;
      weight *= (after - before);
    }
    return Math.min(1, Math.max(0, frac));
  }

  // everything a candidate placement must satisfy that depends only on the grid as it is right now
  function survives(p){
    if(!specialOk(p)) return false;
    if(hasAreaRelations && !forwardCheckOk(p)) return false;
    if(ctx.matchRule && matchShapeKey !== null && p.canonicalKey !== matchShapeKey) return false;
    if(ctx.mismatchRule && usedShapeKeys.has(p.canonicalKey)) return false;
    if(ctx.heteroRule && usedSizes.has(p.cells.length)) return false;              // v90: Heterogeneous
    if(!mingleOk(p)) return false;
    if(maxRegions !== null && !regionCountOk(placedCount + 1, totalActive - coveredCount - p.cells.length, hiAfterFor(p.cells.length))) return false;
    return true;
  }

  // lazily generated candidate placements for the cell `nextKey`, given the grid as it is right now
  function makeCandidates(nextKey){
    const [c,r] = nextKey.split(',').map(Number);
    // sizes the candidate generator may skip outright: those ruled out by an area-relation wall whose other
    // side is already placed, and (with max regions) those that would leave too many cells for too few pieces
    const areaFilter = hasAreaRelations ? allowedSizeFor(nextKey) : null;
    let sizeFilter = areaFilter;
    if(maxRegions !== null){
      const placedAfter = placedCount + 1, remNow = totalActive - coveredCount;
      sizeFilter = sz => (!areaFilter || areaFilter(sz)) && regionCountOk(placedAfter, remNow - sz, hiAfterFor(sz));
    }
    return candidatesForCell(ctx, c, r, isFree, ctx.matchRule ? matchShapeSize : null, sizeFilter);
  }

  // the root's viable-child count, measured by an independent run of this same solver (fresh grid, no search),
  // only once the real search has proven to be slow
  function maybeProbeRoot(){
    rootProbed = true;
    for(const ev of solvePuzzle(puzzleW, puzzleH, baseCtx, specialEdges, nodeBudget, Object.assign({}, opts, { rootCountOnly: true, probeAfterMs: PROBE_AFTER_MS, deadline: null }))){
      if(ev.type === 'root-count') pathTotal[0] = ev.n;
    }
  }

  function* backtrack(depth){
    nodes++;
    if(ctx.tick) ctx.tick();
    pathIdx[depth] = 0;
    curDepth = depth;
    if(nodeBudget && nodes > nodeBudget){ yield { type:'budget-exceeded', nodes, fraction: estimateFraction() }; return; }
    if(!rootProbed && (nodes & 15) === 0 && Date.now() - searchStart >= PROBE_AFTER_MS){
      maybeProbeRoot();
      yield { type:'progress', nodes, fraction: estimateFraction(), rootBranches: pathTotal[0] };
    }
    if(nodes % 200 === 0) yield { type:'progress', nodes, fraction: estimateFraction(), rootBranches: pathTotal[0] };

    if(coveredCount === totalActive){
      yield { type:'solution', pieces: collectPieces() };
      return;
    }
    const nextKey = chooseNextCell();
    if(!nextKey) return;

    const candidates = makeCandidates(nextKey);

    let started = 0;
    const work = childWork[depth] || (childWork[depth] = []);
    work.length = 0;
    const nodesAtEntry = nodes;
    for(const p of candidates){
      if(!survives(p)) continue;
      started++;
      pathIdx[depth] = started;
      const nodesBefore = nodes;

      const pid = ++placeCounter;
      const prevMatchShapeKey = matchShapeKey;
      const prevMatchShapeSize = matchShapeSize;
      if(ctx.matchRule && matchShapeKey === null){ matchShapeKey = p.canonicalKey; matchShapeSize = p.cells.length; }
      if(ctx.mismatchRule) usedShapeKeys.add(p.canonicalKey);
      if(ctx.heteroRule) usedSizes.add(p.cells.length);

      for(const [cc,rr] of p.cells) coverGrid[cellKey(cc,rr)] = { shapeId: p.shapeId, canonicalKey: p.canonicalKey, placementId: pid, cellCount: p.cells.length };
      coveredCount += p.cells.length;
      placedCount++;
      if(localOk(p.cells)) yield* backtrack(depth + 1);
      placedCount--;
      for(const [cc,rr] of p.cells) delete coverGrid[cellKey(cc,rr)];
      coveredCount -= p.cells.length;

      matchShapeKey = prevMatchShapeKey;
      matchShapeSize = prevMatchShapeSize;
      if(ctx.mismatchRule) usedShapeKeys.delete(p.canonicalKey);
      if(ctx.heteroRule) usedSizes.delete(p.cells.length);
      work.push(nodes - nodesBefore);
    }
    if(started >= 2 && nodes - nodesAtEntry >= 20){
      const total = nodes - nodesAtEntry;
      for(let k = 0; k < started; k++) profBin[Math.min(BINS - 1, Math.floor(k / started * BINS))] += work[k];
      profAll += total;
    }
    if(started > 0){ statSum[depth] = (statSum[depth] || 0) + started; statCnt[depth] = (statCnt[depth] || 0) + 1; }
  }

  if(!allLocalOk()){ if(opts && opts.rootCountOnly) yield { type:'root-count', n: 0 }; return; }

  if(opts && opts.rootCountOnly){
    const nextKey = chooseNextCell();
    if(!nextKey){ yield { type:'root-count', n: 0 }; return; }
    const candidates = makeCandidates(nextKey);
    let count = 0, exhausted = false;
    const t0 = Date.now();
    while(count < ROOT_PEEK_CAP){
      const nx = candidates.next();
      if(nx.done){ exhausted = true; break; }
      if(survives(nx.value)) count++;
      if(Date.now() - t0 > ROOT_PEEK_MS) break;
    }
    yield { type:'root-count', n: exhausted ? count : null };
    return;
  }

  try {
    yield* backtrack(0);
  } catch(e){
    if(e === SEARCH_TIMEOUT){ yield { type:'timeout', nodes }; return; }
    throw e;
  }
}


// ================= DEDUCTION SOLVER ("solver") =================
//
// Instead of searching for tilings directly, this solver decides the puzzle EDGE BY EDGE. Every edge between two
// adjacent active cells that has no hand-placed wall is a "spot", and a spot is either
//   'wall'  the two cells are in different pieces   (the solver draws a wall there), or
//   'same'  the two cells are in the same piece     (the solver links them).
// For each open spot it runs a very narrow search under each assumption in turn (a few tenths of a second at most):
//   - the search EXHAUSTS without finding a tiling  =>  that assumption is impossible, so the spot is the other
//     value. This is a proof: it is only drawn when the search really ran dry, never on a timeout.
//   - the search finds a tiling                     =>  that value is possible (and the tiling is kept as a witness).
//   - the search runs out of time                   =>  inconclusive, move on.
// A proven value is applied and the scan starts again on the improved puzzle. When a whole scan teaches nothing new
// the ordinary exact solver finishes the half-solved puzzle (decided walls are real walls, decided links are
// must-link groups). If every spot got decided, that exact solver just confirms the one remaining partition.
//
// Soundness: a deduction is only ever made from an exhausted search, and the final stage is the exact solver, so
// the verdict is always exact -- the narrow searches only decide how much work the final stage has left.
// A tiling found by any narrow search is a genuine tiling of the puzzle (extra walls and links only restrict).
//
// Events yielded (the final stage forwards solvePuzzle's own events unchanged):
//   { type:'plan',    spots, fixedWalls, order }
//   { type:'testing', spot, assume, index, open, ... }        about to run a narrow search for `assume`
//   { type:'tested',  spot, assume, outcome:'contradiction'|'solution'|'timeout', ms }
//   { type:'deduce',  spot, value:'wall'|'same', source:'search'|'inference', rule, via:'search'|'probe'|'rule', cause, pass, why, open, walls, links }   (v47: via / cause / pass / why)
//   { type:'shape',   cells }                                a piece whose every boundary is now decided
//   { type:'stage',   stage:'final', stats }                 narrow scan finished, exact solver takes over
//   { type:'impossible-early', reason }                      then the generator ends with no solution
//   { type:'solution' | 'progress' | 'budget-exceeded' }     as from solvePuzzle
// A spot is { key, c1, r1, c2, r2 } with key like 'v:c,r' / 'h:c,r' (same keys as puzzle.walls).
//
// opts: testMs (100) per narrow search | testNodes (node limit instead of time: deterministic, for tests) |
//       focusMode 'near' (default) | 'mix' | 'first' | 'none': how each narrow search orders its work |
//       nearShare (0.4): in 'mix', the share of each narrow search's time spent in the 'near' ordering |
//       restart 'continue' (default: keep going round) or 'first' (after a deduction start over from the first open spot; keep
//       going round) | order 'clues' (default: spots nearest a symbol / relation wall first) or 'scan' (row by row) (spots nearest a symbol / relation wall first) |
//       useWitness (true: once a tiling is known, only the opposite value of each spot is tested) |
//       stopAtTwo (true: two tilings found => report both and stop) | nodeBudget (for the final stage) |
//       stopScan() (return true to skip straight to the final stage)
// what each 'impossible' tag means (shown when the deduction proves there is no tiling)
const WHY_TEXT = {
  'shape-range': `a piece has no shapes left, all of them got ruled out`,
  'size-range': `a piece has no sizes left, all of them got ruled out`,
  'piece-count': 'no number of pieces fits all the rules and clues',
  'piece-region': `the areas closed in by walls need more (or fewer) pieces than the puzzle allows`,
  'rose-count': `rose windows are uneven, there are more of one type.`,
  'rose-pair': `two roses of the same type are forced to be in one piece`,
  'rose-grow': 'a piece cannot reach a rose it still needs',
  'rose-reach': 'a piece cannot reach a rose it still needs',
  'rose-region': `a region closed in by walls has different amounts of roses of a type and roses of another type`,
  'rose-cut': `more rose pieces must squeeze through a narrow passage than that passage has tiles`,
  'area-place': `an area number has no place left to satisfy it's size`,
  'gd-clash': 'a gemini wall and a delta wall end up between the same two pieces',
  'diff-clash': `two piece are forced to go over two difference walls, and those two have different numbers`,
  'diff-small': `few pieces are allowed, and they cannot reach every difference wall in a mathematically correct way`,
  'rel-place': `no two rectangles fit on both sides of this wall that compares sizes, with the walls around them`,
  'rel-shape': `no two pieces fit on both sides of this wall that compares sizes, with the walls around them`,
  'rose-cover': `the rose groups can't be split into pieces with one rose of every type`,
  'label': `some tile can not belong to any piece: every piece holds exactly one symbol, and every symbol is walled off or too far away from it`,
  'box-hall': `There is a group of n tiles that can only hold n-1 possible rectangle shapes, one of them will break`,
  'box-all': `the total puzzle area tells us every rectangle that can be used must be used, but one of them has no placement left`,
  'place-probe': `an area number (or its copy across a gemini) has no possible way to be placed`,
  'two-piece': `knowing the puzzle is exaclty 2 shapes, there isn't a way to group the tiles and fit the clues.`,
  'mismatch-hall': `There is a group of n tiles that can only hold n-1 possible shapes, one of them will break`,
  'cmp-box': 'no rectangle fits the numbers of a compass',
  'gemini-place': `a shape near a gemini is a shape that the other side can't be, or a delta that the other side must be`,
  'delta-place': `a shape near a gemini is a shape that the other side can't be, or a delta that the other side must be`,
  'region-merge': `two groups that must merge for size reasons can’t merge`,
  'size-cut': `every piece has the same size and a part can’t fit in a way that allows that`,
  'stamp-size': 'a polyomino does not fit the size rules or another symbol',
  'stamp-shape': 'two different polyominoes end up in one piece',
  'shape-fit': 'a piece can no longer be the shape of its polyomino',
  'bank-fit': `a piece can no longer be a shape that is in the shape bank`,
  'ban-fit': `tiles that must share a piece will contain a banned shape`,
  'solitude-pair': `two symbols end up in one piece, but Solitude only allows one symbol per piece`,
  'solitude-grow': `a piece has no symbol yet and will never reach one`,
  'solitude-reach': `a piece has no symbol yet and will never reach one`,
  'solitude-region': 'a region closed in by walls does not hold one symbol per piece',
  'area-hall': `pieces that must differ in size need more tiles than their region has`,
  'boxy-fit': `we need to fill a shape since boxy is active but there is a wall or hole in the way`,
  'boxy-corner': `the walls at a corner force a bend that will never be filled. And as such breaks boxy`,
  'boxy-place': `a piece that must be a rectangle has no rectangle left, all of them got tested and failed`,
  'boxy-line': 'with Boxy a piece of a prime number of tiles can only be a 1 x n strip, and there is no room for one',
  'nonbox-grow': `a group is forced to be a rectangle, and so breaks non-boxy`,
  'nonbox-fit': `a group is forced to be a rectangle, and so breaks non-boxy`,
  'nonbox-region': `a group is forced to be a rectangle, and so breaks non-boxy`,
  'box-both': `Trivial boxy and non-boxy together`,
  'tower-count': `a watchtower has no way to satisfy its number`,
  'tower-wall': `the pieces around a watchtower that must all be different were forced to be together`,
  'tower-link': `the tiles around a watchtower that must be one piece were forced to be separated`,
  'tower-wrap': 'a watchtower can only reach its number if one piece wraps round the corner, and no piece can be that big or find the way',
  'bank-count': 'the board can not be covered by pieces with the sizes of the shapes in the bank',
  'bank-region': 'a region closed in by walls can not be covered by pieces with the sizes of the shapes in the bank',
  'bank-place': `a piece has no placement that would fit one of the bank shapes`,
  'bank-block': `a piece has no placement that would fit one of the bank shapes`,
  'bank-bend': `a piece has no placement that would fit one of the bank shapes`,
  'pal-count': `a palisade is forced to break its wall requirement`,
  'pal-size': 'a palisade needs a bigger piece than the size rules allow (or a 4 that is not alone)',
  'pal-two': `a palisade is forced to break its wall requirement`,
  'half-turn': `the two pieces are not turned copies of each other`,
  'two-sizes': `a tile would have to be in the bigger piece and in the smaller one`,
  'two-piece-size': `with two pieces, their sizes add up to the whole board, and no size fits here`,
  'piece-sum': `the sizes of all the pieces add up to the whole board, and no size fits here`,
  'apart-cover': `there are not enough tiles left outside this piece to take one of every two tiles known to be in different pieces`,
  'wally-count': `a tile is forced to get 3 neighbors in its own piece, breaking wally`,
  'wally-two': `a tile is forced to get 3 neighbors in its own piece, breaking wally`,
  'gemini-anchor': `the piece on a side of the Gemini wall contains something the other side can’t have`,
  'wally-ends': `with Wally, every piece has at most two dead ends, and there are too many of those compared to the piece amount`,
  'gemini-line': `the piece on a side of the Gemini wall contains something the other side can’t have`,
  'clue-join': `two clues that must be together are forced apart`,
  'clue-apart': `two clues that are forced apart must be together`,
  'hetero-count': `the board can not be split into pieces of all different sizes and will break Heterogeneous`,
  'hetero-size': `two pieces must have the same size and break Heterogeneous`,
  'bri-vertex': `four walls are forced into the same corner and break bricky`,
  'loo-parity': `a corner is forced to have 3 walls and break loopy`,
  'cmp-reach': `a compass piece can’t reach enough tiles on one of its sides (or enough tiles at all)`,
  'cmp-place': `no way is left for a compass piece to satisfy all of its numbers`,
  'cmp-crowd': `the compasses want more tiles than the board has for them`,
  'cmp-excl': `a tile can’t be in the piece of a compass even if it must be`,
  'gemini-shape': `two pieces that are different are on both sides of a gemini`,
  'delta-shape': `two pieces that are the same are on both sides of a delta (or difference more than 0) wall`,
  'ban-size': 'every shape of a size the rules need contains a banned shape',
  'stamp-place': 'a polyomino has nowhere left to go',
  'mingle-area-single': `trivial one size allowed with size separation`,
  'mingle-area-clash': `a piece has no size left that is still allowed from size separation`,
  'mingle-area-pocket': `a piece has no size left that is still allowed from size separation`,
  'mingle-area-place': `a piece has no size left that is still allowed from size separation`,
  'gemini-iso': `two pieces that are different are on both sides of a gemini`,
  'mingle-area-none': 'no piece can have an allowed size',
  'mingle-area-parity': `with two sizes only, neighbouring pieces can’t alternate`,
  'mingle-area-corner': 'with two sizes only, three pieces cannot meet at a corner',
  'mingle-shape-single': `trivial case of mingle shape with a single shape allowed`,
  'mingle-shape-clash': `a piece has no shape left that is still allowed from mingle shape`,
  'mingle-shape-none': 'no piece can have an allowed shape',
  'mingle-shape-parity': `with two shapes only, neighbouring pieces can’t alternate`,
  'mingle-shape-corner': 'with two shapes only, three pieces cannot meet at a corner',
  'match-size': 'every piece must have the same size, and no size works for the whole board',
  'match-fit': `there isn’t a single shape that fits every group of tiles known`,
  'match-region': `there isn't a single size that satisfies an area closed in by walls while keeping match`,
  'match-place': 'the one shape every piece must have has no place left',
  'match-compass': `compasses are contradictory with the possible match shapes`,
  'match-hole': `every piece must have a hole inside, and there aren’t enough holes in the puzzle compared to the amount of pieces`,
  'cross': `two pieces can’t contain the tile they need without crossing, which isn’t possible`,
  'pair-join': 'the two groups as different pieces lead to a contradiction, so they are one piece',
  'mismatch-count': 'there are not enough different shapes to cover the board',
  'mismatch-clash': 'a piece has no shape left that the other pieces do not already use',
  'mismatch-place': `the one shape this piece must have can't fit`,
  'mismatch-pair': `pieces that must all differ don't have enough shapes to satisfy them all`,
  'match-mismatch': `trivial case of match and mismatch together`,
  'range-count': 'the board can not be covered by pieces of the allowed sizes',
  'range-region': 'a region closed in by walls can not be covered by pieces of the allowed sizes',
  'min-reach': `a piece can't reach as many tiles as the minimum asks for`,
  'area-count': `the area numbers have no way to fit inside this closed in region`,
  'area-sum': `the sum of all area numbers leave not enough tiles for pieces without numbers`,
  'bridge-count': `the board is held together here by a single connection, and with a wall or a link there the tiles on one side can not be covered by pieces of the allowed sizes`,
  'euler-count': `the walls touching the border or branching already go over 2*(amount of pieces - 1), the most the number of pieces allows`,
  'region-budget': `in this closed in area, the walls touching its border or branching already go over 2*(amount of pieces it holds - 1), the most its number of pieces allows`,
  'region-colour': `this closed in area holds at most two pieces, and coloring them with two colors fails: a wall branches or stops inside it, or groups known apart go round in an odd ring`,
  'region-ends': `this closed in area holds at most two pieces, so each of its borders (the outside, or a hole) is touched by no wall or by exactly two, and here one has more`,
  'colour-count': `there are few pieces allowed and while in the process of assigning colors to each piece some of them have to be one piece even when in different color`,
  'match-iso': `while trying to fit rotation and mirror images of pieces in match, some need to overlap, which makes it impossible`,
  'area-pair': 'two area numbers in one area closed in by walls need more tiles than the area has',
  'area-region': 'the numbered pieces of a region closed in by walls leave no other way',
  'area-rel': 'the walls that compare sizes leave a piece no size it can have',
  'area-chain': `the chain of walls that compare sizes at minimum is already too big for the total region`,
  'area-parity': 'the walls that differ by N need an odd and an even number of tiles on the same piece',
  'size': 'a piece can not have a size the size rules allow',
  'wall-inside': 'a wall runs inside one piece'
};
for(const k of Object.keys(WHY_TEXT)) if(k.startsWith('mingle-area-')) WHY_TEXT['hetero-' + k.slice(12)] = `${WHY_TEXT[k].replace('Mingle Area', 'Heterogeneous')} (with Heterogeneous every size is used once, so touching pieces differ in size too)`;   // v90
// v114: the shared step each rule tag belongs to, and the rule that supplied the fact (for one step name per shared step: needs the author's approval)
const RULE_FAMILY = {'grow': ['grow', 'size'], 'min-grow': ['grow', 'minimum'], 'rose-grow': ['grow', 'roses'], 'solitude-grow': ['grow', 'solitude'], 'nonbox-grow': ['grow', 'non-boxy'], 'reach': ['reach', 'size'], 'min-reach': ['reach', 'minimum'], 'rose-reach': ['reach', 'roses'], 'solitude-reach': ['reach', 'solitude'], 'cmp-reach': ['reach', 'compasses'], 'range-region': ['region', 'size'], 'bank-region': ['region', 'bank'], 'rose-region': ['region', 'roses'], 'solitude-region': ['region', 'solitude'], 'match-region': ['region', 'match'], 'piece-region': ['region', 'piece-count'], 'region-apart': ['region', 'region-count'], 'area-region': ['region', 'area-numbers'], 'area-pair': ['region', 'area-numbers'], 'nonbox-region': ['region', 'non-boxy'], 'stamp-place': ['place', 'polyomino'], 'bank-place': ['place', 'bank'], 'match-place': ['place', 'match'], 'mismatch-place': ['place', 'mismatch'], 'boxy-place': ['place', 'boxy'], 'gemini-place': ['place', 'gemini'], 'delta-place': ['place', 'delta'], 'area-place': ['place', 'area-numbers'], 'cmp-place': ['place', 'compasses'], 'cmp-box': ['place', 'compasses'], 'mingle-area-place': ['place', 'mingle-area'], 'bri-three': ['corner', 'bricky'], 'bri-pinch': ['corner', 'bricky'], 'bri-vertex': ['corner', 'bricky'], 'loo-three': ['corner', 'loopy'], 'loo-corner': ['corner', 'loopy'], 'loo-outline': ['corner', 'loopy'], 'pal-wall': ['corner', 'palisades'], 'pal-link': ['corner', 'palisades'], 'wally-wall': ['corner', 'wally'], 'wally-link': ['corner', 'wally']};
const RULE_TAGS = new Set(['clue-join', 'clue-apart', 'hetero-count', 'hetero-size', 'hetero-single', 'hetero-clash', 'hetero-pocket', 'hetero-place', 'hetero-connect', 'hetero-none', 'hetero-link', 'hetero-merge', 'hetero-parity', 'hetero-corner', 'rose-count', 'rose-pair', 'rose-grow', 'rose-reach', 'rose-region', 'rose-cut', 'cmp-budget', 'diff-clash', 'diff-small', 'rel-place', 'rel-shape', 'rose-cover', 'label', 'box-hall', 'box-all', 'place-probe', 'two-piece', 'mismatch-hall', 'cmp-box', 'gemini-place', 'delta-place', 'region-merge', 'size-cut', 'area-place', 'gd-clash', 'stamp-size', 'stamp-shape', 'shape-fit', 'bank-fit', 'stamp-pair', 'stamp-place', 'mingle-area-single', 'mingle-area-clash', 'mingle-area-pocket', 'mingle-area-place', 'gemini-iso', 'mingle-area-none', 'mingle-area-link', 'mingle-area-merge', 'mingle-area-parity', 'mingle-area-corner', 'mingle-shape-single', 'mingle-shape-clash', 'mingle-shape-none', 'mingle-shape-link', 'mingle-shape-merge', 'mingle-shape-parity', 'mingle-shape-corner', 'match-size', 'match-fit', 'match-region', 'match-place', 'match-compass', 'match-hole', 'cross', 'pair-apart', 'pair-join', 'mismatch-count', 'mismatch-stamp', 'mismatch-link', 'mismatch-clash', 'mismatch-place', 'mismatch-pair', 'match-mismatch', 'range-count', 'range-region', 'min-grow', 'min-reach', 'area-count', 'area-region', 'area-rel', 'area-chain', 'area-parity', 'ban-fit', 'ban-size', 'gemini-shape', 'delta-shape', 'area-hall', 'solitude-count', 'solitude-pair', 'solitude-grow', 'solitude-reach', 'solitude-region', 'boxy-fit', 'boxy-corner', 'boxy-place', 'boxy-line', 'boxy-fill', 'nonbox-grow', 'nonbox-fit', 'nonbox-region', 'box-both', 'tower-count', 'tower-wall', 'tower-link', 'tower-wrap', 'bank-count', 'bank-region', 'bank-place', 'bank-block', 'bank-bend', 'pal-count', 'pal-wall', 'pal-link', 'half-turn', 'apart-cover', 'two-sizes', 'two-piece-size', 'pal-pair', 'pal-size', 'pal-two', 'wally-wall', 'wally-link', 'wally-count', 'wally-two', 'gemini-anchor', 'wally-ends', 'wally-line', 'gemini-line', 'bri-three', 'bri-pinch', 'bri-vertex', 'loo-outline', 'loo-three', 'loo-corner', 'loo-color', 'loo-pal', 'loo-bri', 'loo-parity', 'cmp-block', 'cmp-reach', 'cmp-wrap', 'cmp-place', 'cmp-crowd', 'cmp-excl', 'cmp-full', 'area-sum', 'piece-sum', 'rose-join', 'bridge-count', 'euler-count', 'region-budget', 'region-ends', 'region-colour', 'colour-count', 'match-iso', 'piece-count', 'piece-region', 'size-range', 'shape-range', 'region-apart', 'area-pair']);
// ---- v123: SAT final search for Match (see build/patch_core123.py) ----
// satNew(): a small CDCL SAT solver (two watched literals, VSIDS, phase saving, 1UIP learning with local minimisation,
// Luby restarts, learnt clause deletion by LBD). Literals are DIMACS style (+v / -v, v >= 1).
//   s.newVar() -> v        s.addClause([l1, l2, ...]) -> false when the formula became unsatisfiable
//   s.solve(maxConflicts) -> 1 satisfiable (s.value(v) reads the model), -1 unsatisfiable, 0 budget used up (call again)
// Clauses can be added between calls (the solver is back at level 0 after every call); learnt clauses are kept.
function satNew(){
  let nv = 0, cap = 0, ok = true;
  let assign = new Int8Array(0), level = new Int32Array(0), reason = [], act = new Float64Array(0), pol = new Uint8Array(0), seen = new Uint8Array(0);
  let heap = [], hIdx = new Int32Array(0), trail = new Int32Array(0), tLen = 0, qhead = 0;
  const trailLim = [], watches = [], learnts = [], model = [];
  let varInc = 1, claInc = 1, conflicts = 0, lubyI = 0, nextRestart = 100, nextReduce = 4000;
  function grow(n){
    if(n <= cap) return;
    let c = Math.max(16, cap * 2); while(c < n) c *= 2;
    const cp = (A, T) => { const B = new T(c); B.set(A); return B; };
    assign = cp(assign, Int8Array); level = cp(level, Int32Array); act = cp(act, Float64Array); pol = cp(pol, Uint8Array); seen = cp(seen, Uint8Array);
    const hi = new Int32Array(c).fill(-1); hi.set(hIdx); hIdx = hi; trail = cp(trail, Int32Array);
    cap = c;
  }
  const lit = l => l > 0 ? 2 * (l - 1) : 2 * (-l - 1) + 1;            // DIMACS -> 2v / 2v+1 (v 0-based)
  const val = li => { const a = assign[li >> 1]; return (li & 1) ? -a : a; };
  function hUp(i){ const v = heap[i]; while(i > 0){ const p = (i - 1) >> 1; if(act[heap[p]] >= act[v]) break; heap[i] = heap[p]; hIdx[heap[i]] = i; i = p; } heap[i] = v; hIdx[v] = i; }
  function hDown(i){ const v = heap[i], n = heap.length;
    for(;;){ let c = 2 * i + 1; if(c >= n) break; if(c + 1 < n && act[heap[c + 1]] > act[heap[c]]) c++; if(act[heap[c]] <= act[v]) break; heap[i] = heap[c]; hIdx[heap[i]] = i; i = c; }
    heap[i] = v; hIdx[v] = i; }
  function hPush(v){ if(hIdx[v] >= 0) return; heap.push(v); hIdx[v] = heap.length - 1; hUp(heap.length - 1); }
  function hPop(){ const v = heap[0], last = heap.pop(); hIdx[v] = -1; if(heap.length){ heap[0] = last; hIdx[last] = 0; hDown(0); } return v; }
  function bumpVar(v){ if((act[v] += varInc) > 1e100){ for(let i = 0; i < nv; i++) act[i] *= 1e-100; varInc *= 1e-100; } if(hIdx[v] >= 0) hUp(hIdx[v]); }
  function bumpCla(c){ if((c.act += claInc) > 1e20){ for(const d of learnts) d.act *= 1e-20; claInc *= 1e-20; } }
  function newVar(){ grow(nv + 1); const v = nv++; assign[v] = 0; level[v] = 0; reason[v] = null; act[v] = 0; pol[v] = 1; hIdx[v] = -1; watches.push([], []); hPush(v); return nv; }
  const dl = () => trailLim.length;
  function enqueue(li, from){ const v = li >> 1; assign[v] = (li & 1) ? -1 : 1; level[v] = dl(); reason[v] = from; trail[tLen++] = li; }
  function attach(c){ watches[c.lits[0]].push(c); watches[c.lits[1]].push(c); }
  function propagate(){
    while(qhead < tLen){
      const fl = trail[qhead++] ^ 1, ws = watches[fl]; let i = 0, j = 0;
      const n = ws.length;
      for(; i < n; i++){
        const c = ws[i];
        if(c.del) continue;
        const L = c.lits;
        if(L[0] === fl){ L[0] = L[1]; L[1] = fl; }
        const f = L[0];
        if(val(f) === 1){ ws[j++] = c; continue; }
        let k = 2;
        for(; k < L.length; k++) if(val(L[k]) !== -1) break;
        if(k < L.length){ L[1] = L[k]; L[k] = fl; watches[L[1]].push(c); continue; }
        ws[j++] = c;
        if(val(f) === -1){ for(i++; i < n; i++) ws[j++] = ws[i]; ws.length = j; qhead = tLen; return c; }
        enqueue(f, c);
      }
      ws.length = j;
    }
    return null;
  }
  function cancelUntil(lv){
    if(dl() <= lv) return;
    const stop = trailLim[lv];
    for(let c = tLen - 1; c >= stop; c--){ const li = trail[c], v = li >> 1; assign[v] = 0; reason[v] = null; pol[v] = li & 1; hPush(v); }
    tLen = stop; qhead = stop; trailLim.length = lv;
  }
  function analyze(confl){
    const out = [0]; let pathC = 0, p = -1, idx = tLen - 1; const cur = dl();
    do {
      if(confl.learnt) bumpCla(confl);
      const L = confl.lits;
      for(let j = (p === -1 ? 0 : 1); j < L.length; j++){
        const q = L[j], v = q >> 1;
        if(!seen[v] && level[v] > 0){ bumpVar(v); seen[v] = 1; if(level[v] >= cur) pathC++; else out.push(q); }
      }
      while(!seen[trail[idx] >> 1]) idx--;
      p = trail[idx]; idx--; confl = reason[p >> 1]; seen[p >> 1] = 0; pathC--;
    } while(pathC > 0);
    out[0] = p ^ 1;
    const all = out.slice(1); let j = 1;                             // local minimisation: drop a literal implied by the others
    for(let i = 1; i < out.length; i++){
      const v = out[i] >> 1, r = reason[v];
      if(r === null){ out[j++] = out[i]; continue; }
      let keep = false;
      for(let k = 1; k < r.lits.length; k++){ const u = r.lits[k] >> 1; if(!seen[u] && level[u] > 0){ keep = true; break; } }
      if(keep) out[j++] = out[i];
    }
    out.length = j;
    for(const q of all) seen[q >> 1] = 0;
    let bt = 0, bi = 1;
    for(let i = 1; i < out.length; i++){ const lv = level[out[i] >> 1]; if(lv > bt){ bt = lv; bi = i; } }
    if(out.length > 1){ const t = out[1]; out[1] = out[bi]; out[bi] = t; }
    const lv = new Set(); for(const q of out) lv.add(level[q >> 1]);
    return { lits: out, bt, lbd: lv.size };
  }
  function luby(i){ let size = 1, seq = 0; while(size < i + 1){ seq++; size = 2 * size + 1; } let x = i; while(size - 1 !== x){ size = (size - 1) >> 1; seq--; x = x % size; } return Math.pow(2, seq); }
  function reduceDB(){
    learnts.sort((a, b) => (a.lbd - b.lbd) || (b.act - a.act));
    const keep = [], half = learnts.length >> 1;
    for(let i = 0; i < learnts.length; i++){
      const c = learnts[i], v = c.lits[0] >> 1;
      const locked = reason[v] === c && val(c.lits[0]) === 1;
      if(i < half || c.lbd <= 2 || locked) keep.push(c); else c.del = true;
    }
    learnts.length = 0; for(const c of keep) learnts.push(c);
  }
  function addClause(ls){
    if(!ok) return false;
    cancelUntil(0);
    const seenL = new Map(), L = [];
    for(const l of ls){
      const li = lit(l); grow((li >> 1) + 1);
      if(seenL.has(li ^ 1)) return true;                               // tautology
      if(seenL.has(li)) continue;
      const vv = val(li);
      if(vv === 1) return true;                                        // already true at level 0
      if(vv === -1) continue;                                          // false at level 0
      seenL.set(li, 1); L.push(li);
    }
    if(L.length === 0){ ok = false; return false; }
    if(L.length === 1){ enqueue(L[0], null); if(propagate()){ ok = false; return false; } return true; }
    attach({ lits: L, learnt: false, lbd: 0, act: 0, del: false });
    return true;
  }
  function solve(maxConf){
    if(!ok) return -1;
    cancelUntil(0);
    if(propagate()){ ok = false; return -1; }
    let used = 0;
    for(;;){
      const confl = propagate();
      if(confl){
        conflicts++; used++;
        if(dl() === 0){ ok = false; return -1; }
        const { lits: L, bt, lbd } = analyze(confl);
        cancelUntil(bt);
        if(L.length === 1) enqueue(L[0], null);
        else { const c = { lits: L, learnt: true, lbd, act: 0, del: false }; attach(c); learnts.push(c); bumpCla(c); enqueue(L[0], c); }
        varInc /= 0.95; claInc /= 0.999;
        if(conflicts >= nextRestart){ lubyI++; nextRestart = conflicts + 100 * luby(lubyI); cancelUntil(0); }
        if(conflicts >= nextReduce){ nextReduce = conflicts + 4000 + 300 * Math.floor(conflicts / 4000); reduceDB(); }
        continue;
      }
      if(used >= maxConf){ cancelUntil(0); return 0; }
      let v = -1;
      while(heap.length){ const x = hPop(); if(assign[x] === 0){ v = x; break; } }
      if(v < 0){ for(let i = 0; i < nv; i++) model[i] = assign[i] > 0; cancelUntil(0); return 1; }
      trailLim.push(tLen); enqueue(2 * v + pol[v], null);
    }
  }
  return { newVar, addClause, solve, value: v => !!model[v - 1], get conflicts(){ return conflicts; }, get vars(){ return nv; } };
}

// satMatchCases(T): the Match search over one tiling. Every piece is a motion of piece 0 (the piece of the first tile): one
// selector per orientation and per tile the first tile lands on. What the encoding holds exactly: tiles split into K = T/d pieces,
// piece 0 connected (the others are its images, so they are too), the walls and links already proved, palisades, area numbers
// (only in the size case they name). Everything else (and these again) is checked on each tiling by the exact checker `check`
// (a wrong tiling is blocked and the search goes on), so a tiling is reported only when it is a real solution.
// T = { tiles: [[c, r]], adj: [[i, j, key]], walls: Set(key), links: [[i, j]], pal: Map(i -> allowed side masks N1 E2 S4 W8),
//       side: (i, dir) -> j | -1, area: Map(i -> n), sizes: [d], check: wallSet -> pieces | null, deadline, maxClauses }
// yields { type: 'progress' } now and then, { type: 'solution', pieces } for each real solution, { type: 'timeout' };
// returns 'done' | 'too-big' (nothing was searched: the caller uses its own search).
function* satMatchCases(T){
  const n = T.tiles.length, ORI = [[1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0], [-1, 0, 0, 1], [1, 0, 0, -1], [0, 1, 1, 0], [0, -1, -1, 0]];
  const at = new Map(); T.tiles.forEach(([c, r], i) => at.set(c + ',' + r, i));
  const sizes = T.sizes.filter(d => d >= 1 && n % d === 0);
  for(const d of sizes){ const K = n / d; if(K > 1 && (K - 1) * 16 * n * n > (T.maxClauses || 4e6)) return 'too-big'; }
  const [c0, r0] = T.tiles[0];
  const maps = [];                                                  // maps[o * n + t] = Int32Array: tile s -> its image (-1 off the board)
  for(let o = 0; o < 8; o++){ const [a, b, cc, dd] = ORI[o];
    for(let t = 0; t < n; t++){ const [ct, rt] = T.tiles[t], m = new Int32Array(n);
      for(let s = 0; s < n; s++){ const dx = T.tiles[s][0] - c0, dy = T.tiles[s][1] - r0, j = at.get((ct + a * dx + b * dy) + ',' + (rt + cc * dx + dd * dy)); m[s] = j === undefined ? -1 : j; }
      maps.push(m); } }
  let found = 0;
  for(const d of sizes){
    const K = n / d;
    if([...T.area.values()].some(a => a !== d)) continue;           // an area number names the size of every piece
    const s = satNew(), X = [];
    for(let i = 0; i < n; i++){ const row = []; for(let k = 0; k < K; k++) row.push(s.newVar()); X.push(row); }
    for(let i = 0; i < n; i++){                                       // exactly one piece per tile
      s.addClause(X[i].slice());
      if(K <= 6){ for(let a = 0; a < K; a++) for(let b = a + 1; b < K; b++) s.addClause([-X[i][a], -X[i][b]]); }
      else { let prev = X[i][0]; for(let k = 1; k < K; k++){ const q = s.newVar(); s.addClause([-prev, q]); s.addClause([-X[i][k], q]); s.addClause([-prev, -X[i][k]]); prev = q; } }
    }
    s.addClause([X[0][0]]);
    if(K > 2){                                                        // pieces numbered by their first tile
      const P = []; for(let i = 0; i < n; i++){ const row = [0]; for(let k = 1; k < K; k++) row.push(s.newVar()); P.push(row); }
      for(let i = 0; i < n; i++) for(let k = 1; k < K; k++){
        const p = P[i][k];
        s.addClause([-X[i][k], p]); if(i > 0){ s.addClause([-P[i - 1][k], p]); s.addClause([-p, P[i - 1][k], X[i][k]]); } else s.addClause([-p, X[i][k]]);
        if(k + 1 < K){ if(i > 0) s.addClause([-P[i][k + 1], P[i - 1][k]]); else s.addClause([-P[i][k + 1]]); }
      }
    }
    const D = new Map();                                              // D(key) <=> the two tiles are in different pieces
    for(const [i, j, key] of T.adj){
      const e = s.newVar(); D.set(key, e);
      for(let k = 0; k < K; k++){ s.addClause([-e, -X[i][k], -X[j][k]]); s.addClause([e, -X[i][k], X[j][k]]); s.addClause([e, X[i][k], -X[j][k]]); }
      if(T.walls.has(key)) s.addClause([e]);
    }
    for(const [i, j] of T.links){ const key = T.adj.find(a => (a[0] === i && a[1] === j) || (a[0] === j && a[1] === i)); if(key) s.addClause([-D.get(key[2])]); else for(let k = 0; k < K; k++){ s.addClause([-X[i][k], X[j][k]]); s.addClause([X[i][k], -X[j][k]]); } }
    for(const [i, masks] of T.pal){                                   // palisades: the sides with a wall form one of the allowed masks
      const lits = [];
      for(let dir = 0; dir < 4; dir++){ const j = T.side(i, dir); if(j < 0) lits.push(true); else { const key = T.adj.find(a => (a[0] === i && a[1] === j) || (a[0] === j && a[1] === i))[2]; lits.push(D.get(key)); } }
      for(let m = 0; m < 16; m++){
        if(masks.includes(m)) continue;
        const cl = []; let possible = true;
        for(let dir = 0; dir < 4; dir++){ const want = (m >> dir) & 1, L = lits[dir];
          if(L === true){ if(!want){ possible = false; break; } continue; }
          cl.push(want ? -L : L); }
        if(possible) s.addClause(cl);
      }
    }
    if(K > 1){                                                        // piece 0 connected: reach layers from tile 0
      const nb = Array.from({ length: n }, () => []);
      for(const [i, j, key] of T.adj) if(!T.walls.has(key)){ nb[i].push(j); nb[j].push(i); }
      let prev = new Int32Array(n); for(let i = 0; i < n; i++){ prev[i] = s.newVar(); s.addClause(i === 0 ? [prev[i]] : [-prev[i]]); }
      for(let step = 1; step < d; step++){
        const cur = new Int32Array(n);
        for(let i = 0; i < n; i++){ cur[i] = s.newVar(); s.addClause([-cur[i], X[i][0]]); s.addClause([-cur[i], prev[i]].concat(nb[i].map(j => prev[j]))); }
        prev = cur;
      }
      for(let i = 0; i < n; i++) s.addClause([-X[i][0], prev[i]]);
    }
    for(let k = 1; k < K; k++){                                       // piece k = a motion of piece 0
      const sel = [];
      for(let mi = 0; mi < maps.length; mi++){
        const m = maps[mi], t = m[0]; if(t < 0) continue;
        const v = s.newVar(); sel.push(v);
        const pre = new Int32Array(n).fill(-1); for(let q = 0; q < n; q++) if(m[q] >= 0) pre[m[q]] = q;
        for(let q = 0; q < n; q++){
          if(m[q] < 0) s.addClause([-v, -X[q][0]]); else s.addClause([-v, -X[q][0], X[m[q]][k]]);
          if(pre[q] < 0) s.addClause([-v, -X[q][k]]); else s.addClause([-v, -X[q][k], X[pre[q]][0]]);
        }
      }
      s.addClause(sel);
      if(T.deadline != null && Date.now() > T.deadline){ yield { type: 'timeout' }; return 'done'; }
      yield { type: 'progress', nodes: 0, leaves: 0, fraction: null };
    }
    let bud = 100;                                                    // conflicts per slice, kept near 100 ms so the page stays responsive
    for(;;){
      if(T.deadline != null && Date.now() > T.deadline){ yield { type: 'timeout' }; return 'done'; }
      const t0 = Date.now(), r = s.solve(bud), dt = Date.now() - t0;
      if(dt < 50) bud = Math.min(bud * 2, 100000); else if(dt > 200) bud = Math.max(10, bud >> 1);
      if(r === 0){ yield { type: 'progress', nodes: s.conflicts, leaves: 0, fraction: null }; continue; }
      if(r < 0) break;
      const W = new Set(), block = [];
      for(const [, , key] of T.adj){ const e = D.get(key); if(s.value(e)){ W.add(key); block.push(-e); } else block.push(e); }
      const pieces = T.check(W);
      if(pieces){ found++; yield { type: 'solution', pieces }; if(T.stopAtTwo !== false && found >= 2) return 'done'; }
      if(!s.addClause(block)) break;
    }
  }
  return 'done';
}

function* deduceSolve(w, h, ctx, specialEdges, opts){
  opts = opts || {};
  const testMs = opts.testMs != null ? opts.testMs : 100;
  const testNodes = opts.testNodes || 0;
  const restart = opts.restart === 'first' ? 'first' : 'continue';
  const order = opts.order === 'scan' ? 'scan' : 'clues';
  const useWitness = opts.useWitness !== false;
  const stopAtTwo = opts.stopAtTwo !== false;
  const finalBudget = opts.nodeBudget || 0;
  const exactMode = opts.exact === 'old' ? 'old' : 'edge';      // v40: which exact search runs in the final stage ('edge' = new default, 'old' = solvePuzzle); the narrow-test scan only runs with 'old' (or opts.scan)
  const finalOnly = !!opts.finalOnly;                           // v40: skip probes + scan (comparison of the exact searches)
  const fullScan = !!(opts.fullScan || opts.edgeSteps);         // v159: edge steps run the deduction to the end first
  let scanTimeoutRun = 0;                                                       // v71: narrow tests in a row that timed out
  let scanHit = false;                                                          // v150: the scan has proved an edge (a narrow test hit a contradiction)
  const scanCold = opts.scanColdStop != null ? +opts.scanColdStop : 12;         // v150: a scan that has proved nothing stops after this many time-outs in a row (0 = off)
  let scanCapMs = 0, scanDecided = -1;                                           // v148: the cap counts from the scan's last decision
  const scanCapNow = () => {
    if(scanCapMs > 0 && opts.scanCap !== 'total'){
      let n = 0; for(const e of spots) if(e.state !== 0) n++;
      if(n !== scanDecided){ scanDecided = n; scanCapAt = nowMs() + scanCapMs; }
    }
    return scanCapAt;
  };
  const stopScan = () => nowMs() > scanCapNow() || (!fullScan && opts.scanTimeoutStop !== 0 && scanTimeoutRun >= (opts.scanTimeoutStop || 60)) || (!fullScan && scanCold > 0 && !scanHit && scanTimeoutRun >= scanCold) || (opts.stopScan ? opts.stopScan() : false);     // v40: + the portfolio's cap on the scan  (an adaptive 'stop after 30 tests without a contradiction' was tried and is WRONG: Zone3/0956 and 0908v2 find their first contradictions later)
  const focusMode = opts.focusMode || 'near';
  const N = w * h;
  const cid = (c,r) => r * w + c;

  // ---- the edges ----
  const edges = [];                 // every active-active adjacency: { key, c1,r1,c2,r2, a,b, fixed, state }
  const edgeByKey = new Map();      // state: 0 open, 1 wall, 2 same
  function addEdge(orient, c1, r1, c2, r2){
    const fixed = !ctx.edgeAllowed(c1, r1, c2, r2);
    const e = { key: `${orient}:${c1},${r1}`, idx: edges.length, c1, r1, c2, r2, a: cid(c1,r1), b: cid(c2,r2), fixed, state: fixed ? 1 : 0 };
    edges.push(e); edgeByKey.set(e.key, e);
  }
  const activeIds = [];
  for(let r=0; r<h; r++) for(let c=0; c<w; c++){
    if(!ctx.isActive(c,r)) continue;
    activeIds.push(cid(c,r));
    if(c+1 < w && ctx.isActive(c+1,r)) addEdge('v', c, r, c+1, r);
    if(r+1 < h && ctx.isActive(c,r+1)) addEdge('h', c, r, c, r+1);
  }
  const edgeBetween = (c1,r1,c2,r2) => r1 === r2 ? edgeByKey.get(`v:${Math.min(c1,c2)},${r1}`) : edgeByKey.get(`h:${c1},${Math.min(r1,r2)}`);
  const spots = edges.filter(e => !e.fixed);
  // v42: euler-count budget  b + T + 2X <= 2(Kmax - R + C - 1)
  const eVert = new Uint8Array((w + 1) * (h + 1)), eDeg = new Int32Array((w + 1) * (h + 1));
  let eulerBudget = null, eulerRC = null;
  if(((ctx.pieceCapMax != null && ctx.pieceCapMax <= 16) || ctx.matchRule || opts.edgePick === 'end') && opts.euler !== false){
    const W1 = w + 1, lp = new Int32Array(W1 * (h + 1)); for(let i = 0; i < lp.length; i++) lp[i] = i;
    const lf = x => { while(lp[x] !== x){ lp[x] = lp[lp[x]]; x = lp[x]; } return x; };
    for(const id of activeIds){
      const x = id % w, y = (id - x) / w;
      for(const [ax, ay, bx, by, nx, ny] of [[x, y, x + 1, y, x, y - 1], [x, y + 1, x + 1, y + 1, x, y + 1], [x, y, x, y + 1, x - 1, y], [x + 1, y, x + 1, y + 1, x + 1, y]]){
        if(nx >= 0 && nx < w && ny >= 0 && ny < h && ctx.isActive(nx, ny)) continue;          // not an outline edge
        const a = ay * W1 + ax, b = by * W1 + bx; eVert[a] = 1; eVert[b] = 1; lp[lf(a)] = lf(b);
      }
    }
    let C = 0; for(let i = 0; i < lp.length; i++) if(eVert[i] && lf(i) === i) C++;            // separate outlines (outer + holes)
    const tp = new Int32Array(N); for(let i = 0; i < N; i++) tp[i] = i;
    const tf = x => { while(tp[x] !== x){ tp[x] = tp[tp[x]]; x = tp[x]; } return x; };
    for(const e of edges) tp[tf(e.a)] = tf(e.b);
    let R = 0; for(const id of activeIds) if(tf(id) === id) R++;                              // edge-connected parts of the board
    eulerRC = { R, C };
    const bud = (ctx.pieceCapMax != null && ctx.pieceCapMax <= 16) ? 2 * (ctx.pieceCapMax - R + C - 1) : -1;
    if(bud >= 0) eulerBudget = bud;
  }
  {                                                                                          // v168: corner numbers for every edge (the area budget uses them too)
    const W1 = w + 1;
    for(const e of edges){
      if(e.r1 === e.r2){ const c = Math.min(e.c1, e.c2); e.v1 = e.r1 * W1 + c + 1; e.v2 = (e.r1 + 1) * W1 + c + 1; }      // 'v' edge: the line x=c+1 from y=r to y=r+1
      else { const r = Math.min(e.r1, e.r2); e.v1 = (r + 1) * W1 + e.c1; e.v2 = (r + 1) * W1 + e.c1 + 1; }                   // 'h' edge: the line y=r+1 from x=c to x=c+1
    }
  }
  const eulerBudget0 = eulerBudget;
  const spotView = e => ({ key: e.key, c1: e.c1, r1: e.r1, c2: e.c2, r2: e.r2 });

  // ---- same-piece groups (union-find) ----
  const parent = new Int32Array(N); for(let i=0; i<N; i++) parent[i] = i;
  const members = new Map(); for(const i of activeIds) members.set(i, [i]);
  function find(x){ while(parent[x] !== x){ parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  let factRec = false; const factLog = [];               // v93: facts about tiles that do not touch (see patch_core93.py)
  let farGate = false, farPass = false, farHeld = [];    // v146: while farGate, union() holds back joins of groups that do not touch: [a, b, tag];
                                                         // farPass: this pass holds them (each block starts with farGate = farPass; a snapshot, the start of a trial, ends it)
  let factTag = '';                                      // v98: the rule a far join is reported with ('' = 'far-join')
  let unionGen = 0, linkGen = -1, propPos = 0;           // v99: joins so far / at the last same-link look; decisions collected by the current propagate()
  function groupsTouch(ra, rb){                          // v121: a tile of one group is beside a tile of the other
    const A = members.get(ra), B = members.get(rb), small = A.length <= B.length ? A : B, other = small === A ? rb : ra;
    for(const id of small){ const x = id % w, y = (id - x) / w; for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const nx = x + dx, ny = y + dy; if(nx >= 0 && ny >= 0 && nx < w && ny < h && find(ny * w + nx) === other) return true; } }
    return false;
  }
  function union(a, b){
    let ra = find(a), rb = find(b);
    if(ra === rb) return;
    if(farGate && !inProbe && !searchLite && Math.abs(a % w - b % w) + Math.abs(((a - a % w) - (b - b % w)) / w) !== 1 && !groupsTouch(ra, rb)){ farHeld.push([a, b, factTag]); return; }   // v146
    unionGen++;                                                                                                                            // v99
    if(factRec && Math.abs(a % w - b % w) + Math.abs(((a - a % w) - (b - b % w)) / w) !== 1 && !groupsTouch(ra, rb)) factLog.push([a, b, factTag || 'far-join', propPos]);       // v93, v98 tag, v99 position, v121 groups apart
    if(members.get(ra).length < members.get(rb).length){ const t = ra; ra = rb; rb = t; }
    parent[rb] = ra;
    for(const m of members.get(rb)) members.get(ra).push(m);
    members.delete(rb);
  }
  // v90: the puzzle's own links are decided 'same' from the start
  for(const [c1, r1, c2, r2] of (ctx.puzzleLinks || [])){
    const e = edgeBetween(c1, r1, c2, r2);
    if(!e || e.state === 1) continue;                     // a wall on a link: ctx.linkAcrossWall (the search finds nothing)
    e.state = 2; union(e.a, e.b);
  }
  // v90: Heterogeneous. The board has to be a sum of DIFFERENT allowed sizes; a finished piece takes its size from every other group.
  const heteroOn = !!ctx.heteroRule;
  const heteroAlias = heteroOn && !ctx.mingleAreaReal;    // Size Separation logic runs for Heterogeneous: name it so
  const tagOut = r => (heteroAlias && typeof r === 'string' && r.startsWith('mingle-area-')) ? 'hetero-' + r.slice(12) : r;
  let heteroStatic = false;
  if(heteroOn){
    const T = activeIds.length, lo = Math.max(1, ctx.sizeLo), hi = Math.min(ctx.sizeHi, T);
    let sizes = []; for(let s = lo; s <= hi; s++) sizes.push(s);
    if(ctx.useBank){ const bs = new Set(ctx.bankOrientations.map(o => o.cells.length)); sizes = sizes.filter(s => bs.has(s)); }
    const can = new Uint8Array(T + 1); can[0] = 1;
    for(const s of sizes) for(let t = T; t >= s; t--) if(can[t - s]) can[t] = 1;
    if(!can[T]) heteroStatic = true;
  }
  function heteroStep(need, capOf){
    const used = new Map();                                // size -> rep of the finished piece
    for(const [rep, mem] of members){
      if(need.get(rep) !== capOf.get(rep) || mem.length !== need.get(rep) || !groupComplete(rep, mem)) continue;
      if(used.has(mem.length)){ why = 'hetero-size'; return false; }
      used.set(mem.length, rep);
    }
    if(used.size === 0) return true;
    for(const rep of members.keys()){
      if(used.get(members.get(rep).length) === rep) continue;
      let lo = need.get(rep), hi = capOf.get(rep);
      while(lo <= hi && used.has(lo)) lo++;
      while(hi >= lo && used.has(hi)) hi--;
      if(lo > hi){ why = 'hetero-size'; return false; }
      need.set(rep, lo); capOf.set(rep, hi);
    }
    return true;
  }

  // ---- compass facts (v20): pairs of tiles that can never share a piece, found without any search ----
  const forbidden = [];                       // [idA, idB]
  if(ctx.compasses && ctx.compasses.size > 0){
    for(const key of ctx.compasses.keys()){
      const [cx, cy] = key.split(',').map(Number);
      if(!ctx.isActive(cx, cy)) continue;
      for(const id of activeIds){
        const x = id % w, y = (id - x) / w;
        if(x === cx && y === cy) continue;
        if(ctx.compasses.has(`${x},${y}`) && (y < cy || (y === cy && x < cx))) continue;   // compass-compass pairs once
        if(compassCannotShare(ctx, cx, cy, x, y)) forbidden.push([cid(cx, cy), id]);
      }
    }
  }

  {
    const areaCells = [], shapeCells = [];
    for(const id of activeIds){
      const x = id % w, y = (id - x) / w;
      const a = ctx.requiredAreaAt(x, y); if(a != null) areaCells.push([id, a]);
      const sh = ctx.requiredShapeAt(x, y); if(sh != null) shapeCells.push([id, sh]);
    }
    for(let i = 0; i < areaCells.length; i++) for(let j = i + 1; j < areaCells.length; j++) if(areaCells[i][1] !== areaCells[j][1]) forbidden.push([areaCells[i][0], areaCells[j][0]]);
    for(let i = 0; i < shapeCells.length; i++) for(let j = i + 1; j < shapeCells.length; j++) if(shapeCells[i][1] !== shapeCells[j][1]) forbidden.push([shapeCells[i][0], shapeCells[j][0]]);
  }
  if(ctx.watchtowers && ctx.watchtowers.size > 0){        // v33
    for(const [key, T] of ctx.watchtowers){
      const [vx, vy] = key.split(',').map(Number), t = [];
      for(const [c, r] of [[vx - 1, vy - 1], [vx, vy - 1], [vx - 1, vy], [vx, vy]]) if(c >= 0 && r >= 0 && c < w && r < h && ctx.isActive(c, r)) t.push(cid(c, r));
      if(t.length === T) for(let i = 0; i < t.length; i++) for(let j = i + 1; j < t.length; j++) forbidden.push([t[i], t[j], 'tower-wall']);
    }
  }
  // ============================================================================================================
  // v23: facts about ROSE WINDOWS, POLYOMINO STAMPS and the SHAPE BANK
  // Everything in this block holds in EVERY valid tiling (never a guess), so it can only decide edges, never lose a
  // solution. Each rule has a short tag that is attached to the deduce events (event.rule) and counted in stats.byRule;
  // the page footer lists them (build/improved_rules.json).
  //   rose-count    every rose type must appear equally often (that count = number of pieces) or the puzzle is impossible
  //   rose-pair     two roses of one type can never share a piece  -> no merge, wall between neighbouring ones
  //   rose-grow     a group that lacks a rose type must keep growing: one way out => that edge is NOT a wall
  //   rose-reach    ... and it must still be able to reach a rose of each missing type (within the size limit)
  //   rose-region   a region closed in by walls must hold the same number of every rose type; exactly one => it is one piece
  //   rose-size     (context) a piece has exactly one tile per rose type: size >= k, <= k + tiles without a rose, ...
  //   stamp-size    a stamp fixes the size of its piece (like an area number)
  //   shape-fit     the cells known to be together must still fit inside the stamp's shape
  //   bank-fit      ... or, with no stamp in the group, inside some shape of the bank
  //   stamp-pair    two same-shape stamps that no single placement can hold are never in one piece
  //   stamp-place   where can the stamp still go? what every remaining placement agrees on is decided
  // ============================================================================================================
  let searchLite = false;                  // v40: set by the edge search (opts.edgeLite) to skip heavy pruning-only steps
  const portSeen = new Set();              // v40: tilings already reported by an earlier slice
  let scanCapAt = Infinity;                // v40: the scan stops at this nowMs() time (portfolio)
  let why = '', failWhy = '';                   // 'why' = tag of the last failed check, failWhy = what made propagate() give up
  let failTrace = null, failAt = null, failAtTag = '';  // v102: the decisions of the last propagate() that ended in a contradiction, and the tiles where it broke (when a check noted them)
  function markAt(tag, tiles){ failAt = tiles.length > 400 ? tiles.slice(0, 400) : tiles.slice(); failAtTag = tag; }     // v130: was 60
  const hasCompass = !!(ctx.compasses && ctx.compasses.size > 0);
  const adjE = Array.from({ length: N }, () => []);
  for(const e of edges){ adjE[e.a].push({ e, o: e.b }); adjE[e.b].push({ e, o: e.a }); }
  // ============================================================================================================
  // v35: PALISADES. Before v35 a palisade was only checked by the search (`palisadeOk`); the propagation did not know it at all.
  // Everything here holds in EVERY valid tiling (never a guess), so it can only decide edges, never lose a solution.
  //   A palisade on a tile says how many of its 4 sides are walls. A side on the outline / next to an empty tile is a wall.
  //   0 = no wall, 1 = one, 2s = two OPPOSITE walls (straight), 2c = two walls at a right angle (bend), 3, 4 = a single tile.
  //   Side bits: 1 = N, 2 = E, 4 = S, 8 = W (set = wall).
  //   pal-count   a tile has no combination of sides left that fits its number (e.g. a 0 on the outline, a 1 / 0 on a corner, a 2s in a corner)
  //   pal-wall    every combination left has a wall on that side (a 3 / 4 / 2s / 2c against the outline: the sides that are left)
  //   pal-link    every combination left has an open side there (a 1 on the outline: the other three sides are links)
  //   pal-pair    palisades touching each other (side by side or corner to corner, up to 6 in one window) are tried together:
  //               every wall / link pattern of the sides of the window, kept only if each tile has its number, no wall has the same piece
  //               on both ends (so a 2x2 block never has exactly one wall) and no link joins two pieces known to differ. What all patterns
  //               share is decided. This is where the corner rules come from: a 1 corner to corner with a straight 2 must put its wall on
  //               one of the two sides facing the 2 (the 2 has exactly one open side towards the block), so the two far sides are links.
  //   pal-size    (in pieceInfo) a tile with k open sides is in a piece of at least k + 1 tiles (0: 5, 1: 4, 2: 3, 3: 2); a 4 is a piece of one
  //   pal-two     only 2 pieces can exist (Precision / Minimum that leaves room for two, 2 roses of a type, at most 2 regions): every wall
  //               separates the two pieces, so the two sides of a wall are different and the two sides of a link are equal ("colours").
  //               Round any cycle the number of walls is even. A straight 2: the tiles on its two opposite sides are the same piece
  //               (even when nothing joins them), a bend 2: they are different pieces. Used as one parity union-find over all tiles.
  //   Placements (stamp / bank / Boxy / Match / Mismatch candidates) also have to give every palisade tile inside them the right number of
  //   neighbours (a piece never gives a 4 a neighbour, a rectangle gives its inner tile 4), and no palisade tile outside next to it can be
  //   a 0 (its side towards the piece is a wall).
  // ============================================================================================================
  const PAL_MASKS = { '0': [0], '1': [1, 2, 4, 8], '2s': [5, 10], '2c': [3, 6, 12, 9], '3': [7, 14, 13, 11], '4': [15] };
  const palList = [], palAt = new Int32Array(N).fill(-1);
  let palMin = null, palCap = null;               // v53c: palCap = largest piece a palisade tile can be in (0 = no bound)
  const wallyOn = !!ctx.wallyRule;                       // v89
  const pop4 = m => (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1) + ((m >> 3) & 1);
  if((ctx.palisades && ctx.palisades.size > 0) || wallyOn){
    palMin = new Int8Array(N);
    for(const [key, type0] of (ctx.palisades || new Map())){
      const type = String(type0), masks = PAL_MASKS[type];
      if(!masks) continue;
      const [pc, pr] = key.split(',').map(Number);
      if(!ctx.isActive(pc, pr)) continue;
      const sd = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dc, dr]) => {
        const x = pc + dc, y = pr + dr;
        return (x < 0 || y < 0 || x >= w || y >= h || !ctx.isActive(x, y)) ? null : { e: edgeBetween(pc, pr, x, y), o: cid(x, y) };
      });
      let fixedM = 0; sd.forEach((s, i) => { if(!s) fixedM |= 1 << i; });
      const ok = masks.filter(m => (m & fixedM) === fixedM && (!wallyOn || pop4(m) >= 2));   // v89 / v91: + Wally (outline sides count)
      const okMask = new Uint8Array(16); for(const m of ok) okMask[m] = 1;
      const wallOk = [0, 1, 2, 3].map(i => ok.some(m => (m >> i) & 1));
      const pop = m => (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1) + ((m >> 3) & 1);
      const id = cid(pc, pr);
      palMin[id] = type === '4' ? 1 : 1 + (4 - pop(masks[0]));
      palAt[id] = palList.length;
      palList.push({ id, c: pc, r: pr, type, sd, ok, okMask, wallOk });
    }
    // v89 / v91: Wally: every other active tile gets a hidden palisade 'W' (at least 2 walls, the outline counts: no T tetromino)
    if(wallyOn) for(const id of activeIds){
      if(palAt[id] >= 0) continue;
      const pc = id % w, pr = (id - pc) / w;
      const sd = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dc, dr]) => {
        const x = pc + dc, y = pr + dr;
        return (x < 0 || y < 0 || x >= w || y >= h || !ctx.isActive(x, y)) ? null : { e: edgeBetween(pc, pr, x, y), o: cid(x, y) };
      });
      let fixedM = 0; sd.forEach((s, i) => { if(!s) fixedM |= 1 << i; });
      const ok = []; for(let m = 15; m >= 0; m--) if((m & fixedM) === fixedM && pop4(m) >= 2) ok.push(m);     // v91: outline sides count
      const okMask = new Uint8Array(16); for(const m of ok) okMask[m] = 1;
      const wallOk = [0, 1, 2, 3].map(i => ok.some(m => (m >> i) & 1));
      palAt[id] = palList.length;
      palList.push({ id, c: pc, r: pr, type: 'W', wally: true, sd, ok, okMask, wallOk });
    }
    // v53c: a 3 joins its piece through its one open side; when every side that can be open leads to another 3, that 3's only open side points
    // back, so the piece is exactly those two tiles (a domino, direction unknown). palCap = 2 feeds the size (need / cap, Mingle Area, ...).
    if(opts.palDomino !== false) for(const P of palList){
      if(P.type !== '3') continue;
      let any = false, all3 = true;
      for(let i = 0; i < 4; i++){
        if(!P.sd[i] || !P.ok.some(m => !((m >> i) & 1))) continue;          // this side is a wall in every allowed mask
        any = true;
        const q = palAt[P.sd[i].o];
        if(q < 0 || palList[q].type !== '3'){ all3 = false; break; }
      }
      if(any && all3){ if(!palCap) palCap = new Int8Array(N); palCap[P.id] = 2; }
    }
  }
  const palOn = palList.length > 0;
  // v136: the largest piece a compass allows, from the board alone (was inline in the Match setup, v69b / v82b); memo per tile
  const cmpMaxOn = opts.compassMax !== false && hasCompass && !!ctx.activeRows;
  const cmpMaxMemo = new Map();
  function compassMaxAt(x, y, cp){
    const key = x + ',' + y; let hi = cmpMaxMemo.get(key);
    if(hi !== undefined) return hi;
    hi = Infinity;
    const R = ctx.activeRows, C = ctx.activeCols;
    let t;
    if(cp.n != null && cp.s != null && cp.e != null && cp.w != null) hi = Math.min(hi, 1 + cp.n + cp.s + cp.e + cp.w);
    if(cp.s != null){ t = cp.s; for(let r = 0; r <= y; r++) t += R[r]; hi = Math.min(hi, t); }
    if(cp.n != null){ t = cp.n; for(let r = y; r < R.length; r++) t += R[r]; hi = Math.min(hi, t); }
    if(cp.e != null){ t = cp.e; for(let c = 0; c <= x; c++) t += C[c]; hi = Math.min(hi, t); }
    if(cp.w != null){ t = cp.w; for(let c = x; c < C.length; c++) t += C[c]; hi = Math.min(hi, t); }
    if(opts.matchCompCap !== false){                                          // two or more known sides at once
      const known = ['n', 's', 'e', 'w'].filter(d => cp[d] != null);
      for(let m = 3; m < (1 << known.length); m++){
        if(!(m & (m - 1))) continue;
        const ds = known.filter((d, i) => (m >> i) & 1); let t2 = 0;
        for(const d of ds) t2 += cp[d];
        for(const id of activeIds){ const X = id % w, Y = (id - X) / w;
          if(!ds.some(d => d === 'n' ? Y < y : d === 's' ? Y > y : d === 'w' ? X < x : X > x)) t2++; }
        hi = Math.min(hi, t2);
      }
    }
    cmpMaxMemo.set(key, hi);
    return hi;
  }
  // v137: THE CLUE SIZE TABLE (see build/patch_core137.py): per tile, the smallest / largest piece its clue allows, and the tag of that bound
  const cLo = new Int16Array(N), cHi = new Int16Array(N).fill(32767), cLoTag = new Array(N).fill(''), cHiTag = new Array(N).fill('');
  let clueSizeOn = false;
  function clueBound(id, lo, hi, tag){
    if(lo > cLo[id]){ cLo[id] = lo; cLoTag[id] = tag; clueSizeOn = true; }
    if(hi < cHi[id]){ cHi[id] = hi; cHiTag[id] = tag; clueSizeOn = true; }
  }
  if(palMin) for(const id of activeIds){                         // palisade: k open sides -> >= k + 1; a 4 -> 1; the 3-3 domino -> <= 2
    const pm = palMin[id]; if(!pm) continue;
    clueBound(id, pm, pm === 1 ? 1 : (palCap && palCap[id]) ? palCap[id] : 32767, 'pal-size');
  }
  if(hasCompass) for(const [key, cp] of ctx.compasses){          // compass: the exact minimum, the maximum from the board
    const [x, y] = key.split(',').map(Number); if(!ctx.isActive(x, y)) continue;
    clueBound(cid(x, y), compassMinSize(cp), cmpMaxOn ? compassMaxAt(x, y, cp) : 32767, 'compass');
  }
  // the masks of a tile that still agree with the decided edges
  function palMasksNow(t){
    const out = [];
    for(const m of t.ok){
      let good = true;
      for(let i = 0; i < 4; i++){
        const s = t.sd[i]; if(!s) continue;
        const st = s.e.state;
        if(st === 1 ? !((m >> i) & 1) : (st === 2 && ((m >> i) & 1))){ good = false; break; }
      }
      if(good && (!briOn || cornerPalOk(t, m, BRI_BAD)) && (!looOn || cornerPalOk(t, m, LOO_BAD))) out.push(m);   // v36 / v37
    }
    return out;
  }
  // a complete piece P (marked in markBuf) has to give every palisade tile in it the right sides, and none outside may need a link towards it
  function palPlaceOk(P){
    for(const id of P){
      const pi = palAt[id];
      if(pi >= 0){
        const t = palList[pi]; let m = 0;
        for(let i = 0; i < 4; i++){ const s = t.sd[i]; if(!s || markBuf[s.o] !== markGen) m |= 1 << i; }
        if(!t.okMask[m]) return false;
      }
      for(const { o } of adjE[id]){
        if(markBuf[o] === markGen) continue;
        const pj = palAt[o]; if(pj < 0) continue;
        const t = palList[pj];
        for(let i = 0; i < 4; i++){ const s = t.sd[i]; if(s && s.o === id){ if(!t.wallOk[i]) return false; break; } }
      }
    }
    return true;
  }
  // --- 1. one tile: which of its side patterns are left? ---
  function palTileStep(){
    const out = [], link = [];
    for(const t of palList){
      const ms = palMasksNow(t);
      if(ms.length === 0){ why = t.wally ? 'wally-count' : 'pal-count'; return null; }
      for(let i = 0; i < 4; i++){
        const s = t.sd[i]; if(!s || s.e.state !== 0) continue;
        let all1 = true, all0 = true;
        for(const m of ms){ if((m >> i) & 1) all0 = false; else all1 = false; }
        if(all1){ s.e.state = 1; out.push({ e: s.e, value: 'wall', rule: t.wally ? 'wally-wall' : 'pal-wall' }); }
        else if(all0){ s.e.state = 2; link.push(s.e); out.push({ e: s.e, value: 'same', rule: t.wally ? 'wally-link' : 'pal-link' }); }
      }
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // --- 2. only two pieces: colours (parity union-find) ---
  let palTwoCache = null;
  function palTwoOn(){
    if(palTwoCache !== null) return palTwoCache;
    let mx = Infinity;
    if(ctx.maxRegions != null) mx = Math.min(mx, ctx.maxRegions);
    if(ctx.sizeLo >= 1) mx = Math.min(mx, Math.floor(activeIds.length / ctx.sizeLo));
    if(roseTypeList.length > 0 && roseCount[0] >= 1) mx = Math.min(mx, roseCount[0]);
    palTwoCache = mx <= 2;
    return palTwoCache;
  }
  const ppar = new Int32Array(N), prel = new Uint8Array(N);
  let pRel = 0;
  function pfind(x){
    let r = x, p = 0;
    while(ppar[r] !== r){ p ^= prel[r]; r = ppar[r]; }
    let cur = x, cp = p;
    while(cur !== r){ const nx = ppar[cur], old = prel[cur]; ppar[cur] = r; prel[cur] = cp; cur = nx; cp ^= old; }
    pRel = p;
    return r;
  }
  function padd(a, b, x){                                   // colour(a) xor colour(b) = x; false = contradiction
    const ra = pfind(a), pa = pRel, rb = pfind(b), pb = pRel;
    if(ra === rb) return (pa ^ pb) === x;
    ppar[ra] = rb; prel[ra] = pa ^ pb ^ x;
    return true;
  }
  const palTwoTag = (ctx.palisades && ctx.palisades.size > 0) ? 'pal-two' : 'wally-two';    // v89
  function palParityStep(dmap){
    for(const id of activeIds){ ppar[id] = id; prel[id] = 0; }
    for(const id of activeIds){ const r = find(id); if(r !== id && !padd(id, r, 0)){ why = palTwoTag; return null; } }
    for(const e of edges){ if(e.state === 0) continue; if(!padd(e.a, e.b, e.state === 1 ? 1 : 0)){ why = palTwoTag; return null; } }
    for(const [ra, set] of dmap) for(const rb of set) if(ra < rb && !padd(ra, rb, 1)){ why = palTwoTag; return null; }
    for(const t of palList){
      const ms = palMasksNow(t);
      if(ms.length === 0){ why = t.wally ? 'wally-count' : 'pal-count'; return null; }
      for(let i = 0; i < 4; i++) for(let j = i + 1; j < 4; j++){
        const a = t.sd[i], b = t.sd[j]; if(!a || !b) continue;
        const x = ((ms[0] >> i) ^ (ms[0] >> j)) & 1;
        let same = true; for(const m of ms) if((((m >> i) ^ (m >> j)) & 1) !== x){ same = false; break; }
        if(same && !padd(a.o, b.o, x)){ why = palTwoTag; return null; }
      }
    }
    const out = [], link = [];
    for(const e of spots){
      if(e.state !== 0) continue;
      const ra = pfind(e.a), pa = pRel, rb = pfind(e.b), pb = pRel;
      if(ra !== rb) continue;
      if(((pa ^ pb) & 1) === 0){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: palTwoTag }); }
      else { e.state = 1; out.push({ e, value: 'wall', rule: palTwoTag }); }
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // v135: the window step for palisades that touch (pal-pair) is removed: redundant on the campaign

  // ---- v96 (V1.0.3): wally-ends (see build/patch_core96.py) ----
  const weOn = !!ctx.wallyRule && opts.wallyEnds !== false;
  const weCap = new Int8Array(N).fill(2);                 // most links a tile can have from its own clue: palisade 3 -> 1, palisade 4 -> 0
  if(weOn && ctx.palisades) for(const [k, t] of ctx.palisades){ const [x, y] = k.split(',').map(Number); if(ctx.isActive(x, y)){ if(t === '3') weCap[cid(x, y)] = 1; else if(t === '4') weCap[cid(x, y)] = 0; } }
  const weL = new Int8Array(N), weO = new Int8Array(N);
  function wallyEndsStep(){                              // null = impossible, else [{ e, value, rule }]
    for(const id of activeIds){ let l = 0, o = 0; for(const { e } of adjE[id]){ if(e.state === 2) l++; else if(e.state === 0) o++; } weL[id] = l; weO[id] = o; }
    const cap = id => Math.min(2, weCap[id], weL[id] + weO[id]);  // most links the tile can still get
    const out = [], link = [];
    const ends = new Map();
    for(const id of activeIds) if(cap(id) <= 1){ const r = find(id); ends.set(r, (ends.get(r) || 0) + 1); }
    for(const [r, n] of ends){
      if(n > 2){ why = 'wally-ends'; return null; }     // three ends in one piece
      const mem = members.get(r);
      if(n < 2 || mem.length < 2) continue;
      // a path from one known end to the other: every other tile of the piece goes through
      for(const id of mem){
        if(cap(id) <= 1 || weO[id] === 0 || weL[id] + weO[id] !== 2) continue;
        for(const { e } of adjE[id]) if(e.state === 0){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: 'wally-ends' }); }
      }
      if(out.length) break;
      // a group with an end of its own can not join it (a third end)
      for(const id of mem) for(const { e, o } of adjE[id]){ if(e.state !== 0) continue; const ro = find(o); if(ro !== r && (ends.get(ro) || 0) > 0){ e.state = 1; out.push({ e, value: 'wall', rule: 'wally-ends' }); } }
      if(out.length) break;
      // joined by links from end to end: that path is the whole piece
      markGen++; for(const id of mem) markBuf[id] = markGen;
      const seen = [mem[0]]; let k = 0; const got = new Set(seen);
      while(k < seen.length){ const x = seen[k++]; for(const { e, o } of adjE[x]) if(e.state === 2 && markBuf[o] === markGen && !got.has(o)){ got.add(o); seen.push(o); } }
      if(seen.length === mem.length){
        for(const id of mem) for(const { e, o } of adjE[id]) if(e.state === 0 && markBuf[o] !== markGen){ e.state = 1; out.push({ e, value: 'wall', rule: 'wally-ends' }); }
        if(out.length) break;
      }
    }
    for(const e of link) union(e.a, e.b);
    if(out.length) return out;
    // the budget: sum of (2 - links) = 2 x (paths of 2+ tiles) + 2 x (single tiles) <= 2 x (most pieces)
    if(ctx.pieceCapMax != null){
      let sum = 0; for(const id of activeIds) sum += 2 - cap(id);
      const slack = 2 * ctx.pieceCapMax - sum;
      if(slack < 0){ why = 'wally-ends'; return null; }
      if(slack === 0 && opts.wallyBudgetChain !== false){    // v119: every tile gets exactly cap(t) links: try each open edge both ways on the link counts alone
        const tgt = new Int8Array(N); for(const id of activeIds) tgt[id] = cap(id);
        const ws = new Map(), dL = new Map(), dO = new Map(), q = [];
        const Lx = t => weL[t] + (dL.get(t) || 0), Ox = t => weO[t] + (dO.get(t) || 0);
        const setE = (e, v) => { ws.set(e, v); for(const t of [e.a, e.b]){ dO.set(t, (dO.get(t) || 0) - 1); if(v === 2) dL.set(t, (dL.get(t) || 0) + 1); q.push(t); } };
        const fails = (e0, v0) => {                         // true: deciding e0 = v0 leaves some tile with too few or too many links
          ws.clear(); dL.clear(); dO.clear(); q.length = 0; setE(e0, v0);
          for(let k = 0; k < q.length; k++){
            if(k > 400) return false;                        // keep it local
            const t = q[k], l = Lx(t), o = Ox(t);
            if(l > tgt[t] || l + o < tgt[t]) return true;
            if(o === 0 || (l !== tgt[t] && l + o !== tgt[t])) continue;
            const v = l === tgt[t] ? 1 : 2;
            for(const { e } of adjE[t]) if(e.state === 0 && !ws.has(e)) setE(e, v);
          }
          return false;
        };
        for(const e of spots){
          if(e.state !== 0) continue;
          if(fails(e, 1)){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: 'wally-ends' }); break; }
          if(fails(e, 2)){ e.state = 1; out.push({ e, value: 'wall', rule: 'wally-ends' }); break; }
        }
        if(out.length){ for(const e of link) union(e.a, e.b); return out; }
      }
      if(slack === 0){                                    // no tile can fall short of what it can still get: a tile with exactly that many sides takes them all
        for(const id of activeIds){
          if(weO[id] === 0 || cap(id) !== weL[id] + weO[id]) continue;
          for(const { e } of adjE[id]) if(e.state === 0){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: 'wally-ends' }); }
        }
        for(const e of link) union(e.a, e.b);
      }
    }
    return out;
  }
  function palisadeStep(dmap){
    const a = palTileStep();
    if(a === null || a.length > 0) return a;
    if(palTwoOn()){ const b = palParityStep(dmap); if(b === null || b.length > 0) return b; }
    return [];                                                  // v135: no pal-pair window step
  }
  // ---- v152: two sizes (see build/patch_core152.py): two pieces and an inequality wall ----
  const tsIneq = [];                                         // [smaller tile, bigger tile] of every inequality wall between two active tiles
  for(const se of (specialEdges || [])){
    if(se.kind !== 'lt' && se.kind !== 'gt') continue;
    if(!ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    const a = cid(se.c1, se.r1), b = cid(se.c2, se.r2);
    tsIneq.push(se.kind === 'lt' ? [a, b] : [b, a]);
  }
  // ---- v153: two-piece sizes (see build/patch_core153.py) ----
  const tpsRel = [];                                         // { a, b, kind, value } of every size-comparing wall between two active tiles
  for(const se of (specialEdges || [])){
    if(se.kind !== 'lt' && se.kind !== 'gt' && se.kind !== 'diff') continue;
    if(!ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    tpsRel.push({ a: cid(se.c1, se.r1), b: cid(se.c2, se.r2), kind: se.kind, value: se.value || 0 });
  }
  let tpsOnC = null;
  const tpsOn = () => {
    if(tpsOnC === null) tpsOnC = opts.twoPieceSize !== false && activeIds.length >= 2 && palTwoOn() && edges.some(e => e.fixed);
    return tpsOnC;
  };
  function twoPieceSizes(need, capOf, dmap){                 // false = impossible (why is set)
    const tag = 'two-piece-size', T = activeIds.length;
    const ok = new Uint8Array(T + 1); for(let s = 1; s < T; s++) ok[s] = 1;      // the sizes a piece can have
    for(const r of tpsRel){
      if(r.kind !== 'diff') continue;
      const lo = (T - r.value) / 2, hi = (T + r.value) / 2;
      for(let s = 1; s < T; s++) if(s !== lo && s !== hi) ok[s] = 0;
    }
    const clamp = (rep, lo, hi) => {                         // narrow rep to sizes in [lo, hi] that are ok
      let a = Math.max(lo, need.get(rep)), b = Math.min(hi, capOf.get(rep));
      while(a <= b && !ok[a]) a++;
      while(b >= a && !ok[b]) b--;
      if(a > b){ why = tag; markAt(tag, members.get(rep)); return false; }
      need.set(rep, a); capOf.set(rep, b); return true;
    };
    for(const rep of members.keys()) if(!clamp(rep, 1, T - 1)) return false;
    const half = T / 2;
    for(const r of tpsRel){
      if(r.kind === 'diff') continue;
      const [s, b] = r.kind === 'lt' ? [r.a, r.b] : [r.b, r.a];
      if(!clamp(find(b), Math.floor(half) + 1, T - 1)) return false;
      if(!clamp(find(s), 1, Math.ceil(half) - 1)) return false;
    }
    for(let round = 0; round < 2; round++) for(const [rep, set] of dmap){                // the other piece takes what is left
      if(!members.has(rep)) continue;
      const lo = need.get(rep), hi = capOf.get(rep);
      for(const o of set){ if(!members.has(o)) continue; if(!clamp(o, T - hi, T - lo)) return false; }
    }
    return true;
  }
  // ---- v155: piece sizes from the board's area (piece-sum, see build/patch_core155.py) ----
  const psK = (ctx.pieceLo != null && ctx.pieceLo === ctx.pieceHi) ? ctx.pieceLo : null;
  let psEq = null;                                            // [a, b, n]: tiles on both sides of a Gemini (n = 0) or difference wall N
  function pieceSum(need, capOf, dmap){                       // false = impossible (why is set)
    if(psK == null || opts.pieceSum === false) return true;
    if(!psEq){ psEq = []; for(const g of gdAll) if(g.gem) psEq.push([g.a, g.b, 0]); for(const r of tpsRel) if(r.kind === 'diff') psEq.push([r.a, r.b, r.value]); }
    const tag = 'piece-sum', T = activeIds.length;
    const apart = (g, h) => { if(g === h) return false; const d = dmap.get(g); if(d && d.has(h)) return true; return need.get(g) > capOf.get(h) || need.get(h) > capOf.get(g); };
    const fixed = [];
    for(const rep of members.keys()) if(need.get(rep) === capOf.get(rep)) fixed.push(rep);
    fixed.sort((x, y) => capOf.get(y) - capOf.get(x));
    const clique = [];                                        // groups of known size, pairwise different pieces
    for(const g of fixed) if(clique.every(c => apart(g, c))) clique.push(g);
    let R = T; for(const c of clique) R -= capOf.get(c);
    const U = psK - clique.length;
    if(U < 0 || R < 0 || (U === 0 && R !== 0) || (U > 0 && R < U)){ why = tag; return false; }
    if(U === 0) return true;
    const inC = new Set(clique);
    const outside = g => !inC.has(g) && clique.every(c => apart(g, c));
    const set = (g, lo, hi) => {
      const a = Math.max(need.get(g), lo), b = Math.min(capOf.get(g), hi);
      if(a > b){ why = tag; markAt(tag, members.get(g)); return false; }
      need.set(g, a); capOf.set(g, b); return true;
    };
    const lo1 = Math.max(1, ctx.sizeLo || 1);
    for(const g of members.keys()) if(outside(g) && !set(g, 1, R - (U - 1) * lo1)) return false;
    if(U === 1){ for(const g of members.keys()) if(outside(g) && !set(g, R, R)) return false; return true; }
    const gemE = [];                                          // Gemini walls between two groups outside the known pieces
    for(const [a, b, n] of psEq){
      const ga = find(a), gb = find(b);
      if(ga === gb || !outside(ga) || !outside(gb)) continue;
      if(U === 2){                                            // ga and gb are the two pieces left
        const s = (R - n) / 2, t = (R + n) / 2;
        if(s !== Math.floor(s) || s < 1){ why = tag; markAt(tag, members.get(ga).concat(members.get(gb))); return false; }
        if(!set(ga, s, t) || !set(gb, s, t)) return false;
      } else if(n === 0) gemE.push([ga, gb]);
    }
    if(U > 2 && gemE.length >= U - 1){                        // U groups of one size (Gemini walls), all different pieces: R / U each
      const up = new Map(), fr = x => { while(up.has(x)) x = up.get(x); return x; };
      for(const [x, y] of gemE){ const px = fr(x), py = fr(y); if(px !== py) up.set(px, py); }
      const cls = new Map();
      for(const [x, y] of gemE) for(const g of [x, y]){ const k = fr(g); if(!cls.has(k)) cls.set(k, new Set()); cls.get(k).add(g); }
      const linked = (x, y) => gemE.some(([p, q]) => (p === x && q === y) || (p === y && q === x));
      for(const M of cls.values()){
        if(M.size !== U) continue;
        const L = [...M]; let all = true;
        for(let i = 0; i < L.length && all; i++) for(let j = i + 1; j < L.length && all; j++) if(!apart(L[i], L[j]) && !linked(L[i], L[j])) all = false;
        if(!all) continue;
        if(R % U !== 0){ why = tag; markAt(tag, L.flatMap(g => members.get(g))); return false; }
        for(const g of L) if(!set(g, R / U, R / U)) return false;
      }
    }
    return true;
  }
  const twoSizesOn = () => opts.twoSizes !== false && tsIneq.length > 0 && palTwoOn();
  function twoSizesStep(dmap){
    const tag = 'two-sizes';
    for(const id of activeIds){ ppar[id] = id; prel[id] = 0; }
    for(const id of activeIds){ const r = find(id); if(r !== id && !padd(id, r, 0)){ why = tag; return null; } }
    for(const e of edges){ if(e.state === 0) continue; if(!padd(e.a, e.b, e.state === 1 ? 1 : 0)){ why = tag; markAt(tag, [e.a, e.b]); return null; } }
    for(const [ra, set] of dmap) for(const rb of set) if(ra < rb && !padd(ra, rb, 1)){ why = tag; return null; }
    const [s0, b0] = tsIneq[0];
    for(const [s, b] of tsIneq){
      if(!padd(s, b, 1) || !padd(s, s0, 0) || !padd(b, b0, 0)){ why = tag; markAt(tag, [s, b]); return null; }
    }
    const out = [], link = [];
    for(const e of spots){
      if(e.state !== 0) continue;
      const ra = pfind(e.a), pa = pRel, rb = pfind(e.b), pb = pRel;
      if(ra !== rb) continue;
      if(((pa ^ pb) & 1) === 0){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: tag }); }
      else { e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
    }
    for(const e of link) union(e.a, e.b);
    if(out.length) return out;
    const g0 = members.size, h0 = farHeld.length, first = new Map();     // groups of one colour are one piece
    const join = [];
    for(const rep of members.keys()){
      const r = pfind(rep), p = pRel, k = r * 2 + p, f = first.get(k);
      if(f === undefined) first.set(k, rep); else join.push([f, rep]);
    }
    if(join.length){
      factTag = tag; try { for(const [a, b] of join) union(members.has(a) ? members.get(a)[0] : a, members.get(b)[0]); } finally { factTag = ''; }
    }
    if(members.size !== g0 || farHeld.length !== h0) out.again = true;
    return out;
  }
  // ---- v149: half-turn (see build/patch_core149.py): two congruent pieces filling a rectangle are turned copies of each other ----
  let htRho = null, htChecked = false;
  function htOn(){
    if(htChecked) return htRho !== null;
    htChecked = true;
    if(opts.halfTurn === false || activeIds.length < 2 || activeIds.length % 2 !== 0 || !palTwoOn()) return false;
    let x0 = w, x1 = -1, y0 = h, y1 = -1;
    for(const id of activeIds){ const x = id % w, y = (id - x) / w; if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
    if((x1 - x0 + 1) * (y1 - y0 + 1) !== activeIds.length) return false;                 // not a full rectangle
    let gem = false, wall = false;
    for(const se of (specialEdges || [])) if(se.kind === 'gemini' && ctx.isActive(se.c1, se.r1) && ctx.isActive(se.c2, se.r2)) gem = true;
    for(const e of edges) if(e.fixed){ wall = true; break; }
    if(!(ctx.matchRule || gem)) return false;                                              // congruent pieces
    if(!(wall || gem || ctx.sizeHi < activeIds.length)) return false;                      // at least two pieces
    htRho = new Int32Array(N).fill(-1);
    for(const id of activeIds){ const x = id % w, y = (id - x) / w; htRho[id] = cid(x0 + x1 - x, y0 + y1 - y); }
    return true;
  }
  function halfTurnStep(dmap){
    const tag = 'half-turn';
    for(const id of activeIds){ ppar[id] = id; prel[id] = 0; }
    for(const id of activeIds){ const r = find(id); if(r !== id && !padd(id, r, 0)){ why = tag; markAt(tag, members.get(find(id)) || [id]); return null; } }
    for(const e of edges){ if(e.state === 0) continue; if(!padd(e.a, e.b, e.state === 1 ? 1 : 0)){ why = tag; markAt(tag, [e.a, e.b]); return null; } }
    for(const [ra, set] of dmap) for(const rb of set) if(ra < rb && !padd(ra, rb, 1)){ why = tag; return null; }
    for(const id of activeIds){ const t = htRho[id]; if(id < t && !padd(id, t, 1)){ why = tag; markAt(tag, [id, t]); return null; } }   // a tile and its turned copy: different pieces
    for(const t of palList){
      const ms = palMasksNow(t);
      if(ms.length === 0){ why = t.wally ? 'wally-count' : 'pal-count'; return null; }
      for(let i = 0; i < 4; i++) for(let j = i + 1; j < 4; j++){
        const a = t.sd[i], b = t.sd[j]; if(!a || !b) continue;
        const x = ((ms[0] >> i) ^ (ms[0] >> j)) & 1;
        let same = true; for(const m of ms) if((((m >> i) ^ (m >> j)) & 1) !== x){ same = false; break; }
        if(same && !padd(a.o, b.o, x)){ why = tag; return null; }
      }
    }
    const out = [], link = [];
    for(const e of spots){
      if(e.state !== 0) continue;
      const ra = pfind(e.a), pa = pRel, rb = pfind(e.b), pb = pRel;
      if(ra !== rb) continue;
      if(((pa ^ pb) & 1) === 0){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: tag }); }
      else { e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // ============================================================================================================
  // v36: BRICKY. Before v36 the rule was only checked by the search (`vertexOk`): the propagation did not know it.
  // Bricky = no grid point where FOUR wall segments meet. Everything here holds in EVERY valid tiling (never a guess).
  //   A grid point (vertex) touches 4 tiles TL TR BL BR and 4 segments: N (TL|TR), E (TR|BR), S (BL|BR), W (TL|BL).
  //   A segment is a wall when its two tiles are different pieces, or one is an empty tile / outside the board; two void tiles side by
  //   side have no wall between them (so every vertex on the outline is safe, and so is every vertex with two void tiles side by side).
  //   bri-three   three segments are walls -> the fourth one is a link ("if 3 walls are at a corner, the 4th place has to connect")
  //   bri-pinch   two tiles that touch only at the corner are one piece (A and D, or B and C): the other two tiles can not both be different
  //               pieces, so one of them joins; as soon as one is known to be another piece (or a hole), the other one is a link. Also: with A, D in
  //               one piece, the two segments round B are both walls or both links (B is in the piece or not), and the same round C.
  //   bri-vertex  anything else the corner decides once all the ways the 4 tiles can be split into pieces are tried (every split has to agree with
  //               the decided edges, the groups known to be one piece / known to differ, and must not give 4 walls). Also the failure tag.
  //   "No piece can END at a poking-in corner": a corner where two walls already meet at a right angle (a hole, or hand walls) points INTO the board.
  //               The tile diagonal to it can not be the corner of its own piece (its two sides would be the other two walls = 4 walls):
  //               it has to join one of its two neighbours. Used in three places:
  //     - pieceInfo: such a tile can not be a piece of one (need >= 2)                                   [briSingleBad]
  //     - placements (stamp / bank / Boxy / Match / Mismatch candidates): a piece with a corner (or a pinch) where the other two segments are
  //       certainly walls is not a placement                                                             [briPlaceOk]
  //     - palisades: a side pattern with both sides at such a corner is not possible                      [briPalMask]
  // The step is written for any "bad number of walls" so Loopy (exactly 3) can reuse it later: only briBad() and the gate change.
  // ============================================================================================================
  const briOn = !!ctx.brickyRule;
  const briV = [], briAtIdx = new Array((w + 1) * (h + 1)).fill(null);   // vertices worth looking at; briAtIdx[vy * (w + 1) + vx] -> vertex
  // v113: the corners of each tile are in cnCorner (shared with Loopy)
  const briCornerUnused = null;              // per tile: its 4 corners NE SE SW NW as { V, a, b } (a, b = the 2 segments NOT touching the tile; hn / vn = the horizontal / vertical neighbour at that corner, -1 = void)
  const BRI_SEG = [[0, 1], [1, 3], [2, 3], [0, 2]];       // N E S W as pairs of tile slots (0 = TL, 1 = TR, 2 = BL, 3 = BR)
  const briBad = nw => nw === 4;
  const act = (c, r) => c >= 0 && r >= 0 && c < w && r < h && ctx.isActive(c, r);
  if(briOn){
    for(let vy = 0; vy <= h; vy++) for(let vx = 0; vx <= w; vx++){
      const tc = [[vx - 1, vy - 1], [vx, vy - 1], [vx - 1, vy], [vx, vy]];
      const tid = tc.map(([c, r]) => act(c, r) ? cid(c, r) : -1);
      if(tid.every(t => t < 0)) continue;
      if(BRI_SEG.some(([i, j]) => tid[i] < 0 && tid[j] < 0)) continue;     // two void tiles side by side: this vertex can never have 4 walls
      const se = BRI_SEG.map(([i, j]) => (tid[i] >= 0 && tid[j] >= 0) ? edgeBetween(tc[i][0], tc[i][1], tc[j][0], tc[j][1]) : null);
      const V = { vx, vy, tid, se, nAct: tid.filter(t => t >= 0).length };
      briV.push(V); briAtIdx[vy * (w + 1) + vx] = V;
    }
  }
  // state of a segment: 1 = certainly a wall, 0 = certainly a link, 2 = not known
  function briSeg(V, k){
    const e = V.se[k];
    if(!e) return 1;                                      // a void tile next to an active one (two void tiles never get here)
    return e.state === 1 ? 1 : e.state === 2 ? 0 : 2;
  }
  // a tile that is a piece of one has its 2 sides at every corner as walls: bad when the 2 other segments at some corner are certain walls
  // --- 1. one vertex: try every split of its tiles into pieces ---
  const briBlk = [-1, -1, -1, -1], briReps = [-1, -1, -1, -1], briSlots = [0, 0, 0, 0];
  const briCan = [[false, false], [false, false], [false, false], [false, false]], briIsW = [false, false, false, false];
  // ---- v151: apart cover (see build/patch_core151.py): the tiles outside a piece hold one of every pair known apart ----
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
    const out = [], link = [];
    for(const V of briV){
      let nw = 0, nl = 0;
      for(let k = 0; k < 4; k++){ const s = briSeg(V, k); if(s === 1) nw++; else if(s === 0) nl++; }
      if(nl > 0) continue;                                // a link: this corner is fine whatever the rest does
      if(briBad(nw)){ why = 'bri-vertex'; return null; }
      const t = V.tid;
      const pinch = (t[0] >= 0 && t[3] >= 0 && find(t[0]) === find(t[3])) || (t[1] >= 0 && t[2] >= 0 && find(t[1]) === find(t[2]));
      if(nw < 3 && !pinch) continue;                      // two or fewer walls and no pinch: "not all four" is a plain either-or, nothing to decide
      let ns = 0; for(let i = 0; i < 4; i++){ briReps[i] = t[i] >= 0 ? find(t[i]) : -1; briBlk[i] = -1; if(t[i] >= 0) briSlots[ns++] = i; }
      const slots = briSlots, reps = briReps, blk = briBlk, can = briCan, isW = briIsW;
      for(let k = 0; k < 4; k++){ can[k][0] = false; can[k][1] = false; }       // per segment: [can be a link, can be a wall]
      let feasible = 0;
      const rec = (q, nb) => {
        if(q === ns){
          let walls = 0;
          for(let k = 0; k < 4; k++){
            const [i, j] = BRI_SEG[k];
            const wl = (V.tid[i] < 0 || V.tid[j] < 0) ? true : blk[i] !== blk[j];
            if(V.se[k]){
              const s = V.se[k].state;
              if(s === 1 && !wl) return;
              if(s === 2 && wl) return;
            }
            isW[k] = wl; if(wl) walls++;
          }
          if(briBad(walls)) return;
          feasible++;
          for(let k = 0; k < 4; k++) if(V.se[k]) can[k][isW[k] ? 1 : 0] = true;
          return;
        }
        const i = slots[q];
        for(let b = 0; b <= nb; b++){
          let ok = true;
          for(let p = 0; p < q && ok; p++){
            const j = slots[p];
            if(blk[j] === b){ if(reps[i] !== reps[j]){ const d = dmap.get(reps[i]); if(d && d.has(reps[j])) ok = false; } }
            else if(reps[i] === reps[j]) ok = false;
          }
          if(!ok) continue;
          blk[i] = b; rec(q + 1, b === nb ? nb + 1 : nb); blk[i] = -1;
        }
      };
      rec(0, 0);
      if(feasible === 0){ why = 'bri-vertex'; return null; }
      for(let k = 0; k < 4; k++){
        const e = V.se[k]; if(!e || e.state !== 0) continue;
        if(can[k][0] && !can[k][1]){
          e.state = 2; link.push(e);
          out.push({ e, value: 'same', rule: nw === 3 ? 'bri-three' : pinch ? 'bri-pinch' : 'bri-vertex' });
        } else if(can[k][1] && !can[k][0]){
          e.state = 1;
          out.push({ e, value: 'wall', rule: pinch ? 'bri-pinch' : 'bri-vertex' });
        }
      }
      if(out.length > 0) break;                           // let the new facts spread, then look again
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // --- 2. a complete piece P (marked in markBuf) must not leave 4 walls at any corner it touches ---
  // --- 3. palisade: the side patterns that give a tile both sides at a corner whose other two segments are certain walls are out ---
  // ============================================================================================================
  // v37: LOOPY. Before v37 the rule was only checked by the search (`vertexOk`: "not exactly 3 walls at a grid point").
  // Loopy = no grid point where EXACTLY THREE wall segments meet. Everything here holds in EVERY valid tiling (never a guess).
  //   A wall is a segment between two different pieces, or between a piece and an empty tile / the outside; two void tiles side by
  //   side have no wall between them. A grid point with 4 active tiles can not have exactly 1 wall either (the other three segments
  //   would link its two sides together), so in a valid tiling EVERY grid point has an EVEN number of walls: 0, 2 or 4.
  //   That is the same as: the pieces can be coloured with two colours, the outside being colour 0, so that a segment is a wall exactly
  //   when its two sides have different colours (walls always change colour, links keep it). The solver keeps this colouring as a
  //   union-find with a parity bit (outside / every group of tiles known to be one piece / every empty region = one node):
  //   loo-outline  a straight stretch of the outline: two void tiles side by side + two tiles of the board; the two tiles are
  //                walls to the void on both sides, so the segment between them is a LINK ("the outside must be linked")
  //                except at a poking-in corner (one void tile): there the two segments are both walls or both links.
  //   loo-three    three walls meet at a corner -> the fourth is a wall ("if 3 walls are at a corner there must be a 4th")
  //   loo-corner   any other corner whose last segment is forced by the evenness (2 walls + 1 link -> the last is a link, ...)
  //   loo-color    the same thing over a longer way: a chain of decided segments joins two tiles; every wall flips the colour, every
  //                link keeps it; two tiles of one colour are one piece (link), two of different colours a wall. An odd loop is
  //                impossible (three pieces that all touch each other, ...).
  //   Also used: placements (a complete piece leaving an odd number of certain walls at a corner is out) [looPlaceOk], a piece of
  //   one tile whose other two segments at a corner are one wall + one link [looSingleBad -> needs >= 2], palisade side patterns
  //   that make a corner odd [looPalMask].
  // ============================================================================================================
  const looOn = !!ctx.loopyRule;
  const looV = [], looAt = new Array((w + 1) * (h + 1)).fill(null);       // every grid point that touches a tile of the board
  // v113: the corners of each tile are in cnCorner (shared with Bricky)
  const looCornerUnused = null;               // per tile: its 4 corners NE SE SW NW as { V, a, b } (a, b = the 2 segments NOT touching the tile)
  const looBound = [];                                     // [tile id, void region] for every side of a tile that touches a void tile
  let looNVoid = 0;
  if(looOn){
    // void regions on the board padded by one ring (the ring is one region with the outside)
    const PW = w + 2, voidId = new Int32Array(PW * (h + 2)).fill(-1);
    const vAt = (c, r) => (r + 1) * PW + (c + 1);
    for(let r = -1; r <= h; r++) for(let c = -1; c <= w; c++){
      if(act(c, r) || voidId[vAt(c, r)] >= 0) continue;
      const stack = [[c, r]]; voidId[vAt(c, r)] = looNVoid;
      while(stack.length){
        const [x, y] = stack.pop();
        for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){
          const nx = x + dx, ny = y + dy;
          if(nx < -1 || ny < -1 || nx > w || ny > h || act(nx, ny) || voidId[vAt(nx, ny)] >= 0) continue;
          voidId[vAt(nx, ny)] = looNVoid; stack.push([nx, ny]);
        }
      }
      looNVoid++;
    }
    for(const id of activeIds){
      const c = id % w, r = (id - c) / w;
      for(const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) if(!act(c + dx, r + dy)) looBound.push([id, voidId[vAt(c + dx, r + dy)]]);
    }
    for(let vy = 0; vy <= h; vy++) for(let vx = 0; vx <= w; vx++){
      const tc = [[vx - 1, vy - 1], [vx, vy - 1], [vx - 1, vy], [vx, vy]];
      const tid = tc.map(([c, r]) => act(c, r) ? cid(c, r) : -1);
      if(tid.every(t => t < 0)) continue;
      const se = BRI_SEG.map(([i, j]) => (tid[i] >= 0 && tid[j] >= 0) ? edgeBetween(tc[i][0], tc[i][1], tc[j][0], tc[j][1]) : null);
      const V = { vx, vy, tid, se, hasVoid: tid.some(t => t < 0) };
      V.vn = tc.map(([c, r]) => act(c, r) ? -1 : N + voidId[vAt(c, r)]);            // v154: the empty region of each void tile (a node of the colouring)
      looV.push(V); looAt[vy * (w + 1) + vx] = V;
    }
  }
  // v113: one corner table for the corner rules (Bricky, Loopy): per tile its 4 corners NE SE SW NW as { V, a, b }
  // (V = the grid point: tid = its 4 tiles TL TR BL BR, -1 = void; se = its 4 segments N E S W; a, b = the 2 segments NOT touching the tile)
  const cnCorner = new Array(N).fill(null);
  if(briOn || looOn){
    const at = new Array((w + 1) * (h + 1)).fill(null);
    for(let vy = 0; vy <= h; vy++) for(let vx = 0; vx <= w; vx++){
      const tc = [[vx - 1, vy - 1], [vx, vy - 1], [vx - 1, vy], [vx, vy]];
      const tid = tc.map(([c, r]) => act(c, r) ? cid(c, r) : -1);
      if(tid.every(t => t < 0)) continue;
      at[vy * (w + 1) + vx] = { tid, se: BRI_SEG.map(([i, j]) => (tid[i] >= 0 && tid[j] >= 0) ? edgeBetween(tc[i][0], tc[i][1], tc[j][0], tc[j][1]) : null) };
    }
    for(const id of activeIds){
      const c = id % w, r = (id - c) / w, cs = [];
      for(const [vx, vy, slot] of [[c + 1, r, 2], [c + 1, r + 1, 0], [c, r + 1, 1], [c, r, 3]]){
        const oth = [0, 1, 2, 3].filter(k => BRI_SEG[k][0] !== slot && BRI_SEG[k][1] !== slot);
        cs.push({ V: at[vy * (w + 1) + vx], a: oth[0], b: oth[1] });
      }
      cnCorner[id] = cs;
    }
  }
  const BRI_BAD = nw => nw === 4, LOO_BAD = nw => (nw & 1) === 1;      // the forbidden numbers of walls at a grid point
  // a segment: 1 = certainly a wall, 0 = certainly a link (also two void tiles side by side), 2 = not known
  function cnSeg(V, k){
    const [i, j] = BRI_SEG[k], a = V.tid[i], b = V.tid[j];
    if(a < 0 && b < 0) return 0;
    if(a < 0 || b < 0) return 1;
    const s = V.se[k].state;
    return s === 1 ? 1 : s === 2 ? 0 : 2;
  }
  // every way to fill `unk` unknown segments next to `walls` certain walls gives a forbidden corner
  const cnAllBad = (bad, walls, unk) => { for(let j = 0; j <= unk; j++) if(!bad(walls + j)) return false; return true; };
  // a piece of one tile has its 2 sides at each of its corners as walls
  function cornerSingleBad(id, bad){
    const cs = cnCorner[id]; if(!cs) return false;
    for(const q of cs){
      const sa = cnSeg(q.V, q.a), sb = cnSeg(q.V, q.b);
      if(cnAllBad(bad, 2 + (sa === 1) + (sb === 1), (sa === 2) + (sb === 2))) return true;
    }
    return false;
  }
  // a complete piece P (marked in markBuf): no corner it touches may be left forbidden
  function cornerPlaceOk(P, bad){
    for(const id of P){
      const cs = cnCorner[id]; if(!cs) continue;
      for(const q of cs){
        const V = q.V; let walls = 0, unk = 0;
        for(let k = 0; k < 4; k++){
          const [i, j] = BRI_SEG[k], a = V.tid[i], b = V.tid[j];
          if(a < 0 && b < 0) continue;
          if(a < 0 || b < 0){ walls++; continue; }
          const ia = markBuf[a] === markGen, ib = markBuf[b] === markGen;
          if(ia && ib) continue;
          if(ia || ib){ walls++; continue; }
          const s = V.se[k].state; if(s === 1) walls++; else if(s === 0) unk++;
        }
        if(cnAllBad(bad, walls, unk)) return false;
      }
    }
    return true;
  }
  // a palisade side pattern m (bit i = side N E S W is a wall): corner i lies between side i and side i + 1
  function cornerPalOk(t, m, bad){
    const cs = cnCorner[t.id]; if(!cs) return true;
    for(let i = 0; i < 4; i++){
      const q = cs[i], sa = cnSeg(q.V, q.a), sb = cnSeg(q.V, q.b);
      if(cnAllBad(bad, ((m >> i) & 1) + ((m >> ((i + 1) & 3)) & 1) + (sa === 1) + (sb === 1), (sa === 2) + (sb === 2))) return false;
    }
    return true;
  }
  // state of a segment: 1 = certainly a wall, 0 = certainly a link, 2 = not known
  function looSeg(V, k){
    const [i, j] = BRI_SEG[k], a = V.tid[i], b = V.tid[j];
    if(a < 0 && b < 0) return 0;                          // two void tiles side by side: no wall
    if(a < 0 || b < 0) return 1;                          // a tile of the board next to a void tile
    const s = V.se[k].state;
    return s === 1 ? 1 : s === 2 ? 0 : 2;
  }
  // a piece of one tile has its 2 sides at every corner as walls: bad when the other two segments there are one wall + one link
  // a complete piece P (marked in markBuf): no grid point it touches may be left with an odd number of walls once all its segments are known
  // palisade: a side pattern m (bit i = side N E S W is a wall) that leaves a corner odd for sure is out
  // which of the rules above names the edge e (the local ones when the other three segments of one of its two corners are decided)
  function looTag(e){
    const horiz = e.r1 === e.r2;
    const pts = horiz ? [[Math.max(e.c1, e.c2), e.r1], [Math.max(e.c1, e.c2), e.r1 + 1]] : [[e.c1, Math.max(e.r1, e.r2)], [e.c1 + 1, Math.max(e.r1, e.r2)]];
    for(const [vx, vy] of pts){
      const V = looAt[vy * (w + 1) + vx]; if(!V) continue;
      let nw = 0, nu = 0;
      for(let k = 0; k < 4; k++){ if(V.se[k] === e) continue; const s = looSeg(V, k); if(s === 1) nw++; else if(s === 2) nu++; }
      if(nu > 0) continue;
      return nw === 3 ? 'loo-three' : V.hasVoid ? 'loo-outline' : 'loo-corner';
    }
    return 'loo-color';
  }
  // --- the two-colouring: union-find with a parity bit over [group roots 0..N-1] + [void regions N..N+looNVoid-1] ---
  let looPar = null, looPx = null, looLp = 0;
  function looFind(x){
    let r = x, p = 0;
    while(looPar[r] !== r){ p ^= looPx[r]; r = looPar[r]; }
    let y = x, py = p;
    while(y !== r){ const nx = looPar[y], opx = looPx[y]; looPar[y] = r; looPx[y] = py; py ^= opx; y = nx; }
    looLp = p; return r;
  }
  function looRelate(a, b, d){         // colour(a) xor colour(b) = d; false when that contradicts what is known
    const ra = looFind(a), pa = looLp, rb = looFind(b), pb = looLp;
    if(ra === rb) return ((pa ^ pb) === d);
    looPar[ra] = rb; looPx[ra] = pa ^ pb ^ d; return true;
  }
  const looPalOn = opts.loopyPalisades !== false && palList.some(t => !t.wally);   // v142
  // ---- v154: Loopy and Bricky together (see build/patch_core154.py): the four colours around a corner never alternate ----
  const looBriOn = looOn && !!ctx.brickyRule && opts.loopyBricky !== false;
  const LB_CYC = [0, 1, 3, 2], lbR = new Int32Array(4), lbP = new Uint8Array(4), lbU = new Int32Array(4), lbOk = new Uint8Array(8);
  function looBriClose(){                       // false = a corner can only have four walls (why is set)
    let changed = true;
    while(changed){
      changed = false;
      for(const V of looV){
        let m = 0;
        for(let k = 0; k < 4; k++){
          const i = LB_CYC[k], t = V.tid[i];
          lbR[k] = looFind(t >= 0 ? find(t) : V.vn[i]); lbP[k] = looLp;
          let j = 0; while(j < m && lbU[j] !== lbR[k]) j++;
          if(j === m) lbU[m++] = lbR[k];
        }
        if(m === 1) continue;
        const nc = 1 << (m - 1); let any = 0;
        for(let a = 0; a < nc; a++){                   // the first class has colour 0 (the colours can all be swapped)
          const col = k => { let j = 0; while(lbU[j] !== lbR[k]) j++; return ((j === 0 ? 0 : (a >> (j - 1)) & 1) ^ lbP[k]); };
          const c0 = col(0), c1 = col(1), c2 = col(2), c3 = col(3);
          lbOk[a] = (c0 !== c1 && c1 !== c2 && c2 !== c3 && c3 !== c0) ? 0 : 1;
          any |= lbOk[a];
        }
        if(!any){ why = 'bri-vertex'; markAt(why, V.tid.filter(t => t >= 0)); return false; }
        for(let x = 0; x < m; x++) for(let y = x + 1; y < m; y++){
          let seen = -1, same = true;
          for(let a = 0; a < nc && same; a++){
            if(!lbOk[a]) continue;
            const bx = x === 0 ? 0 : (a >> (x - 1)) & 1, by = (a >> (y - 1)) & 1, d = bx ^ by;
            if(seen < 0) seen = d; else if(seen !== d) same = false;
          }
          if(same && seen >= 0){ looRelate(lbU[x], lbU[y], seen); changed = true; }
        }
        if(changed) break;
      }
    }
    return true;
  }
  function loopyStep(dmap){
    const T = N + looNVoid;
    if(!looPar || looPar.length !== T){ looPar = new Int32Array(T); looPx = new Uint8Array(T); }
    for(let i = 0; i < T; i++){ looPar[i] = i; looPx[i] = 0; }
    for(const [id, vr] of looBound) if(!looRelate(find(id), N + vr, 1)){ why = 'loo-parity'; return null; }
    for(const e of edges) if(e.state === 1 && !looRelate(find(e.a), find(e.b), 1)){ why = 'loo-parity'; return null; }
    const out = [], link = [];
    for(const e of edges){
      if(e.state !== 0) continue;
      const ra = find(e.a), rb = find(e.b);
      if(ra === rb) continue;                              // the core knows this one
      const x = looFind(ra), px = looLp, y = looFind(rb), py = looLp;
      if(x !== y) continue;
      const wall = (px ^ py) === 1;
      if(!wall){ const d = dmap.get(ra); if(d && d.has(rb)){ why = 'loo-parity'; return null; } }
      out.push({ e, value: wall ? 'wall' : 'same', rule: looTag(e) });          // tag from the state at the start of this pass (not from what this pass decided first)
    }
    if(looPalOn){                                              // v142: the palisades' side relations, then what only they settle (loo-pal)
      for(const t of palList){
        if(t.wally) continue;
        const ms = palMasksNow(t); if(ms.length === 0) continue;
        for(let i = 0; i < 4; i++) for(let j = i + 1; j < 4; j++){
          const a = t.sd[i], b = t.sd[j]; if(!a || !b) continue;
          const x = ((ms[0] >> i) ^ (ms[0] >> j)) & 1;
          let same = true; for(const m of ms) if((((m >> i) ^ (m >> j)) & 1) !== x){ same = false; break; }
          if(same && !looRelate(find(a.o), find(b.o), x)){ why = 'loo-parity'; markAt(why, [t.id]); return null; }
        }
      }
      const got = new Set(out.map(o => o.e));
      for(const e of edges){
        if(e.state !== 0 || got.has(e)) continue;
        const ra = find(e.a), rb = find(e.b);
        if(ra === rb) continue;
        const x = looFind(ra), px = looLp, y = looFind(rb), py = looLp;
        if(x !== y) continue;
        const wall = (px ^ py) === 1;
        if(!wall){ const d = dmap.get(ra); if(d && d.has(rb)){ why = 'loo-parity'; return null; } }
        out.push({ e, value: wall ? 'wall' : 'same', rule: 'loo-pal' });
      }
    }
    if(looBriOn){                                              // v154: then what only "no corner with four walls" settles (loo-bri)
      if(!looBriClose()) return null;
      const got = new Set(out.map(o => o.e));
      for(const e of edges){
        if(e.state !== 0 || got.has(e)) continue;
        const ra = find(e.a), rb = find(e.b);
        if(ra === rb) continue;
        const x = looFind(ra), px = looLp, y = looFind(rb), py = looLp;
        if(x !== y) continue;
        const wall = (px ^ py) === 1;
        if(!wall){ const d = dmap.get(ra); if(d && d.has(rb)){ why = 'loo-parity'; return null; } }
        out.push({ e, value: wall ? 'wall' : 'same', rule: 'loo-bri' });
      }
    }
    for(const o of out){ o.e.state = o.value === 'wall' ? 1 : 2; if(o.value === 'same') link.push(o.e); }
    for(const e of link) union(e.a, e.b);
    return out;
  }


  const areaAt = new Int16Array(N);
  for(const id of activeIds){ const x = id % w, a = ctx.requiredAreaAt(x, (id - x) / w); if(a != null) areaAt[id] = a; }

  // ---- roses ----
  const roseTypeList = [...ctx.activeRoseTypes].sort((a, b) => a - b);
  // v31: Solitude = one more rose type (bit solBit) carried by every tile with a symbol; a tile with two symbols can never be in any piece
  const solBit = ctx.solitudeRule ? roseTypeList.length : -1;
  const K = roseTypeList.length + (ctx.solitudeRule ? 1 : 0), FULL = (1 << K) - 1;
  const roseMask = new Int32Array(N), roseCount = new Array(K).fill(0);
  let solDouble = false;
  const roseTag = suffix => (ctx.activeRoseTypes.size > 0 ? 'rose-' : 'solitude-') + suffix;      // the tag names the rule the user sees
  for(const id of activeIds){
    const x = id % w, y = (id - x) / w, t = ctx.roseTypeAt(x, y);
    if(t != null){
      const i = roseTypeList.indexOf(t);
      if(i >= 0){ roseMask[id] = 1 << i; roseCount[i]++; }
    }
    if(solBit >= 0){
      const sc = symbolCountAt(x, y, ctx);
      if(sc > 0){ roseMask[id] |= 1 << solBit; roseCount[solBit]++; if(sc > 1) solDouble = true; }
    }
  }
  const roseUnbalanced = K > 0 && (roseCount[0] === 0 || roseCount.some(c => c !== roseCount[0]));

  // ---- v53: rose-cut. N tiles that cut off a part P whose roses need N different pieces to leave P (see build/patch_core53.py) ----
  const roseCuts = [];                          // { C: [ids], into: [[edges from C[i] into P]] }   (static: empty board + fixed walls)
  let roseCutWhy = '';
  const rcOn = K > 0 && !roseUnbalanced && opts.roseCut !== false && activeIds.length > 1;
  const rcDyn = rcOn && opts.roseCutDyn !== false && K >= 2;      // also again with the walls decided so far (one rose type: only the size bound, not worth it)
  let RC_NMAX = opts.roseCutMax != null ? +opts.roseCutMax : 4;
  const RC_DYN_NMAX = opts.roseCutDynMax != null ? +opts.roseCutDynMax : 3, RC_DYN_CAP = opts.roseCutDynCap != null ? +opts.roseCutDynCap : 24;
  const rcW1 = w + 1, rcBar = new Uint8Array(rcW1 * (h + 1)), rcBar0 = new Uint8Array(rcW1 * (h + 1)), rcOnBar = new Uint8Array(N);
  const rcKing = new Array(N), rcInC = new Int32Array(N), rcComp = new Float64Array(N), rcQ2 = new Int32Array(N), rcInChain = new Uint8Array(N);
  const rcMinSz = Math.max(1, ctx.sizeLo || 1, roseTypeList.length);
  let RC_CAP = opts.roseCutCap != null ? +opts.roseCutCap : 48;      // a part next to a cut bigger than this is counted as "the rest"
  const rcSeenG = new Int32Array(N), rcTotal = roseCount.slice();
  let rcGen = 0, rcBfs = 0, rcInPart = null;
  if(rcOn){
    const act = (x, y) => x >= 0 && y >= 0 && x < w && y < h && ctx.isActive(x, y);
    for(let Y = 0; Y <= h; Y++) for(let X = 0; X <= w; X++){          // corners on the outline of the board / a hole
      const a = act(X - 1, Y - 1), b = act(X, Y - 1), c = act(X - 1, Y), d = act(X, Y);
      if(!(a && b && c && d) && (a || b || c || d)) rcBar0[Y * rcW1 + X] = 1;
    }
    for(const id of activeIds){
      const x = id % w, y = (id - x) / w, k = [];
      for(let dy = -1; dy <= 1; dy++) for(let dx = -1; dx <= 1; dx++) if((dx || dy) && act(x + dx, y + dy)) k.push(id + dy * w + dx);
      rcKing[id] = k;
    }
  }
  // isWall(e): the edges that count as walls. visit(C, comp, p, cnt, size, need) is called for every part p of the board without C with need >= |C|
  // (need > |C| = impossible). Chains of up to RC_NMAX tiles, king-step by king-step, from a tile on the outline / a wall to another one.
  // newOnly: chains must start on a tile touching a wall that is not a fixed one (the chains between outline / fixed walls are the static facts)
  function rcSearch(isWall, visit, newOnly){
    rcBar.set(rcBar0);
    for(const e of edges){
      if(!isWall(e)) continue;
      const v = (newOnly && !e.fixed) ? 2 : 1;
      if(e.r1 === e.r2){ const c = Math.min(e.c1, e.c2); rcBar[e.r1 * rcW1 + c + 1] |= v; rcBar[(e.r1 + 1) * rcW1 + c + 1] |= v; }
      else { const r = Math.min(e.r1, e.r2); rcBar[(r + 1) * rcW1 + e.c1] |= v; rcBar[(r + 1) * rcW1 + e.c1 + 1] |= v; }
    }
    for(const id of activeIds){ const x = id % w, y = (id - x) / w; rcOnBar[id] = rcBar[y * rcW1 + x] | rcBar[y * rcW1 + x + 1] | rcBar[(y + 1) * rcW1 + x] | rcBar[(y + 1) * rcW1 + x + 1]; }
    const startMask = newOnly ? 2 : 3;
    const tried = new Set(), chain = [];
    let stop = false;
    rcInPart = (o, p) => rcInC[o] !== rcGen && (p < 0 ? rcComp[o] < rcGen * 64 : rcComp[o] === p);
    // the parts next to the chain, each searched only up to RC_CAP tiles; the parts that are bigger (or not next to the chain) form ONE
    // part "the rest" (the counts hold for any union of parts: a piece that leaves it still has to cross C)
    const evalCut = () => {
      const C = chain;
      const ck = C.slice().sort((a, b) => a - b).join(',');
      if(tried.has(ck)) return;
      tried.add(ck);
      rcGen++;
      for(const c of C) rcInC[c] = rcGen;
      const parts = [], restCnt = rcTotal.slice();
      let restSize = activeIds.length - C.length, nSmall = 0;
      for(const c of C){ const m = roseMask[c]; if(m) for(let b = 0; b < K; b++) if(m & (1 << b)) restCnt[b]--; }
      const bfs0 = rcBfs + 1;                    // searches of this cut get ids >= bfs0; a tile met from an earlier one of them is in a big part
      for(const c of C) for(const { e: e0, o: s } of adjE[c]){
        if(isWall(e0) || rcInC[s] === rcGen || rcSeenG[s] >= bfs0) continue;
        const me = ++rcBfs;
        let qn = 0, big = false; rcQ2[qn++] = s; rcSeenG[s] = me;
        const cnt = new Array(K).fill(0);
        for(let qi = 0; qi < qn && !big; qi++){
          const id = rcQ2[qi], m = roseMask[id];
          if(m) for(let b = 0; b < K; b++) if(m & (1 << b)) cnt[b]++;
          for(const { e, o } of adjE[id]){
            if(isWall(e) || rcInC[o] === rcGen || rcSeenG[o] === me) continue;
            if(rcSeenG[o] >= bfs0){ big = true; break; }          // reached a part already found too big
            rcSeenG[o] = me; rcQ2[qn++] = o;
          }
          if(qn > RC_CAP) big = true;
        }
        if(big){ for(let qi = 0; qi < qn; qi++) rcComp[rcQ2[qi]] = -1; continue; }     // part of the rest (its tiles stay marked: not searched again)
        for(let qi = 0; qi < qn; qi++) rcComp[rcQ2[qi]] = rcGen * 64 + parts.length;
        for(let b = 0; b < K; b++) restCnt[b] -= cnt[b];
        restSize -= qn; nSmall++;
        parts.push({ size: qn, cnt });
      }
      if(restSize > 0) parts.push({ size: restSize, cnt: restCnt, rest: true });
      if(parts.length > 1) for(let p = 0; p < parts.length && !stop; p++){
        const { size, cnt } = parts[p];
        let mx = 0, mn = Infinity;
        for(let b = 0; b < K; b++){ if(cnt[b] > mx) mx = cnt[b]; if(cnt[b] < mn) mn = cnt[b]; }
        if(mx === 0) continue;
        const need = mx - Math.min(mn, Math.floor(size / rcMinSz));
        if(need >= C.length && visit(C, parts[p].rest ? -1 : rcGen * 64 + p, need) === false) stop = true;
      }
    };
    // is tile o (not in C) in part p of the last evalCut? (p = -1: the rest)
    const dfs = () => {
      const last = chain[chain.length - 1];
      if(rcOnBar[last]){ evalCut(); if(chain.length > 1) return; }    // a chain through the outline = two shorter cuts (never a stronger fact)
      if(stop || chain.length >= RC_NMAX) return;
      for(const nb of rcKing[last]){
        if(rcInChain[nb]) continue;
        chain.push(nb); rcInChain[nb] = 1;
        dfs();
        chain.pop(); rcInChain[nb] = 0;
        if(stop) return;
      }
    };
    for(const s of activeIds){
      if(!(rcOnBar[s] & startMask) || stop) continue;
      chain.push(s); rcInChain[s] = 1;
      dfs();
      chain.pop(); rcInChain[s] = 0;
    }
  }
  if(rcOn){
    const factKeys = new Set(), pairKeys = new Set();
    rcSearch(e => e.fixed, (C, p, need) => {
      if(need > C.length){ roseCutWhy = 'rose-cut'; return false; }
      const fk = C.slice().sort((a, b) => a - b).join(',') + '|' + p;
      if(factKeys.has(fk)) return;
      factKeys.add(fk);
      const fact = { C: C.slice(), into: C.map(c => adjE[c].filter(({ e, o }) => !e.fixed && rcInPart(o, p)).map(({ e }) => e)), inP: null, full: 0 };
      if(p >= 0 && opts.roseCutReach !== false){         // a small part: the types it holds as often as possible must be reached inside it
        const cnt = new Array(K).fill(0), inP = new Uint8Array(N);
        for(const id of activeIds) if(rcInPart(id, p)){ inP[id] = 1; const m = roseMask[id]; if(m) for(let b = 0; b < K; b++) if(m & (1 << b)) cnt[b]++; }
        const mx = Math.max(...cnt);
        for(let b = 0; b < K; b++) if(cnt[b] === mx) fact.full |= 1 << b;
        fact.inP = inP;
      }
      roseCuts.push(fact);
      for(let i = 0; i < C.length; i++) for(let j = i + 1; j < C.length; j++){
        const pk = Math.min(C[i], C[j]) * N + Math.max(C[i], C[j]);
        if(!pairKeys.has(pk)){ pairKeys.add(pk); forbidden.push([C[i], C[j], 'rose-cut']); }
      }
    });
  }
  // dynamic part: the piece of each cut tile reaches P straight from that tile
  function rcIntoStep(C, into, out){                     // false = impossible
    for(let i = 0; i < C.length; i++){
      let open = null, nOpen = 0, done = false;
      for(const e of into[i]){
        if(e.state === 2 || find(e.a) === find(e.b)){ done = true; break; }
        if(e.state === 0){ open = e; nOpen++; }
      }
      if(done) continue;
      if(nOpen === 0) return false;
      if(nOpen === 1){ open.state = 2; union(open.a, open.b); out.push({ e: open, value: 'same', rule: 'rose-cut' }); }
    }
    return true;
  }
  // the piece of c reaches a rose of every FULL type of P (one P holds as often as it can) inside P: from the group of c, through tiles of P only,
  // not through a group known to be another piece or a rose of a type the group already has. `closed`: an open edge treated as a wall.
  const rcuSeen = new Int32Array(N), rcQ3 = new Int32Array(N); let rcuTick = 0;
  function rcReach(f, rep, mem, mask, lack, blocked, closed){
    const tick = ++rcuTick; let qn = 0, found = 0;
    for(const id of mem){ rcuSeen[id] = tick; rcQ3[qn++] = id; }
    for(let qi = 0; qi < qn && found !== lack; qi++){
      const id = rcQ3[qi];
      for(const { e, o } of adjE[id]){
        if(rcuSeen[o] === tick || e.state === 1 || e === closed || !f.inP[o]) continue;
        const ro = find(o);
        if(ro !== rep && blocked && blocked.has(ro)) continue;
        if(roseMask[o] & mask) continue;
        rcuSeen[o] = tick; rcQ3[qn++] = o;
        found |= roseMask[o] & lack;
      }
    }
    return found === lack;
  }
  // ---- v57: rose-cover (see build/patch_core57.py) ----
  const rcvOn = opts.roseCover !== false && K >= 2 && !ctx.solitudeRule && !roseUnbalanced;
  // ---- v58: region labels (see build/patch_core58.py) ----
  const lbAnchors = [], lbSize = [];
  let lbAllMin = 0, lbAllMax = 0;                        // v65c
  (function(){
    if(opts.label === false) return;
    if(ctx.solitudeRule){
      if(solDouble) return;
      for(const id of activeIds) if(roseMask[id] & (1 << solBit)) lbAnchors.push(id);
    } else if(K > 0 && !roseUnbalanced){
      for(const id of activeIds) if(roseMask[id] & 1) lbAnchors.push(id);
    } else {
      const as = activeIds.filter(id => areaAt[id] > 0), vals = as.map(id => areaAt[id]);
      if(as.length >= 2 && new Set(vals).size === vals.length && vals.reduce((s, v) => s + v, 0) === activeIds.length) for(const id of as) lbAnchors.push(id);
    }
    if(lbAnchors.length < 2 || lbAnchors.length > (opts.labelMax || 64)){ lbAnchors.length = 0; return; }
    for(const id of lbAnchors) lbSize.push(areaAt[id] > 0 ? areaAt[id] : (ctx.sizeLo === ctx.sizeHi ? ctx.sizeHi : 0));
    // v65b: the minimums fill the board -> every piece is exactly its minimum
    if(opts.labelMinSum !== false){
      const mins = lbAnchors.map((id, l) => {
        if(lbSize[l]) return lbSize[l];
        let m = Math.max(1, ctx.sizeLo);
        if(hasCompass){ const x = id % w, cp = ctx.compasses.get(`${x},${(id - x) / w}`); if(cp) m = Math.max(m, compassMinSize(cp)); }
        return m;
      });
      if(mins.reduce((a, b) => a + b, 0) === activeIds.length) for(let l = 0; l < lbAnchors.length; l++) lbSize[l] = mins[l];
    }
    if(opts.labelSizeAll !== false && lbSize.length && lbSize.every(z => z > 0)){ lbAllMin = Math.min(...lbSize); lbAllMax = Math.max(...lbSize); }   // v65c
  })();
  const lbOn = lbAnchors.length > 0;
  const lbSized = lbSize.some(z => z > 0);           // labels with a known size: only then worth running in probes / the final search
  const LB = lbAnchors.length;
  // walls drawn on the board that are not open edges (every kind separates two pieces), and the size-comparing ones
  const lbFixed = [];
  if(lbOn) for(const se of (specialEdges || [])){
    if(!ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    const kind = se.kind === 'gemini' ? 'diff' : se.kind;
    lbFixed.push({ a: cid(se.c1, se.r1), b: cid(se.c2, se.r2), kind, value: se.kind === 'gemini' ? 0 : (se.value || 0) });
  }
  const lbFits = (sa, sb, kind, value) => {                          // can a piece of sa tiles sit on side a, sb on side b?
    if(!sa || !sb) return true;
    if(kind === 'lt') return sa < sb;
    if(kind === 'gt') return sa > sb;
    if(kind === 'diff') return Math.abs(sa - sb) === value;
    return true;
  };
  function labelStep(dmap){
    const D = new Uint8Array(N * LB);                                // D[t * LB + l] = 1: tile t can still have label l
    for(const id of activeIds) D.fill(1, id * LB, id * LB + LB);
    const has = (t, l) => D[t * LB + l] === 1;
    const count = t => { let c = 0; for(let l = 0; l < LB; l++) c += D[t * LB + l]; return c; };
    const only = t => { let o = -1; for(let l = 0; l < LB; l++) if(D[t * LB + l]){ if(o >= 0) return -1; o = l; } return o; };
    let changed = true;
    const drop = (t, l) => { if(D[t * LB + l]){ D[t * LB + l] = 0; changed = true; } };
    lbAnchors.forEach((a, l) => { for(let k = 0; k < LB; k++) if(k !== l) drop(a, k); });
    // two anchors in one group = impossible (they are different pieces)
    { const seen = new Map(); for(let l = 0; l < LB; l++){ const r = find(lbAnchors[l]); if(seen.has(r)){ why = 'label'; return null; } seen.set(r, l); } }
    const reps = [...members.keys()];
    for(let round = 0; round < 40 && changed; round++){
      changed = false;
      // one set per group
      for(const r of reps){
        const mem = members.get(r); if(mem.length < 2) continue;
        for(let l = 0; l < LB; l++){ let all = true; for(const t of mem) if(!has(t, l)){ all = false; break; } if(!all) for(const t of mem) drop(t, l); }
      }
      // walls: decided ones (state 1) and the drawn ones (with their size relation)
      const pairRule = (a, b, kind, value) => {
        for(let la = 0; la < LB; la++){
          if(!has(a, la)) continue;
          let ok = false;
          for(let lb = 0; lb < LB && !ok; lb++) if(lb !== la && has(b, lb) && lbFits(lbSize[la], lbSize[lb], kind, value)) ok = true;
          if(!ok) drop(a, la);
        }
      };
      for(const e of edges) if(e.state === 1){ pairRule(e.a, e.b, 'wall', 0); pairRule(e.b, e.a, 'wall', 0); }
      for(const f of lbFixed){ pairRule(f.a, f.b, f.kind, f.value); pairRule(f.b, f.a, f.kind === 'lt' ? 'gt' : f.kind === 'gt' ? 'lt' : f.kind, f.value); }
      // groups known to be different pieces
      for(const [ra, set] of dmap){
        const ta = members.get(ra); if(!ta) continue; const la = only(ta[0]); if(la < 0) continue;
        for(const rb of set){ const tb = members.get(rb); if(tb) for(const t of tb) drop(t, la); }
      }
      // reach from the anchor through tiles that can have the label, within its size; and the size counts
      for(let l = 0; l < LB; l++){
        const a = lbAnchors[l], cap = lbSize[l] || N, dist = new Int32Array(N).fill(-1), q = [a]; dist[a] = 1;
        for(let i = 0; i < q.length; i++){
          const t = q[i]; if(dist[t] >= cap) continue;
          for(const { e, o } of adjE[t]) if(e.state !== 1 && dist[o] < 0 && has(o, l)){ dist[o] = dist[t] + 1; q.push(o); }
        }
        for(const id of activeIds) if(has(id, l) && dist[id] < 0) drop(id, l);
        // tiles that must be l: a piece holding t and two of them r1, r2 has at least (d(t,r1) + d(t,r2) + d(r1,r2)) / 2 + 1 tiles
        if(lbSize[l]){
          const R = []; for(const id of activeIds) if(has(id, l) && count(id) === 1) R.push(id);
          if(R.length >= 1 && R.length <= 16){
            const dR = R.map(r => { const d = new Int32Array(N).fill(-1), qq = [r]; d[r] = 0;
              for(let i = 0; i < qq.length; i++){ const t = qq[i]; for(const { e, o } of adjE[t]) if(e.state !== 1 && d[o] < 0 && has(o, l)){ d[o] = d[t] + 1; qq.push(o); } }
              return d; });
            for(let i = 0; i < R.length; i++) for(let j = i + 1; j < R.length; j++) if(dR[i][R[j]] < 0){ why = 'label'; return null; }     // two must-l tiles cut apart
            for(const id of activeIds){
              if(!has(id, l) || count(id) === 1) continue;
              let lbnd = 0;
              for(let i = 0; i < R.length && lbnd <= lbSize[l]; i++){
                const di = dR[i][id]; if(di < 0){ lbnd = Infinity; break; }
                for(let j = i; j < R.length; j++){ const dj = dR[j][id]; if(dj < 0){ lbnd = Infinity; break; } const b = Math.ceil((di + dj + dR[i][R[j]]) / 2) + 1; if(b > lbnd) lbnd = b; }
              }
              if(lbnd > lbSize[l]) drop(id, l);
            }
          }
        }
        let can = 0, must = 0;
        for(const id of activeIds){ if(!has(id, l)) continue; can++; if(count(id) === 1) must++; }
        if(lbSize[l]){
          if(can < lbSize[l] || must > lbSize[l]){ why = 'label'; return null; }
          if(can === lbSize[l]) for(const id of activeIds) if(has(id, l)) for(let k = 0; k < LB; k++) if(k !== l) drop(id, k);
        }
      }
      for(const id of activeIds) if(count(id) === 0){ why = 'label'; return null; }
    }
    const out = [];
    for(const e of spots){
      if(e.state !== 0) continue;
      let common = false; for(let l = 0; l < LB; l++) if(has(e.a, l) && has(e.b, l)){ common = true; break; }
      if(!common){ e.state = 1; out.push({ e, value: 'wall', rule: 'label' }); continue; }
      const la = only(e.a); if(la >= 0 && la === only(e.b)){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'label' }); }
    }
    // v98: a tile whose only possible anchor is l is in the piece of anchor l, touching or not
    if(opts.labelJoin !== false && (!searchLite || opts.labelJoinSearch === true)){      // v126: not in the final search
      factTag = 'label-join';
      try {
        for(let l = 0; l < LB; l++){
          const a = lbAnchors[l];
          for(const id of activeIds) if(only(id) === l && find(id) !== find(a)){ union(a, id); out.again = true; }
        }
      } finally { factTag = ''; }
    }
    return out;
  }
  let rcvLast = '', rcvOverG = Infinity;
  function roseCoverStep(dmap){
    // the groups holding roses
    const gs = [], gIdx = new Map();
    for(const id of activeIds){ if(!roseMask[id]) continue; const r = find(id); if(gIdx.has(r)) continue; gIdx.set(r, gs.length); gs.push({ rep: r, mask: 0, tile: id }); }
    for(const id of activeIds) if(roseMask[id]){ const g = gs[gIdx.get(find(id))]; if(g.mask & roseMask[id]){ why = 'rose-cover'; return null; } g.mask |= roseMask[id]; }
    const G = gs.length; if(G < 2 || G > 60) return [];
    // same rose groups, same walls and same known pairs as last time: nothing new to learn
    const sig = gs.map(g => g.rep + ':' + g.mask).join(',') + '|' + forbidden.length + '|' + spots.reduce((n, e) => n + (e.state === 1 ? 1 : 0), 0);
    if(sig === rcvLast) return [];
    rcvLast = sig;
    if(G >= rcvOverG) return [];                         // the listing went over budget with this many groups: wait until groups merge
    // open regions (decided walls cut them)
    const reg = new Int32Array(N).fill(-1); let nr = 0;
    for(const s of activeIds){ if(reg[s] >= 0) continue; const q = [s]; reg[s] = nr; for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]) if(e.state !== 1 && reg[o] < 0){ reg[o] = nr; q.push(o); } nr++; }
    const can = Array.from({ length: G }, () => new Uint8Array(G));
    for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++){
      const a = gs[i], b = gs[j];
      if(a.mask & b.mask) continue;
      if(reg[a.tile] !== reg[b.tile]) continue;
      const dm = dmap.get(a.rep); if(dm && dm.has(b.rep)) continue;
      can[i][j] = can[j][i] = 1;
    }
    const together = Array.from({ length: G }, () => new Uint8Array(G));
    const always = Array.from({ length: G }, () => new Int32Array(G)), done = [];     // v156: how many ways put i and j together; the sets of the way being built
    const used = new Uint8Array(G), set = []; let ways = 0, nodes = 0, over = false;
    const budget = opts.roseCoverNodes || 30000;
    // fill the set of the first unused group until it holds every type, then start the next set
    const rec = () => {
      if(over) return; if(++nodes > budget){ over = true; return; }
      let first = -1; for(let i = 0; i < G; i++) if(!used[i]){ first = i; break; }
      if(first < 0){ ways++; for(const S of done) for(const x of S) for(const y of S) if(x < y) always[x][y]++; return; }
      used[first] = 1; set.length = 0; set.push(first);
      grow(gs[first].mask, first);
      used[first] = 0;
    };
    const grow = (mask, last) => {
      if(over) return;
      if(mask === FULL){
        const mine = set.slice();
        const before = ways; done.push(mine); rec(); done.pop(); set.length = 0; for(const x of mine) set.push(x);
        if(ways > before) for(const x of mine) for(const y of mine) together[x][y] = 1;
        return;
      }
      if(++nodes > budget){ over = true; return; }
      // the lowest type still missing must come from the next group: no duplicate sets
      const need = FULL & ~mask, bit = need & -need;
      for(let j = 0; j < G; j++){
        if(used[j] || !(gs[j].mask & bit) || (gs[j].mask & mask)) continue;
        let ok = true; for(const x of set) if(!can[x][j]){ ok = false; break; }
        if(!ok) continue;
        used[j] = 1; set.push(j);
        grow(mask | gs[j].mask, j);
        set.pop(); used[j] = 0;
        if(over) return;
      }
    };
    rec();
    if(over){ rcvOverG = G; return []; }
    if(ways === 0){ why = 'rose-cover'; return null; }
    let added = false;
    for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++){
      if(together[i][j]) continue;
      const a = gs[i], b = gs[j];
      if(a.mask & b.mask) continue;                     // already never together (same type twice)
      const dm = dmap.get(a.rep); if(dm && dm.has(b.rep)) continue;
      forbidden.push([a.tile, b.tile, 'rose-cover']); added = true;
    }
    const out = []; if(added) out.again = true;
    if(opts.roseCoverJoin !== false){                   // v156: together in every way = one piece
      factTag = 'rose-join';
      try { for(let i = 0; i < G; i++) for(let j = i + 1; j < G; j++) if(always[i][j] === ways && find(gs[i].rep) !== find(gs[j].rep)){ union(gs[i].rep, gs[j].rep); out.again = true; } }
      finally { factTag = ''; }
      if(out.again) for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'rose-join' }); }
    }
    return out;
  }
  function roseCutStep(dmap){
    const out = [];
    for(const f of roseCuts) if(!rcIntoStep(f.C, f.into, out)){ why = 'rose-cut'; return null; }
    if(out.length > 0) return out;
    for(const f of roseCuts){
      if(!f.inP) continue;
      for(const c of f.C){
        const rep = find(c), mem = members.get(rep);
        let mask = 0, have = 0;
        for(const id of mem){ mask |= roseMask[id]; if(f.inP[id]) have |= roseMask[id]; }
        if((mask & f.full) !== (have & f.full)){ why = 'rose-cut'; return null; }     // it holds a full type outside P: no room for the one in P
        const lack = f.full & ~mask;
        if(!lack) continue;
        const blocked = dmap.get(rep) || null;
        if(!rcReach(f, rep, mem, mask, lack, blocked, null)){ why = 'rose-cut'; return null; }
        for(const id of mem) for(const { e, o } of adjE[id]){
          if(e.state !== 0 || !f.inP[o] || find(o) === rep) continue;
          if(!rcReach(f, rep, mem, mask, lack, blocked, e)){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'rose-cut' }); return out; }
        }
      }
    }
    return out;
  }
  function roseCutDynStep(dmap){
    const out = [];
    let bad = false, added = false;
    const sN = RC_NMAX, sC = RC_CAP; RC_NMAX = RC_DYN_NMAX; RC_CAP = RC_DYN_CAP;
    try {
    rcSearch(e => e.state === 1, (C, p, need) => {
      if(need > C.length){ bad = true; return false; }
      for(let i = 0; i < C.length; i++) for(let j = i + 1; j < C.length; j++){
        const ra = find(C[i]), rb = find(C[j]);
        if(ra === rb){ bad = true; return false; }
        const d = dmap.get(ra);
        if(!(d && d.has(rb))){ forbidden.push([C[i], C[j], 'rose-cut']); added = true; return false; }
      }
      const into = C.map(c => adjE[c].filter(({ e, o }) => e.state !== 1 && rcInPart(o, p)).map(({ e }) => e));
      if(!rcIntoStep(C, into, out)){ bad = true; return false; }
      if(out.length > 0) return false;
    }, true);
    } finally { RC_NMAX = sN; RC_CAP = sC; }
    if(bad){ why = 'rose-cut'; return null; }
    if(added) out.again = true;
    return out;
  }

  // ---- stamps and shapes ----
  const SH = 64;                                // shape cells are keyed x*SH+y (shapes are far smaller than 64 wide)
  const orientEntry = cells => ({ cells, set: new Set(cells.map(([x, y]) => x * SH + y)) });
  const stampList = [], stampIdxByKey = new Map(), stampAt = new Int16Array(N);
  for(const id of activeIds){
    const x = id % w, y = (id - x) / w, key = ctx.requiredShapeAt(x, y);
    if(key == null) continue;
    let idx = stampIdxByKey.get(key);
    if(idx === undefined){
      const cells = key.split('|').map(s => s.split(',').map(Number));        // canonicalShapeKey is 'x,y|x,y|...'
      idx = stampList.length; stampIdxByKey.set(key, idx);
      stampList.push({ key, size: cells.length, shape: { size: cells.length, orients: shapeOrientations(cells).map(orientEntry) }, cache: new Map() });
    }
    stampAt[id] = idx + 1;
  }
  // a group with no stamp must still be inside SOME allowed shape: the bank, plus the stamp shapes (so a stamp whose shape
  // is not in the bank is never contradicted here). Without a bank any shape is allowed.
  const banInfo = ctx.banInfo || null;
  let loose = null, looseSizes = [];
  const looseCache = new Map();
  if(ctx.useBank){
    const byKey = new Map();
    for(const o of ctx.bankOrientations){
      if(!byKey.has(o.canonicalKey)) byKey.set(o.canonicalKey, { size: o.cells.length, orients: [] });
      byKey.get(o.canonicalKey).orients.push(orientEntry(o.cells));
    }
    for(const sp of stampList) if(!byKey.has(sp.key) && !(banInfo && banInfo.keyBanned(sp.key))) byKey.set(sp.key, sp.shape);
    for(const [k, v] of byKey) v.key = k;                                                     // v108: shapes know their key
    loose = [...byKey.values()].filter(s => s.size >= ctx.sizeLo && s.size <= ctx.sizeHi);
    looseSizes = [...new Set(loose.map(s => s.size))].sort((a, b) => a - b);
  }
  // sizes of the shapes (among `shapes`) that some placement of which contains every cell of the group `ids`
  function fitSizes(ids, shapes, cache){
    let minX = Infinity, minY = Infinity;
    for(let i = 0; i < ids.length; i++){ const x = ids[i] % w, y = (ids[i] - x) / w; if(x < minX) minX = x; if(y < minY) minY = y; }
    const codes = new Array(ids.length);
    for(let i = 0; i < ids.length; i++){ const x = ids[i] % w; codes[i] = (x - minX) * 256 + ((ids[i] - x) / w - minY); }
    codes.sort((a, b) => a - b);
    const ck = codes.join(',');
    const hit = cache.get(ck);
    if(hit !== undefined) return hit;
    const rel = ids.map(id => { const x = id % w; return [x - minX, (id - x) / w - minY]; });
    const sizes = new Set(), [x0, y0] = rel[0];
    for(const sh of shapes){
      if(sh.size < rel.length || sizes.has(sh.size)) continue;
      let found = false;
      for(const ori of sh.orients){
        for(const [sx, sy] of ori.cells){
          const dx = sx - x0, dy = sy - y0;
          let ok = true;
          for(const [x, y] of rel){ const X = x + dx, Y = y + dy; if(X < 0 || Y < 0 || X >= SH || Y >= SH || !ori.set.has(X * SH + Y)){ ok = false; break; } }
          if(ok){ found = true; break; }
        }
        if(found) break;
      }
      if(found) sizes.add(sh.size);
    }
    const out = [...sizes].sort((a, b) => a - b);
    if(cache.size > 100000) cache.clear();
    cache.set(ck, out);
    return out;
  }

  // v29: does this group of tiles (one piece for sure) already contain a banned shape? Translation does not matter, so the cache key is relative.
  let dStamp = null;                                    // v29: derived stamps (see core29_gd.js), null when there is no gemini / delta wall next to a stamp
  const banGroupCache = new Map();
  function groupBanned(ids){
    let minX = Infinity, minY = Infinity;
    for(let i = 0; i < ids.length; i++){ const x = ids[i] % w, y = (ids[i] - x) / w; if(x < minX) minX = x; if(y < minY) minY = y; }
    const rel = new Array(ids.length), codes = new Array(ids.length);
    for(let i = 0; i < ids.length; i++){ const x = ids[i] % w, y = (ids[i] - x) / w; rel[i] = [x - minX, y - minY]; codes[i] = (x - minX) * 256 + (y - minY); }
    codes.sort((a, b) => a - b);
    const ck = codes.join(',');
    let hit = banGroupCache.get(ck);
    if(hit === undefined){ hit = banInfo.cellsBanned(rel, null); if(banGroupCache.size > 100000) banGroupCache.clear(); banGroupCache.set(ck, hit); }
    return hit;
  }
  // v25: sizeSet = the sizes a piece may still have (Match: the common size, Mismatch: sizes that occur in some cover of the board by
  // different shapes), matchList = the shapes (Match) that fit every group of tiles known to be together. Both are refreshed at the start of
  // every propagation pass, and are null when the rule is off.
  let sizeSet = null, matchList = null, sizeWhy = 'match-size';
  let rangeSet = null;                    // v26: the sizes that occur in some cover of the board, only when lo..hi has holes
  // Could this set of cells (one group, or two groups about to be merged) still be a whole piece? Uses only facts that hold for
  // every tiling: no rose type twice; the piece size is the area number / the stamp's size (all of them inside must agree and the
  // group may not be bigger), otherwise at most the largest allowed size; the cells must still fit in the stamp's shape (or
  // some bank shape); every compass inside must still be satisfiable (compassPartialOk).
  // Returns { need: smallest size the piece needs (>= 1), cap: largest it can have, mask: rose types it holds } or null when impossible
  // (the tag of the failed check is left in `why`).
  const tsOn = opts.tileSizes !== false;                 // v105: the size range of the piece holding each tile (0 / 32767 = nothing known)
  const tLo = new Int16Array(N), tHi = new Int16Array(N).fill(32767);
  // v112: the box the piece of each tile must fit in (x0, x1, y0, y1); rbRep = the group the reach searches cut with it (rbX0..rbY1)
  const tBx = new Int16Array(4 * N); for(let t = 0; t < N; t++){ tBx[4 * t + 1] = w - 1; tBx[4 * t + 3] = h - 1; }
  let rbRep = -1, rbX0 = 0, rbX1 = 0, rbY0 = 0, rbY1 = 0;
  const boxRule = !!ctx.boxyRule;
  function boxOf(rep, mem, cp){
    let gx0 = w, gx1 = -1, gy0 = h, gy1 = -1, sx0 = 0, sx1 = w - 1, sy0 = 0, sy1 = h - 1;
    for(const id of mem){
      const x = id % w, y = (id - x) / w, b = 4 * id;
      if(x < gx0) gx0 = x; if(x > gx1) gx1 = x; if(y < gy0) gy0 = y; if(y > gy1) gy1 = y;
      if(tBx[b] > sx0) sx0 = tBx[b]; if(tBx[b + 1] < sx1) sx1 = tBx[b + 1]; if(tBx[b + 2] > sy0) sy0 = tBx[b + 2]; if(tBx[b + 3] < sy1) sy1 = tBx[b + 3];
      if(ctx.compasses && ctx.compasses.size > 0){
        const c = ctx.compasses.get(`${x},${y}`);
        if(c){ if(c.n != null && y - c.n > sy0) sy0 = y - c.n; if(c.s != null && y + c.s < sy1) sy1 = y + c.s; if(c.w != null && x - c.w > sx0) sx0 = x - c.w; if(c.e != null && x + c.e < sx1) sx1 = x + c.e; }
      }
    }
    const gw = gx1 - gx0 + 1, gh = gy1 - gy0 + 1, extra = Math.max(0, Math.min(cp, N) - mem.length);
    let W = gw + extra, H = gh + extra;
    if(boxRule && cp < N){ W = Math.min(W, Math.max(gw, Math.floor(cp / gh))); H = Math.min(H, Math.max(gh, Math.floor(cp / gw))); }
    if(gx1 - W + 1 > sx0) sx0 = gx1 - W + 1; if(gx0 + W - 1 < sx1) sx1 = gx0 + W - 1;
    if(gy1 - H + 1 > sy0) sy0 = gy1 - H + 1; if(gy0 + H - 1 < sy1) sy1 = gy0 + H - 1;
    const b = 4 * rep; tBx[b] = sx0; tBx[b + 1] = sx1; tBx[b + 2] = sy0; tBx[b + 3] = sy1;
    rbRep = rep; rbX0 = sx0; rbX1 = sx1; rbY0 = sy0; rbY1 = sy1;
  }
  // v106: the sizes the piece of the tile can still have, as a 32-bit mask: bit s = size s for 1..15 (v107; 1..30 in v106), bit 16 = "16 tiles or more"
  // (-1 = all, nothing known). Holes come from small sizes (one shape of 1 or 2 tiles, Size Separation, differences); bigger sizes
  // keep their range only (tLo / tHi). Plain integers: this runs deep in the searches.
  const tSet = new Int32Array(N).fill(-1);
  let tsDirty = false;                                 // v106: a set was narrowed in this pass (the next pass reads it)
  const TS_CAP = 15, TS_BIG = 1 << 16;                 // v107: sizes up to TS_CAP one by one, bit 16 = the bigger ones
  const tsBit = z => z > TS_CAP ? TS_BIG : (1 << z);
  const tsRange = (lo, hi) => { if(hi < lo) return 0; let m = 0; const top = Math.min(hi, TS_CAP); for(let z = Math.max(lo, 0); z <= top; z++) m |= 1 << z; if(hi > TS_CAP) m |= TS_BIG; return m; };
  const tsLoBit = m => { m &= TS_BIG | (TS_BIG - 1); return 31 - Math.clz32(m & -m); };       // > TS_CAP = only the big sizes left
  const tsHiBit = m => { m &= TS_BIG | (TS_BIG - 1); return 31 - Math.clz32(m); };            // > TS_CAP = a big size still possible
  const shapeCountCache = new Map();
  function shapesOfSize(k){                            // v106: how many different shapes a piece of k tiles can have (Infinity = many)
    let n = shapeCountCache.get(k); if(n !== undefined) return n;
    if(ctx.useBank){
      const keys = new Set();
      for(const o of ctx.bankOrientations) if(o.cells.length === k) keys.add(o.canonicalKey);
      for(let i = 0; i < N; i++){ const x = i % w, y = (i - x) / w; if(!ctx.isActive(x, y)) continue; const sk = ctx.requiredShapeAt(x, y); if(sk && sk.split('|').length === k) keys.add(sk); }
      n = keys.size;
    } else {
      n = k < FREE_POLY_COUNT.length ? FREE_POLY_COUNT[k] : Infinity;
      if(ctx.boxyRule) n = rectShapesOf(k, w, h, false);
      else if(ctx.nonBoxyRule && n !== Infinity) n -= rectShapesOf(k, w, h, false);
      if(ctx.banInfo) n = Math.min(n, ctx.banInfo.countAt(k));
    }
    shapeCountCache.set(k, n); return n;
  }
  function setOfIds(ids){ let m = -1; for(let i = 0; i < ids.length; i++) m &= tSet[ids[i]]; return m; }
  const tNot = new Array(N).fill(null);                // v108: shape keys the piece of the tile can not have (null = none known)
  function notOfIds(ids){
    let one = null, many = null;
    for(let i = 0; i < ids.length; i++){ const s = tNot[ids[i]]; if(s === null) continue; if(one === null) one = s; else { if(!many) many = new Set(one); for(const k of s) many.add(k); } }
    return many || one;
  }
  function excludeShape(rep, key){                     // v108: the piece of this group is not this shape (copy on write: snapshots share the sets)
    if(!tsOn || key == null) return;
    const cur = tNot[rep]; if(cur && cur.has(key)) return;
    const s = cur ? new Set(cur) : new Set(); s.add(key); tNot[rep] = s; tsDirty = true;
  }
  function keepOnly(rep, mask){                        // v106: the piece of this group has one of these sizes
    if(!tsOn) return;
    const cur = tSet[rep], nm = cur & mask;
    if(nm !== cur){ tSet[rep] = nm; tsDirty = true; }
  }
  const tsFromBig = d => (Number(d & 0xffffn) | ((d >> 16n) !== 0n ? TS_BIG : 0)) | ~(TS_BIG | (TS_BIG - 1));     // a BigInt size list -> mask (bits above 16 stay set)
  const tsToBig = m => BigInt(m & 0xffff) | (m & TS_BIG ? ~0xffffn : 0n);                      // a mask -> BigInt (all big sizes when bit 16)
  function pieceInfo(ids){
    let cap = Math.min(ctx.sizeHi, ctx.totalActive), need = 1, area = 0, stamp = 0, mask = 0, piHole = null;
    if(lbAllMax){ cap = Math.min(cap, lbAllMax); need = Math.max(need, lbAllMin); }          // v65c
    for(let i = 0; i < ids.length; i++){
      const id = ids[i];
      const a = areaAt[id];
      if(a){ if(area && area !== a){ why = 'area'; return null; } area = a; }
      const s = stampAt[id] || (dStamp ? dStamp[id] : 0);
      if(s){ if(stamp && stamp !== s){ why = 'stamp-shape'; return null; } stamp = s; }
      const rm = roseMask[id];
      if(rm){ if(mask & rm){ why = roseTag('pair'); return null; } mask |= rm; }
    }
    if(stamp){ const m = stampList[stamp - 1].size; if(area && area !== m){ why = 'stamp-size'; return null; } area = m; }
    if(area){ if(area > cap || area < ctx.sizeLo){ why = stamp ? 'stamp-size' : 'size'; return null; } cap = area; need = area; }
    if(ids.length > cap){ why = stamp ? 'stamp-size' : 'size'; return null; }
    if(banInfo){                                         // v29: Shape ban't (with a bank, every listed shape is already free of banned shapes)
      if(stamp){ if(banInfo.keyBanned(stampList[stamp - 1].key)){ why = 'ban-fit'; return null; } }
      else if(!loose && ids.length >= banInfo.minSize && groupBanned(ids)){ why = 'ban-fit'; return null; }
    }
    if(K > 0) need = Math.max(need, roseTypeList.length, 1);        // v31: K also counts the Solitude bit, which needs no extra tile
    let cmpLb = 0;                                       // v141: the compass group bound when it raised need (forced growth / reach name the compass)
    let clueTag = '', need0 = need, cap0 = cap;          // v137: need / cap before the clue table (a shape failure that only the table causes is the clue's)
    if(clueSizeOn){                                      // v137: the clue size table (palisades, compasses)
      let needTag = '', capTag = '';
      for(let i = 0; i < ids.length; i++){
        const t = ids[i];
        if(cLo[t] > need){ need = cLo[t]; needTag = cLoTag[t]; }
        if(cHi[t] < cap){ cap = cHi[t]; capTag = cHiTag[t]; }
      }
      clueTag = capTag || needTag;
      if(ids.length > cap || need > cap){ why = clueTag; return null; }
    }
    if(briOn && ids.length === 1 && cornerSingleBad(ids[0], BRI_BAD)){      // v36: a piece of one tile would have 4 walls at that corner
      if(cap < 2){ why = 'bri-vertex'; return null; }
      if(need < 2) need = 2;
    }
    if(looOn && ids.length === 1 && cornerSingleBad(ids[0], LOO_BAD)){      // v37: a piece of one tile would leave an odd number of walls at that corner
      if(cap < 2){ why = 'loo-parity'; return null; }
      if(need < 2) need = 2;
    }
    let shapes = stamp ? [stampList[stamp - 1].shape] : loose, notNow = null;
    if(tsOn){                                                                        // v108: the shapes ruled out for these tiles
      const nk = notOfIds(ids);
      if(nk !== null){
        if(stamp){ if(nk.has(stampList[stamp - 1].key)){ why = 'shape-range'; return null; } }
        else if(shapes){ const keep = shapes.filter(s => !nk.has(s.key)); if(keep.length < shapes.length){ if(!keep.length){ why = 'shape-range'; return null; } shapes = keep; notNow = nk; } }
      }
    }
    if(shapes){
      const sizes = notNow ? fitSizes(ids, shapes, new Map()) : (ids.length === 1 && !stamp) ? looseSizes : fitSizes(ids, shapes, stamp ? stampList[stamp - 1].cache : looseCache);
      const lo = Math.max(need, ids.length);
      let pick = -1, top = -1;
      for(const s of sizes) if(s >= lo && s <= cap){ if(pick < 0) pick = s; top = s; }
      if(pick < 0){
        if(clueTag){ const lo0 = Math.max(need0, ids.length); for(const s of sizes) if(s >= lo0 && s <= cap0){ why = clueTag; return null; } }   // v137: only the clue's bound breaks it
        why = notNow ? 'shape-range' : stamp ? 'shape-fit' : 'bank-fit'; return null;
      }
      need = pick; cap = top;
      if(tsOn){ let bm = 0; for(const s of sizes) if(s >= lo && s <= cap) bm |= tsBit(s); piHole = bm; }       // v106: the sizes it still fits, as a set
    }
    if(hasCompass){                                      // (the minimum and maximum are in the clue size table, v137)
      const xy = ids.map(id => { const x = id % w; return [x, (id - x) / w]; });
      if(!compassPartialOk(ctx, xy, cap)){ why = 'compass'; return null; }
      if(opts.compassGroupMin !== false && ids.length > 1){   // v138: the tiles still missing on opposite sides are all new tiles (v141: cmpLb = the bound, for the names)
        for(const [x, y] of xy){
          const cp = ctx.compasses.get(`${x},${y}`); if(!cp) continue;
          let hn = 0, hs = 0, hw = 0, he = 0;
          for(const [X, Y] of xy){ if(Y < y) hn++; else if(Y > y) hs++; if(X < x) hw++; else if(X > x) he++; }
          const m = d => cp[d] == null ? 0 : Math.max(0, cp[d] - (d === 'n' ? hn : d === 's' ? hs : d === 'w' ? hw : he));
          const lb = ids.length + Math.max(m('n') + m('s'), m('w') + m('e'));
          if(lb > need){ need = lb; cmpLb = lb; }
        }
        if(need > cap){ why = 'compass'; return null; }
      }
    }
    let nd = Math.max(need, ids.length), cp = cap;
    if(tsOn){                                            // v105: what earlier passes found for these tiles
      for(let i = 0; i < ids.length; i++){ const t = ids[i]; if(tLo[t] > nd) nd = tLo[t]; if(tHi[t] < cp) cp = tHi[t]; }
      if(nd > cp){ why = 'size-range'; return null; }
    }
    if(matchList){
      const fit = (ids.length === 1 && !stamp) ? matchList : mFit(ids, matchList);
      let lo = -1, hi = -1;
      for(const sh of fit) if(sh.size >= nd && sh.size <= cp){ if(lo < 0 || sh.size < lo) lo = sh.size; if(sh.size > hi) hi = sh.size; }
      if(lo < 0){ why = 'match-fit'; return null; }
      nd = lo; cp = hi;
    }
    if(sizeSet){
      let lo = -1, hi = -1;
      for(const sz of sizeSet) if(sz >= nd && sz <= cp){ if(lo < 0) lo = sz; hi = sz; }
      if(lo < 0){ why = sizeWhy; return null; }
      nd = lo; cp = hi;
    }
    if(rangeSet){
      let lo = -1, hi = -1;
      for(const sz of rangeSet) if(sz >= nd && sz <= cp){ if(lo < 0) lo = sz; hi = sz; }
      if(lo < 0){ why = 'range-count'; return null; }
      nd = lo; cp = hi;
    }
    if(tsOn){                                            // v106: the exact sizes: the tiles' sets, the bank sizes, the range
      let sm = setOfIds(ids);
      if(piHole !== null) sm &= piHole;
      if(sm !== -1){
        const m2 = sm & tsRange(nd, cp);
        if(m2 === 0){ why = 'size-range'; return null; }
        const a = tsLoBit(m2), b = tsHiBit(m2);
        if(a <= TS_CAP) nd = Math.max(nd, a); else nd = Math.max(nd, TS_CAP + 1);
        if(b <= TS_CAP) cp = Math.min(cp, b);
        if(nd > cp){ why = 'size-range'; return null; }
      }
    }
    return { need: nd, cap: cp, mask, src: cmpLb && nd === cmpLb ? 'compass' : '' };
  }
  const pieceNeeds = ids => { const r = pieceInfo(ids); return r ? r.need : 0; };

  // ---- where can each stamp go? (static part: placements that fit the grid, the fixed walls and the symbols) ----
  const stampTiles = [];                        // { id, si, placements: [[ids]] }
  {
    const mark = new Uint8Array(N);
    for(const id of activeIds){
      const si = stampAt[id]; if(!si) continue;
      const sp = stampList[si - 1], x0 = id % w, y0 = (id - x0) / w;
      const placements = [], seen = new Set();
      const rect = isRectangular(sp.shape.orients[0].cells);
      const shapeOk = sp.size >= ctx.sizeLo && sp.size <= ctx.sizeHi && !(ctx.boxyRule && !rect) && !(ctx.nonBoxyRule && rect) && !(banInfo && banInfo.keyBanned(sp.key));
      if(shapeOk) for(const ori of sp.shape.orients) for(const [sx, sy] of ori.cells){
        const ox = x0 - sx, oy = y0 - sy, cells = [];
        let ok = true;
        for(const [cx, cy] of ori.cells){
          const X = cx + ox, Y = cy + oy;
          if(X < 0 || Y < 0 || X >= w || Y >= h || !ctx.isActive(X, Y)){ ok = false; break; }
          cells.push(cid(X, Y));
        }
        if(!ok) continue;
        const key = cells.slice().sort((a, b) => a - b).join(',');
        if(seen.has(key)) continue;
        seen.add(key);
        for(const c of cells) mark[c] = 1;
        let good = true, rmask = 0, symbols = 0;
        for(const c of cells){
          const cx = c % w, cy = (c - cx) / w;
          if((stampAt[c] && stampAt[c] !== si) || (areaAt[c] && areaAt[c] !== sp.size)){ good = false; break; }
          if(roseMask[c]){ if(rmask & roseMask[c]){ good = false; break; } rmask |= roseMask[c]; }
          if(ctx.solitudeRule) symbols += symbolCountAt(cx, cy, ctx);
          for(const { e, o } of adjE[c]) if(mark[o] && e.state === 1){ good = false; break; }       // a fixed wall inside the piece
          if(!good) break;
        }
        for(const c of cells) mark[c] = 0;
        if(good && K > 0 && rmask !== FULL) good = false;                                           // one rose of EVERY type
        if(good && ctx.solitudeRule && symbols !== 1) good = false;
        if(good) placements.push(cells);
      }
      stampTiles.push({ id, si, placements });
    }
    // two tiles that cannot share a piece
    for(let i = 0; i < stampTiles.length; i++){
      const A = stampTiles[i];
      const sa = stampList[A.si - 1].size;
      for(const id of activeIds) if(areaAt[id] && areaAt[id] !== sa) forbidden.push([A.id, id, 'stamp-size']);
      for(let j = i + 1; j < stampTiles.length; j++){
        const B = stampTiles[j];
        if(A.si !== B.si) continue;                                                                  // different shapes: already forbidden above
        // v135: no stamp-pair (two same-shape polyominoes no placement covers): the placements give the same walls
      }
    }
  }

  // ---- where can each stamp go? (dynamic part: what is still possible given the groups and walls decided so far) ----
  const markBuf = new Int32Array(N), cntBuf = new Int32Array(N), edgeCnt = new Int32Array(edges.length);
  let markGen = 0;
  function placementOk(P, rep, dmap){
    markGen++;
    for(const id of P) markBuf[id] = markGen;
    const tally = new Map();
    for(const id of P){ const r = find(id); tally.set(r, (tally.get(r) || 0) + 1); }
    if(!tally.has(rep)) return false;
    const dm = dmap.get(rep);
    for(const [r, c] of tally){
      if(c !== members.get(r).length) return false;               // a group is in ONE piece: all of it inside or none of it
      if(r !== rep && dm && dm.has(r)) return false;              // ... and it may not be one this piece is known to differ from
    }
    for(const id of P) for(const { e, o } of adjE[id]){
      if(markBuf[o] === markGen){ if(e.state === 1) return false; }       // a wall inside the piece
      else if(e.state === 2) return false;                                // a 'same' link leaving the piece
    }
    if(palOn && !palPlaceOk(P)) return false;                    // v35
    if(briOn && !cornerPlaceOk(P, BRI_BAD)) return false;                    // v36
    if(looOn && !cornerPlaceOk(P, LOO_BAD)) return false;                    // v37
    return pieceInfo(P) !== null;
  }
  // ---- v53b: area-place. Every connected piece of exactly the area number's tiles that holds the group (whole groups, no wall inside, not a group
  // known to be another piece, pieceInfo ok, every rose type once when there are roses), whose leftover parts of the board each hold every
  // rose type equally often. Tiles in all of them => same piece; edges on the border of all => wall; none => impossible.
  // Budget opts.areaPlaceNodes (default 400 000 per group per call): over budget = no conclusion. Sizes up to opts.areaPlaceMax (default 24).
  // Only when the board holds few pieces (ctx.pieceCapMax <= opts.areaPlaceK, default 2; roses give the exact count): there one placement of the
  // area piece fixes most of the board, and the leftover-parts test bites. With many pieces it rarely decides anything and costs a lot.
  // And only with >= 2 real rose types: they prune the listing (one type / Solitude alone left Zone2/1321 at 5 s instead of 0.4 s).
  const apSmallK = opts.areaPlace !== false && roseTypeList.length >= 2 && ctx.pieceCapMax != null && ctx.pieceCapMax <= (opts.areaPlaceK != null ? +opts.areaPlaceK : 2);
  const apIn = new Uint8Array(N), apSeen = new Uint8Array(N), apComp = new Int32Array(N);
  let apGen = 0;
  const apOver = new Set();                     // groups (rep, size) whose listing went over budget
  function apRestOk(){                       // every part of the board outside the placement holds each rose type equally often (K > 0)
    apGen++;
    for(const s0 of activeIds){
      if(apIn[s0] || apComp[s0] === apGen) continue;
      const q = [s0]; apComp[s0] = apGen; const cnt = new Array(K).fill(0);
      for(let k = 0; k < q.length; k++){
        const id = q[k], m = roseMask[id];
        if(m) for(let b = 0; b < K; b++) if(m & (1 << b)) cnt[b]++;
        for(const { e, o } of adjE[id]) if(e.state !== 1 && !apIn[o] && apComp[o] !== apGen){ apComp[o] = apGen; q.push(o); }
      }
      if(cnt[0] === 0 || cnt.some(c => c !== cnt[0])) return false;
    }
    return true;
  }
  function areaPlaceStep(dmap){
    const budget = inProbe ? (opts.areaPlaceProbeNodes != null ? +opts.areaPlaceProbeNodes : 50000) : (opts.areaPlaceNodes != null ? +opts.areaPlaceNodes : 400000), maxS = opts.areaPlaceMax != null ? +opts.areaPlaceMax : 24;
    for(const [rep, mem] of members){
      let s = 0;
      for(const id of mem) if(areaAt[id]){ s = areaAt[id]; break; }
      if(!s || mem.length >= s || s > maxS) continue;
      const apKey = rep * 4096 + mem.length;
      if(apOver.has(apKey)) continue;                                       // went over budget before with this group: not again until it grows
      const dm = dmap.get(rep);
      const V = []; let nodes = 0, over = false;
      for(const id of mem) apIn[id] = 1;
      const untried0 = [];
      for(const id of mem) for(const { e, o } of adjE[id]) if(e.state === 0 && !apIn[o] && !apSeen[o]){ apSeen[o] = 1; untried0.push(o); }
      const rec = (untried, size, mask) => {
        if(++nodes > budget){ over = true; return; }
        if(size === s){
          if(K > 0 && mask !== FULL) return;
          const P = activeIds.filter(id => apIn[id]);
          if(!placementOk(P, rep, dmap)) return;
          if(K > 0 && !apRestOk()) return;
          V.push(P); return;
        }
        if(K > 0){ let miss = 0; for(let b = 0; b < K; b++) if(!(mask & (1 << b))) miss++; if(s - size < miss) return; }
        const u = untried.slice(), extra = [], triedG = new Set();          // extra: tiles of a tried group marked as tried here (unmarked when this level is done)
        while(u.length && !over){
          const c = u.pop();
          if(apIn[c]) continue;
          const g = find(c), gm = members.get(g);
          if(triedG.has(g)) continue;
          triedG.add(g);
          if(size + gm.length > s) continue;
          if(dm && dm.has(g)) continue;
          let gmask = 0, bad = false;
          for(const id of gm){ const m = roseMask[id]; if(m & (mask | gmask)){ bad = true; break; } gmask |= m; if(areaAt[id] && areaAt[id] !== s){ bad = true; break; } }
          if(bad) continue;
          for(const id of gm) apIn[id] = 1;
          let wallIn = false;
          for(const id of gm) for(const { e, o } of adjE[id]) if(apIn[o] && e.state === 1){ wallIn = true; break; }
          if(!wallIn){
            const add = [];
            for(const id of gm) for(const { e, o } of adjE[id]) if(e.state !== 1 && !apIn[o] && !apSeen[o]){ apSeen[o] = 1; add.push(o); }
            rec(u.concat(add), size + gm.length, mask | gmask);
            for(const o of add) apSeen[o] = 0;
          }
          for(const id of gm) apIn[id] = 0;
          for(const id of gm) if(!apSeen[id]){ apSeen[id] = 1; extra.push(id); }       // the whole group is now tried at this level
        }
        for(const id of extra) apSeen[id] = 0;
      };
      let mask0 = 0; for(const id of mem) mask0 |= roseMask[id];
      rec(untried0, mem.length, mask0);
      for(const id of mem) apIn[id] = 0;
      apSeen.fill(0);
      if(over){ apOver.add(apKey); continue; }
      if(V.length === 0){ why = 'area-place'; markAt(why, mem); return null; }
      const out = [];
      let merged = placeDecide(V, 'area-place', out, rep, null);      // v109
      if(merged) out.again = true;
      if(out.length > 0 || merged) return out;
    }
    return [];
  }

  // returns a list of decided edges (tagged), with .again when groups were merged, or null when a stamp has nowhere to go
  function stampStep(dmap){
    for(const st of stampTiles){
      const rep = find(st.id), V = [];
      for(const P of st.placements) if(placementOk(P, rep, dmap)) V.push(P);
      if(V.length === 0){ why = 'stamp-place'; markAt(why, members.get(rep)); return null; }
      const out = [];
      // cells that EVERY remaining placement covers are in this piece
      let merged = placeDecide(V, 'stamp-place', out, st.id, null);      // v109
      if(merged) out.again = true;
      if(out.length > 0 || merged) return out;
    }
    return [];
  }

  // ---- regions closed in by walls (roses): every piece has exactly one rose of each type, so a region cut off by walls
  // holds the same number of each type (= its number of pieces); with exactly one of each it is a single piece ----
  function regionStep(){
    const comp = new Int32Array(N).fill(-1), out = [];
    const lo = ctx.sizeLo, hi = ctx.sizeHi;
    let merged = false;
    for(const start of activeIds){
      if(comp[start] >= 0) continue;
      const tiles = [start], cnt = new Array(K).fill(0);
      comp[start] = start;
      for(let qi = 0; qi < tiles.length; qi++){
        const id = tiles[qi], m = roseMask[id];
        if(m) for(let b = 0; b < K; b++) if(m & (1 << b)) cnt[b]++;
        for(const { e, o } of adjE[id]){ if(e.state === 1 || comp[o] >= 0) continue; comp[o] = start; tiles.push(o); }
      }
      const n = cnt[0];
      if(n === 0 || cnt.some(c => c !== n)){ why = roseTag('region'); markAt(why, tiles); return null; }
      if(tiles.length < n * lo || tiles.length > n * hi){ why = roseTag('region'); markAt(why, tiles); return null; }
      if(n === 1 && tiles.length > 1){
        for(const id of tiles) if(find(id) !== find(tiles[0])){ union(tiles[0], id); merged = true; }
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) === find(id)){ e.state = 2; out.push({ e, value: 'same', rule: roseTag('region') }); }
      }
    }
    if(merged) out.again = true;
    return out;
  }

  // can the piece of the group `mem` still reach `need` cells, a rose of every type it lacks (within `cap` cells), and enough
  // cells on each compass side, if `closed` (an open spot or null) became a wall? The tag of a failure is left in `reachWhy`.
  let reachWhy = '';
  const rcSeen = new Int32Array(N), rcDist = new Int16Array(N), rcQ = new Int32Array(N); let rcTick = 0;
  // ---- v54: cmp-budget. Every lacking rose type must be reachable within each compass number of the group (see build/patch_core54.py) ----
  const cbDist = new Int32Array(N), cbTick = new Int32Array(N); let cbT = 0;
  function cmpBudgetOk(rep, mem, blocked, closed, mask, lack){
    const comps = [];
    for(const id of mem){ const x = id % w, y = (id - x) / w, cp = ctx.compasses.get(`${x},${y}`); if(cp) comps.push({ x, y, cp }); }
    if(!comps.length) return true;
    const sideOf = (q, c, d) => { const x = q % w, y = (q - x) / w; return d === 'n' ? y < c.y : d === 's' ? y > c.y : d === 'e' ? x > c.x : x < c.x; };
    // the tiles of every group, and which groups can never join ours (a compass of either would overflow)
    const groupTiles = members;                                                  // v125: the union-find's own lists (no pass over the board per call)
    const noJoin = new Map();
    const cantJoin = g => {
      if(noJoin.has(g)) return noJoin.get(g);
      const gt = groupTiles.get(g); let bad = false;
      const all = [...comps];
      for(const id of gt){ const x = id % w, y = (id - x) / w, cp = ctx.compasses.get(`${x},${y}`); if(cp) all.push({ x, y, cp }); }
      for(const c of all){ if(bad) break;
        for(const d of DIRS){ if(c.cp[d] == null) continue;
          let n = 0; for(const q of mem) if(sideOf(q, c, d)) n++; for(const q of gt) if(sideOf(q, c, d)) n++;
          if(n > c.cp[d]){ bad = true; break; } } }
      noJoin.set(g, bad); return bad;
    };
    for(const c of comps) for(const d of DIRS){
      if(c.cp[d] == null) continue;
      let used = 0; for(const q of mem) if(sideOf(q, c, d)) used++;
      const budget = c.cp[d] - used;
      if(budget < 0) return false;
      // bucket queue (costs are small integers <= budget)
      const T = ++cbT, buckets = Array.from({ length: budget + 1 }, () => []);
      cbTick[mem[0]] = T; cbDist[mem[0]] = 0; buckets[0].push(mem[0]);            // v125: from the first part only (it grows through same-piece edges below)
      const entered = new Set([rep]);
      let got = 0, met = 1;
      for(let k = 0; k <= budget && (got !== lack || met < mem.length); k++){
        const B = buckets[k];
        for(let i = 0; i < B.length; i++){
          const id = B[i]; if(cbDist[id] !== k) continue;
          for(const { e, o: nid } of adjE[id]){
            if(e.state === 1 || e === closed) continue;
            const g = find(nid);
            if(g === rep){ if(cbTick[nid] !== T){ cbTick[nid] = T; cbDist[nid] = k; B.push(nid); met++; } continue; }   // v125: a tile of the group costs nothing
            if(entered.has(g) || blocked.has(g)) continue;
            if(roseMask[nid] & mask) continue;
            const gt = groupTiles.get(g);
            if(gt.length > 1 && cantJoin(g)) continue;
            let cost = 0, gm = 0; for(const q of gt){ if(sideOf(q, c, d)) cost++; gm |= roseMask[q]; }
            if(gm & mask) continue;                                  // the group brings a second rose of a type we hold
            const nd = k + cost; if(nd > budget) continue;
            entered.add(g); got |= gm & lack;
            for(const q of gt){ cbTick[q] = T; cbDist[q] = nd; buckets[nd].push(q); }
          }
        }
      }
      if(got !== lack || met < mem.length) return false;                           // v125: every part of the group is met too
    }
    return true;
  }

  // v68: palisade tiles a piece can pass through (some allowed wall pattern leaves >= 2 open sides); null = no palisades
  const palPass = (() => {
    if(opts.reachPalisade === false || !ctx.palisades || !ctx.palisades.size) return null;
    const a = new Uint8Array(N).fill(1);
    for(const [key, t] of ctx.palisades){
      const masks = PAL_MASKS[String(t)]; if(!masks) continue;
      const [pc, pr] = key.split(',').map(Number); if(!ctx.isActive(pc, pr)) continue;
      let fixedM = 0;
      [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dc, dr], i) => { const x = pc + dc, y = pr + dr; if(x < 0 || y < 0 || x >= w || y >= h || !ctx.isActive(x, y)) fixedM |= 1 << i; });
      let maxOpen = 0;
      for(const m of masks){ if((m & fixedM) !== fixedM) continue; const open = 4 - ((m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1) + ((m >> 3) & 1)); if(open > maxOpen) maxOpen = open; }
      if(maxOpen <= 1) a[cid(pc, pr)] = 0;
    }
    return a;
  })();
  const rpSeen = new Int32Array(N); let rpTick = 0;
  function splitParts(mem){                                                    // v128: is the group in several parts (tiles linked by state-2 edges)?
    const t0 = ++rpTick; const q = [mem[0]]; rpSeen[mem[0]] = t0;
    for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]) if(e.state === 2 && rpSeen[o] !== t0){ rpSeen[o] = t0; q.push(o); }
    return q.length !== mem.length;
  }
  let rpSplit = false;                                                         // v125: the group of the last reachOk is in several parts
  function reachOk(rep, mem, blocked, closed, need, cap){
    rpSplit = mem.length > 1;
    const tick = ++rcTick; let qn = 0;
    let mask = 0;
    for(const id of mem){ rcSeen[id] = tick; rcDist[id] = 0; rcQ[qn++] = id; mask |= roseMask[id]; }
    if(closed){                                   // a wall means the two tiles are in DIFFERENT pieces: the far side's whole group is out
      const far = find(closed.a) === rep ? closed.b : closed.a;
      blocked = new Set(blocked); blocked.add(find(far));
    }
    const lack = FULL & ~mask, best = (K > 0 && lack) ? new Array(K).fill(1e9) : null;
    let found = 0;
    const grpMet = (opts.reachGroupSize !== false && cap > 0) ? new Map() : null;   // v131: group -> may the piece take it in (decided at the first, nearest meeting)
    for(let qi = 0; qi < qn; qi++){
      const id = rcQ[qi];
      if(palPass && !palPass[id] && find(id) !== rep) continue;                // v68
      for(const { e, o: nid } of adjE[id]){
        if(rcSeen[nid] === tick) continue;
        if(rbRep === rep && ((nid % w) < rbX0 || (nid % w) > rbX1 || ((nid - nid % w) / w) < rbY0 || ((nid - nid % w) / w) > rbY1)) continue;   // v112: outside the piece's box
        if(e.state === 1 || e === closed) continue;
        if(blocked.has(find(nid))) continue;
        if(grpMet){ const g = find(nid);
          if(g !== rep && g !== find(id)){ let ok = grpMet.get(g);
            if(ok === undefined){ ok = mem.length + rcDist[id] + members.get(g).length <= cap; grpMet.set(g, ok); }
            if(!ok) continue; } }
        if(roseMask[nid] & mask) continue;        // a second rose of a type the group already holds can never join it
        rcSeen[nid] = tick; rcDist[nid] = rcDist[id] + 1; rcQ[qn++] = nid;
        if(best && !(opts.reachArea !== false && areaAt[nid] && mem.length + rcDist[nid] > areaAt[nid])){      // v53e: the piece would be bigger than that tile's number
          const rm = roseMask[nid] & lack; if(rm) for(let b = 0; b < K; b++) if((rm & (1 << b)) && best[b] === 1e9){ best[b] = rcDist[nid]; found |= (1 << b); } }
      }
      if(!hasCompass && qn >= need && found === lack) break;      // nothing more to learn (the BFS is in distance order)
    }
    if(mem.length > 1) rpSplit = splitParts(mem);                              // v125
    reachWhy = 'reach';
    if(qn < need) return false;
    if(K > 0 && lack){
      let far = 0;
      for(let b = 0; b < K; b++){
        if(!(lack & (1 << b))) continue;
        if(best[b] === 1e9){ reachWhy = roseTag('reach'); return false; }          // no rose of that type left to reach
        if(best[b] > far) far = best[b];
      }
      if(mem.length + far > cap){ reachWhy = roseTag('reach'); return false; }  // the nearest one is too far for the size limit
    }
    if(hasCompass){
      for(const id of mem){
        const cx = id % w, cy = (id - cx) / w, cp = ctx.compasses.get(`${cx},${cy}`);
        if(!cp) continue;
        const cnt = { n:0, e:0, s:0, w:0 };
        for(let qi = 0; qi < qn; qi++){ const q = rcQ[qi], x = q % w, y = (q - x) / w; if(y < cy) cnt.n++; else if(y > cy) cnt.s++; if(x > cx) cnt.e++; else if(x < cx) cnt.w++; }
        for(const d of DIRS) if(cp[d] != null && cnt[d] < cp[d]){ reachWhy = 'compass'; return false; }
      }
      if(((K > 0 && lack) || (rpSplit && opts.cmpBudgetParts !== false && (!searchLite || opts.cmpBudgetPartsSearch === true))) && opts.cmpBudget !== false && !cmpBudgetOk(rep, mem, blocked, closed, mask, lack)){ reachWhy = 'cmp-budget'; return false; }   // v125: also a split group
    }
    return true;
  }

  // ============================================================================================================
  // v24: facts about MINGLE AREA (neighbouring pieces differ in size) and MINGLE SHAPE (neighbouring pieces differ in shape)
  // Same contract as the v23 block: everything here holds in EVERY valid tiling, so it can only decide edges, never lose a
  // solution. Two pieces are neighbours exactly when a wall runs between them, so the rules are 'not equal' constraints along
  // every wall. Each group of tiles known to be together gets a DOMAIN: the values (sizes / shapes) its piece can still take.
  //   mingle-*-single   only one value is possible (one size, one shape, or Match is on) => no wall can exist: every edge is a link
  //   mingle-*-clash    (impossible) the values ran out: a piece's neighbours use up every value it could have
  //   mingle-*-none     (impossible) no piece can have any allowed value at all
  //   mingle-*-link     two neighbouring tiles whose pieces are both pinned to the SAME value can not be separated by a wall
  //   mingle-*-merge    two groups with no value in common can not be one piece => wall
  //   mingle-*-parity   exactly two values: neighbours alternate. Odd chain of walls => different => wall; even chain => same => link;
  //                     an odd loop of walls is impossible
  //   mingle-*-corner   exactly two values: three pieces meeting at a corner (a T of walls) would need three values
  //   (and a pinned piece removes its value from its neighbours' domains, which raises the minimum / lowers the maximum size
  //    of the neighbour: that feeds forced growth and reachability, it is not an event of its own)
  // ============================================================================================================
  const mingleModes = [];
  let capAllOn = false;                                  // v140: set below, once the rules are known
  if(ctx.mingleAreaRule) mingleModes.push('area');
  if(ctx.mingleShapeRule) mingleModes.push('shape');
  const MINGLE_ENUM_MAX = 6;                    // without a bank, shapes are listed up to this many cells (1+1+2+5+12+35 = 56); bigger ones stay 'some shape of that size'
  const mingleRectOk = rect => !(ctx.boxyRule && !rect) && !(ctx.nonBoxyRule && rect);
  let mBank = null;                             // bank shapes (+ stamp shapes) as { key, size, orients, rect }, within the size limits and the boxy rules
  const mFreeLists = [null];                    // no bank: mFreeLists[n] = every free polyomino of n cells (built on demand), filtered like mBank
  let mFreeBase = null;                         // unfiltered by size: [ [], [monomino], [domino], ... ]
  const mFitCache = new Map();
  function mFreeList(n){
    if(!mFreeBase && FREE_BASE_CACHE) mFreeBase = FREE_BASE_CACHE;
    if(!mFreeBase){
      mFreeBase = [[], [{ key: canonicalShapeKey([[0, 0]]), cells: [[0, 0]] }]];
      for(let s = 2; s <= MINGLE_ENUM_MAX; s++){
        const seen = new Map();
        for(const sh of mFreeBase[s - 1]){
          const have = new Set(sh.cells.map(([x, y]) => x + ',' + y));
          for(const [x, y] of sh.cells) for(const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
            const nx = x + dx, ny = y + dy;
            if(have.has(nx + ',' + ny)) continue;
            const cells = normalizeCells(sh.cells.concat([[nx, ny]])), key = canonicalShapeKey(cells);
            if(!seen.has(key)) seen.set(key, { key, cells });
          }
        }
        mFreeBase[s] = [...seen.values()];
      }
      FREE_BASE_CACHE = mFreeBase;
    }
    for(let s = mFreeBase.length; s <= n && s <= 10; s++){                      // v48: more cells on demand (the Match shape split asks for up to 9)
      const seen = new Map();
      for(const sh of mFreeBase[s - 1]){
        const have = new Set(sh.cells.map(([x, y]) => x + ',' + y));
        for(const [x, y] of sh.cells) for(const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const nx = x + dx, ny = y + dy;
          if(have.has(nx + ',' + ny)) continue;
          const cells = normalizeCells(sh.cells.concat([[nx, ny]])), key = canonicalShapeKey(cells);
          if(!seen.has(key)) seen.set(key, { key, cells });
        }
      }
      mFreeBase[s] = [...seen.values()];
    }
    if(!mFreeLists[n]){
      if(!FREE_FULL_CACHE[n]) FREE_FULL_CACHE[n] = mFreeBase[n].map(s => ({ key: s.key, size: n, orients: shapeOrientations(s.cells).map(orientEntry), rect: isRectangular(s.cells) }));
      const list = FREE_FULL_CACHE[n].filter(s => mingleRectOk(s.rect) && !(ctx.banInfo && ctx.banInfo.keyBanned(s.key)));
      list.id = 'F' + n; mFreeLists[n] = list;
    }
    return mFreeLists[n];
  }
  if((mingleModes.length > 0 || ctx.mismatchRule || ctx.matchRule) && ctx.useBank){
    const byKey = new Map();
    for(const o of ctx.bankOrientations){
      if(!byKey.has(o.canonicalKey)) byKey.set(o.canonicalKey, { key: o.canonicalKey, size: o.cells.length, orients: [], rect: isRectangular(o.cells) });
      byKey.get(o.canonicalKey).orients.push(orientEntry(o.cells));
    }
    for(const sp of stampList) if(!byKey.has(sp.key)) byKey.set(sp.key, { key: sp.key, size: sp.size, orients: sp.shape.orients, rect: isRectangular(sp.shape.orients[0].cells) });
    mBank = [...byKey.values()].filter(s => s.size >= ctx.sizeLo && s.size <= ctx.sizeHi && s.size <= ctx.totalActive && mingleRectOk(s.rect));
    mBank.id = 'B';
  }
  // the shapes of `list` that some placement of which contains every cell of the group `ids`
  function mFit(ids, list){
    let minX = Infinity, minY = Infinity;
    for(let i = 0; i < ids.length; i++){ const x = ids[i] % w, y = (ids[i] - x) / w; if(x < minX) minX = x; if(y < minY) minY = y; }
    const codes = new Array(ids.length);
    for(let i = 0; i < ids.length; i++){ const x = ids[i] % w; codes[i] = (x - minX) * 256 + ((ids[i] - x) / w - minY); }
    codes.sort((a, b) => a - b);
    const ck = list.id + '|' + codes.join(',');
    const hit = mFitCache.get(ck);
    if(hit !== undefined) return hit;
    const rel = ids.map(id => { const x = id % w; return [x - minX, (id - x) / w - minY]; });
    const out = [], [x0, y0] = rel[0];
    for(const sh of list){
      if(sh.size < rel.length) continue;
      let found = false;
      for(const ori of sh.orients){
        for(const [sx, sy] of ori.cells){
          const dx = sx - x0, dy = sy - y0;
          let ok = true;
          for(const [x, y] of rel){ const X = x + dx, Y = y + dy; if(X < 0 || Y < 0 || X >= SH || Y >= SH || !ori.set.has(X * SH + Y)){ ok = false; break; } }
          if(ok){ found = true; break; }
        }
        if(found) break;
      }
      if(found) out.push(sh);
    }
    if(mFitCache.size > 100000) mFitCache.clear();
    mFitCache.set(ck, out);
    return out;
  }

  // ---- the static universe: how many different values can ANY piece take (an over-estimate, so 'one' / 'two' are certain) ----
  const mUniverse = {};
  for(const mode of mingleModes){
    let count;
    if(mode === 'area'){
      if(mBank) count = new Set(mBank.map(s => s.size)).size;
      else count = Math.max(0, Math.min(ctx.sizeHi, ctx.totalActive) - Math.max(ctx.sizeLo, 1) + 1);
    } else {
      if(mBank) count = mBank.length;
      else if(Math.min(ctx.sizeHi, ctx.totalActive) <= MINGLE_ENUM_MAX){
        count = 0;
        for(let n = Math.max(ctx.sizeLo, 1); n <= Math.min(ctx.sizeHi, ctx.totalActive); n++) count += mFreeList(n).length;
      } else count = Infinity;                  // too many shapes to list
    }
    // Match: every piece has the same shape (so the same size): that is ONE value
    mUniverse[mode] = { count, single: count <= 1 || ctx.matchRule };
  }

  // ---- domains ----
  // { items: [{k, size}] listed values; wlo..whi: a run of sizes that are not listed one by one (Size Separation without a bank: every
  //   size; Mingle Shape without a bank: the shapes too big to list, which can never be ruled out by name); ex / rm: what was removed }
  const mkDom = (items, wlo, whi) => ({ items, wlo, whi, ex: null, rm: null });
  function domCount(d, area){                   // -> { n: 0 | 1 | 2 (= two or more), k, size }
    let n = 0, k = null, size = 0;
    for(const it of d.items){
      if(d.rm && d.rm.has(it.k)) continue;
      if(++n === 1){ k = it.k; size = it.size; } else return { n: 2, k: null, size: 0 };
    }
    if(d.wlo <= d.whi){
      if(!area) return { n: 2, k: null, size: 0 };
      for(let s = d.wlo; s <= d.whi; s++){
        if(d.ex && d.ex.has(s)) continue;
        if(++n === 1){ k = s; size = s; } else return { n: 2, k: null, size: 0 };
      }
    }
    return { n, k, size };
  }
  function domBounds(d, area){                  // smallest and largest size still possible
    let lo = Infinity, hi = -Infinity;
    for(const it of d.items){ if(d.rm && d.rm.has(it.k)) continue; if(it.size < lo) lo = it.size; if(it.size > hi) hi = it.size; }
    if(d.wlo <= d.whi){
      let a = d.wlo, b = d.whi;
      if(area && d.ex){ while(a <= b && d.ex.has(a)) a++; while(b >= a && d.ex.has(b)) b--; }
      if(a <= b){ if(a < lo) lo = a; if(b > hi) hi = b; }
    }
    return { lo, hi };
  }
  function domHas(d, k, size, area){
    for(const it of d.items) if(it.k === k && !(d.rm && d.rm.has(k))) return true;
    if(!(d.wlo <= d.whi && size >= d.wlo && size <= d.whi)) return false;
    return area ? !(d.ex && d.ex.has(size)) : !(d.rm && d.rm.has(k));              // v92d: a shape too big to list may be any shape of that size
  }
  function domRemove(d, k, size, area){
    if(!d.rm) d.rm = new Set();
    d.rm.add(k);
    if(area && size >= d.wlo && size <= d.whi){ if(!d.ex) d.ex = new Set(); d.ex.add(size); }
  }
  function domEmpty(d, area){ return domCount(d, area).n === 0; }
  function domIntersects(a, b, area){
    for(const it of a.items){ if(a.rm && a.rm.has(it.k)) continue; if(domHas(b, it.k, it.size, area)) return true; }
    for(const it of b.items){ if(b.rm && b.rm.has(it.k)) continue; if(domHas(a, it.k, it.size, area)) return true; }
    if(a.wlo <= a.whi && b.wlo <= b.whi){
      const lo = Math.max(a.wlo, b.wlo), hi = Math.min(a.whi, b.whi);
      if(!area) return lo <= hi;                // unlisted shapes might coincide: say yes
      for(let s = lo; s <= hi; s++) if(!(a.ex && a.ex.has(s)) && !(b.ex && b.ex.has(s))) return true;
    }
    return false;
  }
  // the domain of one group of tiles, given the smallest and largest size its piece can have (from pieceInfo)
  function mingleDomain(mode, mem, lo, hi){
    const d = mingleDomain0(mode, mem, lo, hi);
    if(tsOn && mode !== 'area'){                                                    // v108: without the shapes ruled out for these tiles
      const nk = notOfIds(mem);
      if(nk !== null) for(const it of d.items) if(nk.has(it.k)){ if(!d.rm) d.rm = new Set(); d.rm.add(it.k); }
    }
    return d;
  }
  function mingleDomain0(mode, mem, lo, hi){
    const area = mode === 'area';
    lo = Math.max(lo, ctx.sizeLo, 1);              // pieceInfo's minimum does not include the Minimum / Precision rule
    let stampIdx = 0;
    for(const id of mem) if(stampAt[id]){ stampIdx = stampAt[id]; break; }
    if(!area && mem.length > MINGLE_ENUM_MAX && groupComplete(find(mem[0]), mem)){   // v167: a finished piece: its own shape, any size
      const k = groupShapeKey(mem), size = mem.length;
      const ok = size >= lo && size <= hi && (!stampIdx || stampList[stampIdx - 1].key === k) && (!mBank || mBank.some(s => s.key === k));
      return ok ? mkDom([{ k, size }], 1, 0) : mkDom([], 1, 0);
    }
    if(stampIdx){                               // a stamp: the piece is exactly that shape
      const sp = stampList[stampIdx - 1];
      return sp.size < lo || sp.size > hi ? mkDom([], 1, 0) : mkDom([{ k: area ? sp.size : sp.key, size: sp.size }], 1, 0);
    }
    if(mBank){
      const list = mem.length === 1 ? mBank : mFit(mem, mBank), items = [], seen = new Set();
      for(const s of list){
        if(s.size < lo || s.size > hi) continue;
        const k = area ? s.size : s.key;
        if(seen.has(k)) continue;
        seen.add(k); items.push({ k, size: s.size });
      }
      return mkDom(items, 1, 0);
    }
    if(area) return mkDom([], Math.max(lo, ctx.sizeLo), hi);
    const items = [];
    for(let n = Math.max(lo, 1); n <= Math.min(hi, MINGLE_ENUM_MAX); n++){
      const list = mFreeList(n);
      for(const s of (mem.length === 1 ? list : mFit(mem, list))) items.push({ k: s.key, size: n });
    }
    return mkDom(items, Math.max(lo, MINGLE_ENUM_MAX + 1), hi);
  }

  // one mode (area or shape): tightens `need` / `capOf` of the groups and returns decided edges (with .again when groups merged),
  // or null when impossible (the tag is left in `why`)
  function mingleRound(mode, need, capOf){
    const T = mode === 'area' ? 'mingle-area' : 'mingle-shape', area = mode === 'area', U = mUniverse[mode];
    if(U.count === 0 && ctx.totalActive > 0){ why = T + '-none'; return null; }
    // one value only: two neighbouring pieces would always share it, so there is no wall anywhere
    if(U.single){
      for(const e of edges) if(e.state === 1){ why = T + '-single'; return null; }
      const out = [];
      for(const e of spots) if(e.state === 0){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: T + '-single' }); }
      return out;
    }
    const dom = new Map();
    for(const [rep, mem] of members){
      const d = mingleDomain(mode, mem, need.get(rep), capOf.get(rep));
      if(tsOn){                                                                // v106: the sizes already ruled out for this group
        const sm = setOfIds(mem);
        if(sm !== -1){
          for(const it of d.items) if(it.size <= TS_CAP && !(sm & (1 << it.size))){ if(!d.rm) d.rm = new Set(); d.rm.add(it.k); }
          if(area && d.wlo <= d.whi){ const top = Math.min(d.whi, TS_CAP); for(let z = d.wlo; z <= top; z++) if(!(sm & (1 << z))){ if(!d.ex) d.ex = new Set(); d.ex.add(z); } }
        }
      }
      if(domEmpty(d, area)){ why = T + '-none'; return null; }
      dom.set(rep, d);
    }
    if(area && opts.minglePocket !== false && !minglePocket(dom)) return null;          // v52
    const placeDec = (area && opts.minglePlace !== false) ? minglePlace(dom) : [];       // v52
    if(placeDec === null) return null;
    const wallPairs = [];
    for(const e of edges){ if(e.state !== 1) continue; const ra = find(e.a), rb = find(e.b); if(ra !== rb) wallPairs.push([ra, rb]); }
    // a piece pinned to one value takes that value away from every neighbour (across a wall); repeat until nothing changes
    for(let guard = 0, changed = true; changed && guard < 60; guard++){
      changed = false;
      for(const [ra, rb] of wallPairs) for(const [x, y] of [[ra, rb], [rb, ra]]){
        const p = domCount(dom.get(x), area);
        if(p.n !== 1) continue;
        const dy = dom.get(y);
        if(!domHas(dy, p.k, p.size, area)) continue;
        domRemove(dy, p.k, p.size, area); changed = true;
        if(domEmpty(dy, area)){ why = T + '-clash'; markAt(why, members.get(y)); return null; }
      }
    }
    // the surviving values bound the size of every group
    if(tsOn && !area) for(const [rep, d] of dom) if(d.rm) for(const k of d.rm) excludeShape(rep, k);      // v108: the shapes it took away
    if(tsOn) for(const [rep, d] of dom){                                       // v106: and their sizes are kept (only when a value was ruled out:
      if(!(d.rm && d.rm.size) && !(d.ex && d.ex.size)) continue;               //  otherwise the list says no more than the range, and this runs deep in the searches)
      let m = 0;
      for(const it of d.items) if(!(d.rm && d.rm.has(it.k))) m |= tsBit(it.size);
      if(d.wlo <= d.whi){
        let wm = tsRange(Math.max(d.wlo, 0), d.whi);
        if(area && d.ex) for(const z of d.ex) if(z <= TS_CAP) wm &= ~(1 << z);
        m |= wm;
      }
      keepOnly(rep, m);
    }
    for(const [rep, d] of dom){
      const b = domBounds(d, area);
      // only what Mingle adds: the Minimum rule alone is not written back (it would make every single tile 'need' neighbours: slow, and the search already covers it)
      if(b.lo > Math.max(need.get(rep), ctx.sizeLo)) need.set(rep, b.lo);
      if(b.hi < capOf.get(rep)) capOf.set(rep, b.hi);
    }
    const decisions = [];
    // exactly two values: pieces alternate along walls
    if(U.count === 2){
      const adj = new Map(), comp = new Map(), col = new Map();
      for(const [a, b] of wallPairs){
        if(!adj.has(a)) adj.set(a, []); adj.get(a).push(b);
        if(!adj.has(b)) adj.set(b, []); adj.get(b).push(a);
      }
      let nc = 0;
      for(const start of adj.keys()){
        if(comp.has(start)) continue;
        comp.set(start, nc); col.set(start, 0);
        const queue = [start];
        for(let qi = 0; qi < queue.length; qi++){
          const cur = queue[qi];
          for(const nb of adj.get(cur)){
            if(!comp.has(nb)){ comp.set(nb, nc); col.set(nb, 1 - col.get(cur)); queue.push(nb); }
            else if(col.get(nb) === col.get(cur)){ why = T + '-parity'; return null; }        // an odd loop of neighbours
          }
        }
        nc++;
      }
      for(const e of spots){
        if(e.state !== 0) continue;
        const ra = find(e.a), rb = find(e.b);
        if(ra === rb || !comp.has(ra) || comp.get(ra) !== comp.get(rb)) continue;
        decisions.push({ e, value: col.get(ra) === col.get(rb) ? 'same' : 'wall', rule: T + '-parity' });
      }
    }
    // open spots between two groups: both pinned to the same value => link; no value in common => wall
    if(decisions.length === 0){
      for(const e of spots){
        if(e.state !== 0) continue;
        const ra = find(e.a), rb = find(e.b);
        if(ra === rb) continue;
        const da = dom.get(ra), db = dom.get(rb), pa = domCount(da, area), pb = domCount(db, area);
        if(pa.n === 1 && pb.n === 1 && pa.k === pb.k) decisions.push({ e, value: 'same', rule: T + '-link' });
        else if(!domIntersects(da, db, area)) decisions.push({ e, value: 'wall', rule: T + '-merge' });
      }
    }
    for(const d of placeDec) decisions.push(d);                                         // v52
    const out = [];
    const apply = d => { if(d.e.state !== 0) return; if(d.value === 'same'){ d.e.state = 2; union(d.e.a, d.e.b); } else d.e.state = 1; out.push(d); };
    for(const d of decisions) apply(d);
    if(out.length > 0) return out;
    // exactly two values: no corner where three walls meet (three pieces that all touch each other need three values)
    if(U.count === 2 && !(heteroAlias && area)){              // v145: not for Heterogeneous (two sizes = two pieces at most: covered)
      for(const id of activeIds){
        const c = id % w, r = (id - c) / w;
        if(c + 1 >= w || r + 1 >= h || !ctx.isActive(c + 1, r) || !ctx.isActive(c, r + 1) || !ctx.isActive(c + 1, r + 1)) continue;
        const es = [edgeBetween(c, r, c + 1, r), edgeBetween(c, r + 1, c + 1, r + 1), edgeBetween(c, r, c, r + 1), edgeBetween(c + 1, r, c + 1, r + 1)];
        const open = [], baseWalls = es.filter(e => e.state === 1).length;
        es.forEach((e, i) => { if(e.state === 0) open.push(i); });
        const valid = [];                                          // each valid completion: bit j = open[j] is a wall
        for(let m = 0; m < (1 << open.length); m++){
          let walls = baseWalls;
          for(let j = 0; j < open.length; j++) if(m & (1 << j)) walls++;
          if(walls !== 3) valid.push(m);
        }
        if(valid.length === 0){ why = T + '-corner'; return null; }
        for(let j = 0; j < open.length; j++){
          const first = valid[0] & (1 << j);
          if(valid.every(m => (m & (1 << j)) === first)) apply({ e: es[open[j]], value: first ? 'wall' : 'same', rule: T + '-corner' });
        }
        if(out.length > 0) return out;
      }
    }
    return out;
  }
  // v52: mingle-area-pocket (see patch_core52.py). Tightens the area domains in place; false = some group has no size left
  let mpEdges = null, pkComp = null, pkQueue = null, pkSeen = null, pkStamp = 0;
  function minglePocket(dom){
    if(!mpEdges){ mpEdges = new Map(); for(const id of activeIds) mpEdges.set(id, []); for(const e of edges){ mpEdges.get(e.a).push(e); mpEdges.get(e.b).push(e); } }
    if(!pkComp){ pkComp = new Int32Array(N); pkQueue = new Int32Array(N); pkSeen = new Int32Array(N); }
    // pinned groups -> size (0 = not pinned); a tile of a pinned group is a wall for the flood
    const pinOf = new Map(); let anyPin = false;
    for(const [rep, d] of dom){ const p = domCount(d, true); if(p.n === 1){ pinOf.set(rep, p.size); anyPin = true; } }
    if(!anyPin) return true;
    pkComp.fill(-1);
    for(const s0 of activeIds){
      if(pkComp[s0] >= 0 || pinOf.has(find(s0))) continue;
      // flood the tiles of non-pinned groups through edges that are not walls
      let qh = 0, qt = 0, size = 0; const vals = [];
      pkQueue[qt++] = s0; pkComp[s0] = s0; const stamp = ++pkStamp;
      while(qh < qt){
        const u = pkQueue[qh++]; size++;
        for(const e of mpEdges.get(u)){
          if(e.state === 1) continue;
          const o = e.a === u ? e.b : e.a;
          if(pkComp[o] >= 0) continue;
          const v = pinOf.get(find(o));
          if(v !== undefined){ if(pkSeen[o] !== stamp){ pkSeen[o] = stamp; if(vals.indexOf(v) < 0) vals.push(v); } continue; }
          pkComp[o] = s0; pkQueue[qt++] = o;
        }
      }
      // the groups of this pocket: their size is <= size, or one of vals
      for(let i = 0; i < qt; i++){
        const r = find(pkQueue[i]);
        const d = dom.get(r);
        if(d.pk === stamp) continue; d.pk = stamp;                       // once per group and pocket
        const b = domBounds(d, true);
        if(size >= b.hi) continue;                                 // the pocket alone can hold every size still possible
        for(const it of d.items){ if(d.rm && d.rm.has(it.k)) continue; if(it.size > size && vals.indexOf(it.size) < 0) domRemove(d, it.k, it.size, true); }
        if(d.wlo <= d.whi){                                        // the run of sizes: cut its top down to the largest size still allowed, exclude the gaps below
          let top = size; for(const v of vals) if(v > top && v <= d.whi) top = v;
          if(top < d.whi) d.whi = top;
          for(let x = Math.max(d.wlo, size + 1); x < d.whi; x++){ if(vals.indexOf(x) < 0 && !(d.ex && d.ex.has(x))) domRemove(d, x, x, true); }
        }
        if(domEmpty(d, true)){ why = 'mingle-area-pocket'; return false; }
      }
    }
    return true;
  }
  // v52: mingle-area-place (see patch_core52.py). Tightens the area domains in place; returns edge decisions, or null = impossible
  function minglePlace(dom){
    const SMAX = opts.minglePlaceMax != null ? +opts.minglePlaceMax : 6, LIMIT = 4000;
    if(!mpEdges){ mpEdges = new Map(); for(const id of activeIds) mpEdges.set(id, []); for(const e of edges){ mpEdges.get(e.a).push(e); mpEdges.get(e.b).push(e); } }
    // flat views for this call: group of every tile, pinned size of every group, neighbouring groups (across edges that are not walls)
    const rp = new Int32Array(N), pin = new Int32Array(N), sz = new Int32Array(N);
    for(const id of activeIds) rp[id] = find(id);
    for(const [rep, mem] of members){ sz[rep] = mem.length; const p = domCount(dom.get(rep), true); if(p.n === 1) pin[rep] = p.size; }
    const nbList = new Map();
    const nbOf = rep => {
      let o = nbList.get(rep); if(o) return o;
      o = [];
      for(const id of members.get(rep)) for(const e of mpEdges.get(id)){ if(e.state === 1) continue; const q = rp[e.a === id ? e.b : e.a]; if(q !== rep && o.indexOf(q) < 0) o.push(q); }
      nbList.set(rep, o); return o;
    };
    const allowCache = new Map();
    const allows = (q, s) => { let v = allowCache.get(q); if(v === undefined){ v = domHas(dom.get(q), s, s, true); allowCache.set(q, v); } return v; };
    const inSet = new Uint8Array(N), marked = new Uint8Array(N), stampA = new Int32Array(N), cntAll = new Int32Array(N), cntAdj = new Int32Array(N), seenAny = new Uint8Array(N);
    let stampN = 0;
    const out = [];
    for(const [start, smem] of members){
      const s = pin[start];
      if(!s || s > SMAX || smem.length >= s) continue;
      allowCache.clear();
      const setList = [start]; inSet[start] = 1; marked[start] = 1;
      const touched = [start];                                     // every rep whose flags this group used (reset at the end)
      const startNb = [];
      for(const id of smem) for(const e of mpEdges.get(id)){ if(e.state !== 0) continue; const q = rp[e.a === id ? e.b : e.a]; if(q !== start && startNb.indexOf(q) < 0) startNb.push(q); }
      let valid = 0, n = 0, over = false, done = false, nAllIn = 0, nAllAdj = 0;
      const adjNow = [];
      const leaf = () => {
        stampN++; adjNow.length = 0;
        for(const rep of setList) for(const id of members.get(rep)) for(const e of mpEdges.get(id)){
          const q = rp[e.a === id ? e.b : e.a];
          if(inSet[q]){ if(e.state === 1) return; continue; }            // a wall inside the piece
          if(pin[q] === s) return;                                        // touches another piece of the same size
          if(stampA[q] !== stampN){ stampA[q] = stampN; adjNow.push(q); }
        }
        valid++;
        for(const r of setList){ if(!seenAny[r]){ seenAny[r] = 1; touched.push(r); } cntAll[r]++; }
        for(const q of adjNow){ if(cntAdj[q] === 0) touched.push(q); cntAdj[q]++; }
        // still something to learn? a group in every piece so far, a group next to every piece, or an unused open neighbour of `start`
        nAllIn = 0; for(const r of setList) if(r !== start && cntAll[r] === valid) nAllIn++;
        nAllAdj = 0; for(const q of adjNow) if(cntAdj[q] === valid) nAllAdj++;
        if(nAllIn === 0 && nAllAdj === 0){ let all = true; for(const q of startNb) if(!seenAny[q]){ all = false; break; } if(all) done = true; }
      };
      const rec = (size, untried) => {
        while(untried.length){
          if(++n > LIMIT){ over = true; return; }
          const u = untried.pop(), ns = size + sz[u];
          if(ns > s) continue;
          let forced = 0;                                                 // other size-s groups next to u must come along
          for(const q of nbOf(u)) if(!inSet[q] && pin[q] === s) forced += sz[q];
          if(ns + forced > s) continue;
          inSet[u] = 1; setList.push(u);
          if(ns === s) leaf();
          else {
            const added = [];
            for(const q of nbOf(u)) if(!marked[q] && allows(q, s)){ marked[q] = 1; added.push(q); touched.push(q); }
            rec(ns, untried.concat(added));
            for(const q of added) marked[q] = 0;
          }
          inSet[u] = 0; setList.pop();
          if(over || done) return;
        }
      };
      const first = [];
      for(const q of nbOf(start)) if(!marked[q] && allows(q, s)){ marked[q] = 1; first.push(q); touched.push(q); }
      rec(smem.length, first);
      // results (only when the list of pieces is complete or the early stop says nothing more can be learnt)
      let fail = false;
      if(!over){
        if(valid === 0) fail = true;
        else {
          for(const q of touched){
            if(cntAdj[q] !== valid || seenAny[q]) continue;                // next to every piece and in none
            const d = dom.get(q);
            if(stampA[q] === -1) continue; stampA[q] = -1;                 // once
            if(domHas(d, s, s, true)){ domRemove(d, s, s, true); if(domEmpty(d, true)) fail = true; }
          }
          if(!done) for(const id of smem) for(const e of mpEdges.get(id)){
            if(e.state !== 0) continue;
            const q = rp[e.a === id ? e.b : e.a];
            if(q === start) continue;
            if(seenAny[q] && cntAll[q] === valid) out.push({ e, value: 'same', rule: 'mingle-area-place' });
            else if(!seenAny[q]) out.push({ e, value: 'wall', rule: 'mingle-area-place' });
          }
        }
      }
      for(const q of touched){ inSet[q] = 0; marked[q] = 0; cntAll[q] = 0; cntAdj[q] = 0; seenAny[q] = 0; stampA[q] = 0; }
      stampN = 0;
      if(fail){ why = 'mingle-area-place'; markAt(why, smem); return null; }
    }
    return out;
  }
  // both modes; the first one that decides something returns (the caller runs propagation again)
  function mingleStep(need, capOf){
    for(const mode of mingleModes){
      const r = mingleRound(mode, need, capOf);
      if(r === null) return null;
      if(r.length > 0) return r;
    }
    return [];
  }

  // ============================================================================================================
  // v25: facts about MATCH (every piece has the SAME shape) and MISMATCH (every piece has a DIFFERENT shape)
  // Same contract as v23 / v24: everything here holds in EVERY valid tiling, so it can only decide edges, never lose a solution.
  // Match
  //   match-size     one common size s: it divides the tile count, fits the size limits / bank / area numbers / stamp / rose piece count
  //                  (no size left = impossible). While solving: s >= the biggest group, every region closed in by walls holds a multiple
  //                  of s tiles, and EVERY group's need / cap collapse into the range of s (so one size left = every piece has exactly it)
  //   match-fit      one shape must fit EVERY group of tiles that is already together: the shape list is the intersection of what each
  //                  group fits (a stamp pins the shape for all pieces). It is fed back into pieceInfo: two groups that no common shape can
  //                  hold are separated by a wall, a group no shape fits is impossible
  //   match-region   a region closed in by walls with exactly s tiles is one piece
  //   match-place    only one shape left: every group still needs a place for it (like a stamp for each group)
  // Mismatch
  //   mismatch-count  more pieces than different shapes (bank / free polyomino counts / Boxy rectangles) = impossible; sizes that appear in no
  //                   cover of the board by distinct shapes are removed
  //   mismatch-stamp  two stamps of the same shape can only be one piece (two pieces would share the shape)
  //   mismatch-link   two groups pinned to the same shape (e.g. both the one 1- or 2-tile shape) are one piece
  //   mismatch-clash  a group pinned to a shape takes it away from every group known to be a DIFFERENT piece (wall / forbidden pair);
  //                   no shape left = impossible
  //   mismatch-place  a group pinned to one shape must still have a place for it
  // Both: match-mismatch   at most one piece, so the whole board is one piece
  // ============================================================================================================
  const ruleMatch = !!ctx.matchRule, ruleMismatch = !!ctx.mismatchRule, bothRules = ruleMatch && ruleMismatch;
  const facts25 = (ruleMatch || ruleMismatch) ? gatherFacts(ctx, w, h) : null;
  let staticWhy = '';                                   // set when the grid alone already rules the puzzle out
  let mmQ = null;                                       // v62: Mismatch, at most mmQ[k] pieces of k tiles
  // v82: match-compass (see patch_core82.py); v83: match-anchor, palisades and area numbers too (see patch_core83.py).
  // Returns Map(size -> Map(canonical key -> cells) | null = no information), or null.
  function matchCompassShapes(sizes){
    const act = (x, y) => x >= 0 && y >= 0 && x < w && y < h && ctx.isActive(x, y);
    const fixedWall = new Set();
    for(const se of (specialEdges || [])){ const a2 = cid(se.c1, se.r1), b2 = cid(se.c2, se.r2); fixedWall.add(a2 * N + b2); fixedWall.add(b2 * N + a2); }
    for(const id of activeIds){ const x = id % w, y = (id - x) / w;
      if(act(x + 1, y) && !ctx.edgeAllowed(x, y, x + 1, y)){ const o = cid(x + 1, y); fixedWall.add(id * N + o); fixedWall.add(o * N + id); }
      if(act(x, y + 1) && !ctx.edgeAllowed(x, y, x, y + 1)){ const o = cid(x, y + 1); fixedWall.add(id * N + o); fixedWall.add(o * N + id); } }
    const nbrs = [];
    for(let id = 0; id < N; id++){ const x = id % w, y = (id - x) / w, out = [];
      if(act(x, y)) for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const X = x + dx, Y = y + dy; if(act(X, Y)){ const o = cid(X, Y); if(!fixedWall.has(id * N + o)) out.push(o); } }
      nbrs.push(out); }
    // clue tiles: kind 0 compass { cp }, 1 palisade { pt }, 2 area number { a }
    const clueAt = new Array(N).fill(null), anchors = [];
    if(ctx.compasses) for(const [key, cp] of ctx.compasses){ const [x, y] = key.split(',').map(Number); if(!act(x, y)) continue;
      const c = { kind: 0, x, y, id: cid(x, y), cp, rank: 0 }; clueAt[c.id] = [c]; anchors.push(c); }
    const useMore = opts.matchAnchors !== false;
    if(useMore && ctx.palisades) for(const [key, pt] of ctx.palisades){ const [x, y] = key.split(',').map(Number); if(!act(x, y)) continue;
      const c = { kind: 1, x, y, id: cid(x, y), pt, rank: (pt === '0' || pt === '4') ? 1 : pt === '3' ? 2 : pt === '1' ? 3 : 4 };
      (clueAt[c.id] || (clueAt[c.id] = [])).push(c); anchors.push(c); }
    if(useMore) for(const id of activeIds){ const x = id % w, y = (id - x) / w, a = ctx.requiredAreaAt(x, y); if(a == null) continue;
      const c = { kind: 2, x, y, id, a, rank: 5 }; (clueAt[id] || (clueAt[id] = [])).push(c); anchors.push(c); }
    if(!anchors.length) return null;
    anchors.sort((p, q) => p.rank - q.rank);
    const budget = opts.matchCompNodes != null ? +opts.matchCompNodes : 300000;
    const deadline = nowMs() + (opts.matchCompMs != null ? +opts.matchCompMs : 3000);
    const maxS = opts.matchCompMax != null ? +opts.matchCompMax : 16;
    const codeKey = cur => {                                                    // the free shape of a tile set: smallest code list over 8 turns
      let best = null; const n = cur.length, buf = new Array(n);
      for(let t = 0; t < 8; t++){
        let mx = Infinity, my = Infinity;
        for(let i = 0; i < n; i++){ const x0 = cur[i] % w, y0 = (cur[i] - x0) / w; let a = t & 1 ? -x0 : x0, b = y0; if(t & 2) b = -b; if(t & 4){ const s2 = a; a = b; b = s2; } if(a < mx) mx = a; if(b < my) my = b; }
        for(let i = 0; i < n; i++){ const x0 = cur[i] % w, y0 = (cur[i] - x0) / w; let a = t & 1 ? -x0 : x0, b = y0; if(t & 2) b = -b; if(t & 4){ const s2 = a; a = b; b = s2; } buf[i] = (b - my) * 64 + (a - mx); }
        const arr = buf.slice().sort((p, q) => p - q);
        if(best === null) best = arr; else for(let i = 0; i < n; i++){ if(arr[i] !== best[i]){ if(arr[i] < best[i]) best = arr; break; } }
      }
      return best.join(',');
    };
    const inSet = new Uint8Array(N);
    // is the tile set `cur` (marked in inSet) still a possible piece of s tiles? full: every count exact / every palisade checked
    const clueOk = (cur, s, full) => {
      const rem = s - cur.length;
      for(const id of cur){ const cl = clueAt[id]; if(!cl) continue;
        for(const K of cl){
          if(K.kind === 2){ if(K.a !== s) return false; continue; }
          if(K.kind === 1){ if(!full) continue;
            const x = K.x, y = K.y, sd = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => (act(x + dx, y + dy) && inSet[cid(x + dx, y + dy)]) ? 0 : 1);
            const n = sd[0] + sd[1] + sd[2] + sd[3], pt = K.pt;
            const ok = pt === '0' ? n === 0 : pt === '1' ? n === 1 : pt === '3' ? n === 3 : pt === '4' ? n === 4
                     : pt === '2c' ? (n === 2 && sd[0] + sd[2] === 1) : (n === 2 && (sd[0] + sd[2] === 2 || sd[1] + sd[3] === 2));
            if(!ok) return false; continue; }
          let n = 0, so = 0, e = 0, ww = 0;
          for(const t of cur){ const tx = t % w, ty = (t - tx) / w; if(ty < K.y) n++; else if(ty > K.y) so++; if(tx < K.x) ww++; else if(tx > K.x) e++; }
          const cp = K.cp;
          if(cp.n != null && (n > cp.n || n + rem < cp.n)) return false;
          if(cp.s != null && (so > cp.s || so + rem < cp.s)) return false;
          if(cp.e != null && (e > cp.e || e + rem < cp.e)) return false;
          if(cp.w != null && (ww > cp.w || ww + rem < cp.w)) return false;
        } }
      if(full && fixedWall.size) for(const id of cur){ const x = id % w, y = (id - x) / w;
        if(x + 1 < w && inSet[id + 1] && fixedWall.has(id * N + id + 1)) return false;
        if(y + 1 < h && inSet[id + w] && fixedWall.has(id * N + id + w)) return false; }
      return true;
    };
    const orientsOf = cells => { const out = [], ks = new Set();
      for(let t = 0; t < 8; t++){ const m = cells.map(([x, y]) => { let a = t & 1 ? -x : x, b = y; if(t & 2) b = -b; if(t & 4){ const s2 = a; a = b; b = s2; } return [a, b]; });
        const mx = Math.min(...m.map(q => q[0])), my = Math.min(...m.map(q => q[1])); const nm = m.map(([x, y]) => [x - mx, y - my]);
        const k = nm.map(q => q[0] * 64 + q[1]).sort((p, q) => p - q).join(','); if(!ks.has(k)){ ks.add(k); out.push(nm); } }
      return out; };
    const placeable = (cells, A, s) => {                                         // can this shape be a valid piece holding anchor A?
      for(const o of orientsOf(cells)) for(const [ax, ay] of o){
        const dx = A.x - ax, dy = A.y - ay, cur = []; let ok = true;
        for(const [x, y] of o){ const X = x + dx, Y = y + dy; if(!act(X, Y)){ ok = false; break; } cur.push(cid(X, Y)); }
        if(!ok) continue;
        for(const id of cur) inSet[id] = 1;
        ok = clueOk(cur, s, true);
        for(const id of cur) inSet[id] = 0;
        if(ok) return true;
      }
      return false;
    };
    const out = new Map();
    for(const s of sizes){
      if(s > maxS || nowMs() > deadline){ out.set(s, null); continue; }
      let common = null;                                                        // code key -> cells
      for(const A of anchors){
        if(common !== null){                                                    // later anchors: place the shapes left
          for(const [k, cells] of [...common]) if(!placeable(cells, A, s)) common.delete(k);
          if(common.size === 0) break;
          continue;
        }
        const shapes = new Map(), cur = [A.id], seen = new Uint8Array(N);
        let nodes = 0, over = false;
        const rec = untried => {
          if(over) return;
          if(++nodes > budget || ((nodes & 1023) === 0 && nowMs() > deadline)){ over = true; return; }
          if(cur.length === s){ if(clueOk(cur, s, true)){ const k = codeKey(cur); if(!shapes.has(k)) shapes.set(k, cur.map(id => [id % w, (id - id % w) / w])); } return; }
          for(let i = 0; i < untried.length; i++){
            const u = untried[i], nu = untried.slice(i + 1), added = [];
            for(const o of nbrs[u]) if(!seen[o]){ seen[o] = 1; added.push(o); nu.push(o); }
            cur.push(u); inSet[u] = 1;
            if(clueOk(cur, s, false)) rec(nu);
            cur.pop(); inSet[u] = 0;
            for(const o of added) seen[o] = 0;
            if(over) return;
          }
        };
        seen[A.id] = 1; inSet[A.id] = 1;
        const n0 = nbrs[A.id].slice(); for(const o of n0) seen[o] = 1;
        if(clueOk(cur, s, false)) rec(n0);
        inSet[A.id] = 0;
        if(over) continue;                                                      // no information from this anchor: list the next one
        common = shapes;
        if(common.size === 0) break;
      }
      if(common === null){ out.set(s, null); continue; }
      const m = new Map();
      for(const cells of common.values()){ const nc = normalizeCells(cells); m.set(canonicalShapeKey(nc), nc); }
      out.set(s, m);
    }
    return out;
  }
  let matchS0 = null;                                   // the sizes Match leaves
  let matchRestrict = null;                             // v43: inside a Match size case, [d]
  let matchCompShapes = null;                           // v82: size -> allowed shapes (Map key -> cells) | null
  if(ruleMatch){
    sizeWhy = 'match-size';
    matchS0 = matchSizeCandidates(ctx, facts25);
    if(opts.matchCompass !== false && ctx.compasses && ctx.compasses.size && ctx.activeRows){                     // v69b
      let lo = 1, hi = Infinity; const R = ctx.activeRows, C = ctx.activeCols;
      for(const [key, cp] of ctx.compasses){
        const [x, y] = key.split(',').map(Number); if(!ctx.isActive(x, y)) continue;
        lo = Math.max(lo, compassMinSize(cp));
        hi = Math.min(hi, compassMaxAt(x, y, cp));                                // v136: the shared maximum
      }
      matchS0 = matchS0.filter(z => z >= lo && z <= hi);
    }
    let compCut = false;
    if(opts.matchCompShapes !== false && matchS0.length && ((ctx.compasses && ctx.compasses.size) || (opts.matchAnchors !== false && ((ctx.palisades && ctx.palisades.size) || activeIds.some(id => ctx.requiredAreaAt(id % w, (id - id % w) / w) != null))))){                          // v82
      matchCompShapes = matchCompassShapes(matchS0);
      if(matchCompShapes){ const n0 = matchS0.length; matchS0 = matchS0.filter(z => { const m = matchCompShapes.get(z); return !m || m.size > 0; }); compCut = matchS0.length < n0; }
    }
    if(matchS0.length === 0) staticWhy = compCut ? 'match-compass' : (facts25.stampKeys.size > 1) ? 'match-fit' : 'match-size';
  } else if(ruleMismatch){
    sizeWhy = 'mismatch-count';
    const mi = mismatchSizeInfo(ctx, w, h, facts25);
    if(!mi.ok) staticWhy = 'mismatch-count'; else if(mi.sizes) sizeSet = mi.sizes;
    if(mi.ok && mi.q) mmQ = mi.q;                                                  // v62
  }
  // v73a: Boxy + Mismatch: only the rectangles that can be placed somewhere count; all of them together = the board -> each is used once
  let boxAll = null;
  if(ruleMismatch && !ruleMatch && ctx.boxyRule && !ctx.useBank && !staticWhy && opts.boxShapes !== false){
    const T = activeIds.length, lo = Math.max(ctx.sizeLo, 1), hi = Math.min(ctx.sizeHi, T), rects = [];
    const fits = (W, H) => {
      for(let y0 = 0; y0 + H <= h; y0++) for(let x0 = 0; x0 + W <= w; x0++){
        let ok = true;
        for(let y = y0; y < y0 + H && ok; y++) for(let x = x0; x < x0 + W; x++){
          if(!ctx.isActive(x, y) || (x + 1 < x0 + W && !ctx.edgeAllowed(x, y, x + 1, y)) || (y + 1 < y0 + H && !ctx.edgeAllowed(x, y, x, y + 1))){ ok = false; break; }
        }
        if(ok) return true;
      }
      return false;
    };
    for(let a = 1; a <= Math.max(w, h); a++) for(let b = a; a * b <= hi; b++){
      if(a * b < lo || (sizeSet && !sizeSet.includes(a * b))) continue;
      if(fits(a, b) || (a !== b && fits(b, a))) rects.push({ a, b, area: a * b, key: a + 'x' + b });
    }
    const qf = new Map(); let sum = 0;
    for(const R of rects){ qf.set(R.area, (qf.get(R.area) || 0) + 1); sum += R.area; }
    if(sum < T) staticWhy = 'mismatch-count';
    else {
      const sz = [...qf.keys()].sort((p, q) => p - q);
      sizeSet = sizeSet ? sizeSet.filter(s => qf.has(s)) : sz;
      if(mmQ) for(let k = 0; k < mmQ.length; k++) if(mmQ[k]) mmQ[k] = Math.min(mmQ[k], qf.get(k) || 0);
      if(sum === T && opts.boxAll !== false) boxAll = rects;
    }
  }
  if(bothRules && !staticWhy){ const T1 = facts25.T; if(T1 < ctx.sizeLo || T1 > ctx.sizeHi) staticWhy = 'match-mismatch'; }
  let mmWhy = 'mismatch-count';                                                    // v104: the caps of the count pass, for every rule
  if(ctx.pieceMult && opts.pieceCount !== false){
    const mh = ctx.pieceMult.mhi, T0 = activeIds.length;
    let useful = false;
    for(let k = 1; k < mh.length; k++) if(mh[k] < Math.floor(T0 / k) && !(mmQ && mmQ[k] != null && mmQ[k] <= mh[k])) useful = true;
    if(useful){
      if(!mmQ){ mmQ = new Array(mh.length).fill(undefined); mmWhy = 'piece-count'; }
      for(let k = 1; k < mh.length; k++){ const c = mh[k] < Math.floor(T0 / k) ? mh[k] : undefined; if(c !== undefined) mmQ[k] = mmQ[k] == null ? c : Math.min(mmQ[k], c); }
    }
  }

  // open tiles grouped by the walls decided so far: [[ids]]
  function openRegions(){
    const comp = new Int32Array(N).fill(-1), out = [];
    for(const start of activeIds){
      if(comp[start] >= 0) continue;
      const tiles = [start]; comp[start] = start;
      for(let qi = 0; qi < tiles.length; qi++) for(const { e, o } of adjE[tiles[qi]]){ if(e.state === 1 || comp[o] >= 0) continue; comp[o] = start; tiles.push(o); }
      out.push(tiles);
    }
    return out;
  }
  // the group has no open edge to another group left
  // v52: gd-complete (see patch_core52.py)
  const gdAll = [];
  for(const se of (specialEdges || [])){
    if((se.kind !== 'gemini' && se.kind !== 'delta') || !ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    gdAll.push({ a: cid(se.c1, se.r1), b: cid(se.c2, se.r2), gem: se.kind === 'gemini' });
  }
  // v53d: gd-clash. Gemini wall a|b and delta wall c|d: if a side of one is in the piece of a side of the other, the two remaining sides are
  // different pieces (else the same two pieces would need the same shape and another shape). Both pairs already together = impossible.
  // Example 0850: (0,3)|(1,3) delta above (0,4)|(1,4) gemini: (0,3) and (0,4) in one piece => (1,3) and (1,4) are not.
  const gdPairs = [];
  if(opts.gdClash !== false) for(const g of gdAll) if(g.gem) for(const d of gdAll) if(!d.gem) gdPairs.push([g, d]);
  function gdClashStep(dmap){
    let added = false;
    for(const [g, d] of gdPairs){
      for(const [x, y, u, v] of [[g.a, d.a, g.b, d.b], [g.a, d.b, g.b, d.a], [g.b, d.a, g.a, d.b], [g.b, d.b, g.a, d.a]]){
        if(find(x) !== find(y)) continue;
        const ru = find(u), rv = find(v);
        if(ru === rv){ why = 'gd-clash'; return null; }
        const dm = dmap.get(ru);
        if(dm && dm.has(rv)) continue;
        forbidden.push([u, v, 'gd-clash']); added = true;
      }
    }
    const out = []; if(added) out.again = true;
    return out;
  }
  // v55: diff-clash (see build/patch_core55.py). Exact size differences: diff N walls, and gemini walls as 0.
  const dcAll = [];
  for(const se of (specialEdges || [])){
    if(!ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    const v = se.kind === 'gemini' ? 0 : se.kind === 'diff' ? se.value : null;
    if(v == null) continue;
    dcAll.push({ a: cid(se.c1, se.r1), b: cid(se.c2, se.r2), v });
  }
  const dcPairs = [];
  if(opts.diffClash !== false) for(let i = 0; i < dcAll.length; i++) for(let j = i + 1; j < dcAll.length; j++) if(dcAll[i].v !== dcAll[j].v) dcPairs.push([dcAll[i], dcAll[j]]);
  function diffClashStep(dmap){
    let added = false;
    for(const [g, d] of dcPairs){
      for(const [x, y, u, v] of [[g.a, d.a, g.b, d.b], [g.a, d.b, g.b, d.a], [g.b, d.a, g.a, d.b], [g.b, d.b, g.a, d.a]]){
        if(x !== y && find(x) !== find(y)) continue;
        const ru = find(u), rv = find(v);
        if(ru === rv){ why = 'diff-clash'; return null; }
        const dm = dmap.get(ru);
        if(dm && dm.has(rv)) continue;
        forbidden.push([u, v, 'diff-clash']); added = true;
      }
    }
    const out = []; if(added) out.again = true;
    return out;
  }
  // ---- v56: diff-small (see build/patch_core56.py) ----
  const dsOn = opts.diffSmall !== false && !!ctx.mismatchRule && dcAll.some(d => d.v > 0);
  let dsPlans = null;                                    // per N: { walls: [{a,b}], shapes: [{size, pl: [[ids]], byTile: Map id -> [placement index]}] }
  function dsPrepare(){
    dsPlans = [];
    const edgeOf = new Map(); for(const e of edges) edgeOf.set(e.a < e.b ? e.a * N + e.b : e.b * N + e.a, e);
    dsEdgeOf = edgeOf;
    const Ns = [...new Set(dcAll.filter(d => d.v > 0).map(d => d.v))];
    for(const n of Ns){
      const lo = Math.max(1, ctx.sizeLo), smallMax = ctx.sizeHi - n;
      if(smallMax < lo) continue;
      { let cnt = 0; for(let k = lo; k <= smallMax; k++) cnt += k < FREE_POLY_COUNT.length ? FREE_POLY_COUNT[k] : Infinity;      // too many small shapes: skip BEFORE listing them
        if(cnt > (opts.diffSmallShapes || 8)) continue; }
      // free shapes of sizes lo..smallMax, all orientations
      const byKey = new Map();
      const grow = cells => {
        if(cells.length >= lo){
          const k = canonicalShapeKey(cells);
          const mx = Math.min(...cells.map(q => q[0])), my = Math.min(...cells.map(q => q[1]));
          const norm = cells.map(([x, y]) => [x - mx, y - my]).sort((p, q) => p[1] - q[1] || p[0] - q[0]);
          if(!byKey.has(k)) byKey.set(k, new Map());
          byKey.get(k).set(JSON.stringify(norm), norm);
        }
        if(cells.length === smallMax) return;
        for(const [x, y] of cells) for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){
          const q = [x + dx, y + dy]; if(cells.some(c => c[0] === q[0] && c[1] === q[1])) continue; grow(cells.concat([q]));
        }
      };
      grow([[0, 0]]);
      if(byKey.size > (opts.diffSmallShapes || 8)) continue;
      const shapes = [];
      for(const ors of byKey.values()){
        const pl = [], byTile = new Map();
        for(const o of ors.values()) for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
          const ids = []; let ok = true;
          for(const [x, y] of o){ const X = x + c, Y = y + r; if(X >= w || Y >= h || !ctx.isActive(X, Y)){ ok = false; break; } ids.push(cid(X, Y)); }
          if(!ok) continue;
          for(let i = 0; i < ids.length && ok; i++) for(let j = i + 1; j < ids.length; j++){
            const a = ids[i], b = ids[j], ax = a % w, bx = b % w;
            if(Math.abs(ax - bx) + Math.abs((a - ax) / w - (b - bx) / w) !== 1) continue;
            if(!edgeOf.has(a < b ? a * N + b : b * N + a)){ ok = false; break; }      // a fixed wall inside
          }
          if(!ok) continue;
          const k = pl.length; pl.push(ids);
          for(const id of ids){ if(!byTile.has(id)) byTile.set(id, []); byTile.get(id).push(k); }
        }
        shapes.push({ size: ors.values().next().value.length, pl, byTile });
      }
      dsPlans.push({ n, walls: dcAll.filter(d => d.v === n), shapes });
    }
  }
  let dsEdgeOf = null;
  function diffSmallStep(dmap){
    if(dsPlans === null) dsPrepare();
    const out = [];
    for(const P of dsPlans){
      const S = P.shapes, inP = new Int32Array(N).fill(-1);          // tile -> index of the placed piece holding it
      const placed = [];                                             // [{ ids, size }]
      const okCache = S.map(s => new Int8Array(s.pl.length));       // 0 unknown, 1 ok, 2 bad
      const valid = (si, k) => {
        const c = okCache[si][k]; if(c) return c === 1;
        const ids = S[si].pl[k], mine = new Set(ids); let ok = true;
        for(const id of ids){                                        // whole groups, no wall inside, no link out
          const rep = find(id);
          for(const t of members.get(rep)) if(!mine.has(t)){ ok = false; break; }
          if(!ok) break;
          for(const { e, o } of adjE[id]){ if(mine.has(o)){ if(e.state === 1){ ok = false; break; } } else if(e.state === 2){ ok = false; break; } }
          if(!ok) break;
        }
        if(ok){ const reps = [...new Set(ids.map(find))]; for(let i = 0; i < reps.length && ok; i++){ const dm = dmap.get(reps[i]); if(dm) for(let j = 0; j < reps.length; j++) if(j !== i && dm.has(reps[j])){ ok = false; break; } } }
        if(ok && pieceInfo(ids) === null) ok = false;
        okCache[si][k] = ok ? 1 : 2; return ok;
      };
      const interior = new Map(), border = new Map(); let ways = 0, nodes = 0, over = false;
      const budget = opts.diffSmallNodes || 200000;
      const record = () => {
        ways++;
        const seenI = new Set(), seenB = new Set();
        for(const p of placed) for(const id of p.ids) for(const { e, o } of adjE[id]){
          if(e.state !== 0) continue;
          if(inP[o] === inP[id]) seenI.add(e); else seenB.add(e);
        }
        for(const e of seenI) interior.set(e, (interior.get(e) || 0) + 1);
        for(const e of seenB) border.set(e, (border.get(e) || 0) + 1);
      };
      const rec = usedMask => {
        if(over) return;
        if(++nodes > budget){ over = true; return; }
        let wall = null;
        for(const d of P.walls) if(inP[d.a] < 0 && inP[d.b] < 0){ wall = d; break; }
        if(!wall){ record(); return; }
        for(let si = 0; si < S.length; si++){
          if(usedMask & (1 << si)) continue;
          const cand = new Set([...(S[si].byTile.get(wall.a) || []), ...(S[si].byTile.get(wall.b) || [])]);
          for(const k of cand){
            const ids = S[si].pl[k];
            if(ids.some(id => inP[id] >= 0) || !valid(si, k)) continue;
            const idx = placed.length;
            // two placed pieces across a difference / gemini wall must differ by its number
            let ok = true;
            for(const d of dcAll){
              const ia = ids.includes(d.a), ib = ids.includes(d.b);
              if(ia && ib){ ok = false; break; }
              const other = ia ? inP[d.b] : ib ? inP[d.a] : -1;
              if(other >= 0 && Math.abs(placed[other].size - ids.length) !== d.v){ ok = false; break; }
            }
            if(!ok) continue;
            for(const id of ids) inP[id] = idx;
            placed.push({ ids, size: ids.length });
            rec(usedMask | (1 << si));
            placed.pop(); for(const id of ids) inP[id] = -1;
            if(over) return;
          }
        }
      };
      rec(0);
      if(over) continue;
      if(ways === 0){ why = 'diff-small'; return null; }
      for(const [e, c] of interior) if(c === ways && e.state === 0){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'diff-small' }); }
      for(const [e, c] of border) if(c === ways && e.state === 0){ e.state = 1; out.push({ e, value: 'wall', rule: 'diff-small' }); }
      if(out.length) return out;
    }
    return out;
  }
  function gdCompleteStep(need, capOf){
    const keyOf = new Map(), doneOf = new Map();
    const key = rep => { let k = keyOf.get(rep); if(k === undefined){ k = groupShapeKey(members.get(rep)); keyOf.set(rep, k); } return k; };   // v126: cached
    const done = rep => { let d = doneOf.get(rep); if(d === undefined){ d = groupComplete(rep, members.get(rep)); doneOf.set(rep, d); } return d; };
    for(const ge of gdAll){
      const ra = find(ge.a), rb = find(ge.b);
      if(ra === rb) continue;
      for(const [x, y] of [[ra, rb], [rb, ra]]){
        if(!done(x)) continue;
        const nx = members.get(x).length, ny = members.get(y).length;
        if(ge.gem){
          if(ny > nx || (done(y) && (ny !== nx || key(y) !== key(x))) || (ny === nx && key(y) !== key(x))){ why = 'gemini-shape'; return false; }
          if(need.get(y) < nx) need.set(y, nx);
          if(capOf.get(y) > nx) capOf.set(y, nx);
          if(need.get(y) > capOf.get(y)){ why = 'gemini-shape'; return false; }
        } else if(ny === nx && key(y) === key(x)){
          if(done(y)){ why = 'delta-shape'; return false; }
          if(need.get(y) < nx + 1) need.set(y, nx + 1);
          if(need.get(y) > capOf.get(y)){ why = 'delta-shape'; return false; }
        }
      }
    }
    return true;
  }
  function groupComplete(rep, mem){
    for(const id of mem) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) !== rep) return false;
    return true;
  }

  // ---- Match + Mismatch: one piece only ----
  function bothStep(){
    const regs = openRegions();
    if(regs.length > 1){ why = 'match-mismatch'; return null; }         // walls (or a split board) already make two pieces
    const out = [];
    for(const e of spots) if(e.state === 0){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'match-mismatch' }); }
    return out;
  }

  // ---- Match: the common size and the common shape ----
  // the shape list to start from (static): a stamp pins it, else the bank, else every free shape if all possible sizes are small
  let matchBase = null;
  if(ruleMatch && !staticWhy){
    if(stampList.length > 0){
      const sp = stampList[0];
      matchBase = [{ key: sp.key, size: sp.size, orients: sp.shape.orients, rect: isRectangular(sp.shape.orients[0].cells) }]; matchBase.id = 'MS';
    } else if(mBank) matchBase = mBank;
    else if(matchS0[matchS0.length - 1] <= MINGLE_ENUM_MAX && !opts.noMatchEnum){
      matchBase = []; for(const n of matchS0) for(const s of mFreeList(n)) matchBase.push(s); matchBase.id = 'MF' + matchS0.join('_');
    }
    if(matchCompShapes){                                                         // v82: only the shapes every compass allows
      if(matchBase){
        const f = matchBase.filter(sh => { const m = matchCompShapes.get(sh.size); return !m || m.has(sh.key); });
        if(f.length !== matchBase.length){ f.id = matchBase.id + 'C'; matchBase = f; }
      } else if(matchS0.every(z => matchCompShapes.get(z)) && !opts.noMatchEnum){
        const f = [];
        for(const z of matchS0) for(const [key, nc] of matchCompShapes.get(z)){
          const rect = isRectangular(nc);
          if(mingleRectOk(rect) && !(banInfo && banInfo.keyBanned(key))) f.push({ key, size: z, orients: shapeOrientations(nc).map(orientEntry), rect });
        }
        f.id = 'MC' + matchS0.join('_'); matchBase = f;
      }
      if(matchBase && matchBase.length === 0) staticWhy = 'match-compass';
    }
  }
  const matchBase0 = matchBase;                         // v48: the static list (the shape split swaps `matchBase` for a while)
  const gidMap = new Map();
  const listId = list => { const k = list.map(s => s.key).join('#'); let g = gidMap.get(k); if(g === undefined){ g = gidMap.size; gidMap.set(k, g); } return 'G' + g; };
  // v48 match-pin: a group with exactly s tiles (s = the one size left) is a whole piece: its shape is every piece's shape
  const pinCache = new Map();
  function matchPinned(S){
    if(opts.matchPin === false || S.length !== 1 || S[0] < 2) return null;
    const s = S[0];
    for(const mem of members.values()){
      if(mem.length !== s) continue;
      const nc = normalizeCells(mem.map(id => { const x = id % w; return [x, (id - x) / w]; })), key = canonicalShapeKey(nc);
      let ent = pinCache.get(key);
      if(!ent){ ent = [{ key, size: s, orients: shapeOrientations(nc).map(orientEntry), rect: isRectangular(nc) }]; ent.id = 'P' + key; if(pinCache.size > 5000) pinCache.clear(); pinCache.set(key, ent); }
      return ent;
    }
    return null;
  }
  // called at the start of every propagation pass: sets sizeSet (sizes the common piece can still have) and matchList (shapes that fit every group)
  function matchPrepare(){
    let big = 0;
    for(const mem of members.values()) if(mem.length > big) big = mem.length;
    const regs = openRegions();
    let S = (matchRestrict || matchS0).filter(s => s >= big && regs.every(r => r.length % s === 0));
    if((tsOn || clueSizeOn) && opts.matchTileSizes !== false && S.length){    // v136: one common size, so every tile's range is everyone's (v137: + the clue table)
      let lo = 0, hi = 32767, set = -1;
      for(const id of activeIds){
        if(cLo[id] > lo) lo = cLo[id]; if(cHi[id] < hi) hi = cHi[id];
        if(tsOn){ if(tLo[id] > lo) lo = tLo[id]; if(tHi[id] < hi) hi = tHi[id]; set &= tSet[id]; }
      }
      S = S.filter(s => s >= lo && s <= hi && (set & tsBit(s)) !== 0);
    }
    if(S.length === 0){ why = 'match-size'; return false; }
    let list = null;
    const mBase = matchBase || matchPinned(S);
    if(mBase){
      let keys = null;                                  // shapes (by key) that fit every group with 2 or more tiles
      for(const mem of members.values()){
        if(mem.length < 2) continue;
        const fit = mFit(mem, mBase);
        if(keys === null) keys = new Set(fit.map(s => s.key));
        else { const ks = new Set(fit.map(s => s.key)); for(const k of keys) if(!ks.has(k)) keys.delete(k); }
        if(keys.size === 0) break;
      }
      list = mBase.filter(s => (keys === null || keys.has(s.key)) && S.includes(s.size));
      if(list.length === 0){ why = 'match-fit'; return false; }
      const sizes = new Set(list.map(s => s.size));
      S = S.filter(s => sizes.has(s));
      list.id = listId(list);
    }
    sizeSet = S; matchList = list;
    return true;
  }
  // after every group's need / cap are known: the common size lies between the biggest need and the smallest cap, and then
  // EVERY group has exactly that range
  // v139: a group with a rose that lacks a type needs the tiles of the shortest way to a rose of that type (see build/patch_core139.py)
  const rdDist = new Int32Array(N), rdQ = new Int32Array(N);
  function roseDistNeed(need, capOf, needSrc){
    const FULLK = (1 << K) - 1;
    for(const [rep, mem] of members){
      let m = 0; for(let i = 0; i < mem.length; i++) m |= roseMask[mem[i]];
      if(!m) continue;
      let lack = FULLK & ~m; if(!lack) continue;
      rdDist.fill(-1); let qh = 0, qt = 0;
      for(let i = 0; i < mem.length; i++){ rdDist[mem[i]] = 0; rdQ[qt++] = mem[i]; }
      const best = new Int32Array(K).fill(-1);
      while(qh < qt && lack){
        const t = rdQ[qh++], d = rdDist[t];
        if(d > 0){ const rm = roseMask[t] & lack; if(rm){ for(let q = 0; q < K; q++) if(rm & (1 << q)) best[q] = d; lack &= ~rm; } }
        for(const { e, o } of adjE[t]){ if(e.state === 1 || rdDist[o] >= 0) continue; rdDist[o] = d + 1; rdQ[qt++] = o; }
      }
      let far = 0; for(let q = 0; q < K; q++) if(best[q] > far) far = best[q];
      const lb = mem.length + far;
      if(lb > need.get(rep)){
        if(lb > capOf.get(rep)){ why = roseTag('reach'); markAt(why, mem); return false; }
        need.set(rep, lb);
      }
      if(needSrc && lb > mem.length && lb === need.get(rep)) needSrc.set(rep, roseTag('reach'));   // v141: the rose distance is the need (also when an earlier pass kept it in the tile sizes)
    }
    return true;
  }
  function matchRefine(need, capOf){
    let smin = 0, smax = Infinity;
    for(const rep of members.keys()){ if(need.get(rep) > smin) smin = need.get(rep); if(capOf.get(rep) < smax) smax = capOf.get(rep); }
    const S2 = sizeSet.filter(s => s >= smin && s <= smax);
    if(S2.length === 0){ why = 'match-size'; return false; }
    if(S2.length !== sizeSet.length){
      sizeSet = S2;
      if(matchList){
        const l2 = matchList.filter(s => S2.includes(s.size));
        if(l2.length === 0){ why = 'match-fit'; return false; }
        if(l2.length !== matchList.length){ l2.id = listId(l2); matchList = l2; }
      }
    }
    for(const rep of members.keys()){ need.set(rep, S2[0]); capOf.set(rep, S2[S2.length - 1]); }
    return true;
  }
  // a region closed in by walls that holds exactly one piece's worth of tiles is one piece
  function matchRegionStep(){
    if(!sizeSet || sizeSet.length !== 1) return [];
    const s = sizeSet[0], out = [];
    let merged = false;
    if(s < 2) return [];
    for(const tiles of openRegions()){
      if(tiles.length !== s) continue;
      for(const id of tiles) if(find(id) !== find(tiles[0])){ union(tiles[0], id); merged = true; }
      for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) === find(id)){ e.state = 2; out.push({ e, value: 'same', rule: 'match-region' }); }
    }
    if(merged) out.again = true;
    return out;
  }

  // v109: what every remaining place agrees on (shared by all the placement steps). V = the places (tile lists), tag = rule name.
  // rep >= 0: the tiles every place covers are merged into rep's group at once (returns true when it merged);
  // link (array): the edges between those tiles are linked and pushed to `link`, the caller merges them at the end of its step.
  // An edge on the border of every place is a wall.
  function placeDecide(V, tag, out, rep, link){
    if(rep >= 0 && V.length > 1){                                             // v117: not the places outside the group's box
      let x0 = 0, x1 = w - 1, y0 = 0, y1 = h - 1;
      for(const id of members.get(find(rep)) || []){ const b = 4 * id; if(tBx[b] > x0) x0 = tBx[b]; if(tBx[b + 1] < x1) x1 = tBx[b + 1]; if(tBx[b + 2] > y0) y0 = tBx[b + 2]; if(tBx[b + 3] < y1) y1 = tBx[b + 3]; }
      if(x0 > 0 || y0 > 0 || x1 < w - 1 || y1 < h - 1){
        const inB = P => { for(const id of P){ const x = id % w, y = (id - x) / w; if(x < x0 || x > x1 || y < y0 || y > y1) return false; } return true; };
        const V2 = V.filter(inB);
        if(V2.length > 0 && V2.length < V.length) V = V2;
      }
    }
    for(const P of V) for(const id of P) cntBuf[id]++;
    const sure = V[0].filter(id => cntBuf[id] === V.length);
    for(const P of V) for(const id of P) cntBuf[id] = 0;
    let merged = false;
    if(link === null){
      for(const id of sure) if(find(id) !== find(rep)){ union(rep, id); merged = true; }
      for(const id of sure) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) === find(id)){ e.state = 2; out.push({ e, value: 'same', rule: tag }); }
    } else {
      for(const id of sure) for(const { e, o } of adjE[id]) if(e.state === 0 && sure.includes(o)){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: tag }); }
    }
    for(const P of V){
      markGen++;
      for(const id of P) markBuf[id] = markGen;
      for(const id of P) for(const { e, o } of adjE[id]) if(markBuf[o] !== markGen) edgeCnt[e.idx]++;
    }
    for(const P of V) for(const id of P) for(const { e } of adjE[id]){
      const n = edgeCnt[e.idx];
      if(n === 0) continue;
      edgeCnt[e.idx] = 0;
      if(n === V.length && e.state === 0){ e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
    }
    return merged;
  }
  // ---- where can a given shape still go, for the group `rep`? (what stampStep does for a stamp) ----
  const placeCache = new Map();
  function placementsAt(X, id){
    const ck = X.key + '|' + id, hit = placeCache.get(ck);
    if(hit !== undefined) return hit;
    const out = [], seen = new Set(), x0 = id % w, y0 = (id - x0) / w;
    for(const ori of X.orients) for(const [sx, sy] of ori.cells){
      const ox = x0 - sx, oy = y0 - sy, cells = [];
      let ok = true;
      for(const [cx, cy] of ori.cells){
        const gx = cx + ox, gy = cy + oy;
        if(gx < 0 || gy < 0 || gx >= w || gy >= h || !ctx.isActive(gx, gy)){ ok = false; break; }
        cells.push(cid(gx, gy));
      }
      if(!ok) continue;
      const key = cells.slice().sort((a, b) => a - b).join(',');
      if(seen.has(key)) continue;
      seen.add(key); out.push(cells);
    }
    if(placeCache.size > 200000) placeCache.clear();
    placeCache.set(ck, out);
    return out;
  }
  // returns null (no place left: tag in `why`) or the decided edges (.again when groups were merged)
  function placeStep(rep, X, dmap, tag){
    const V = [];
    for(const P of placementsAt(X, members.get(rep)[0])) if(placementOk(P, rep, dmap)) V.push(P);
    if(V.length === 0){ why = tag; markAt(why, members.get(rep)); return null; }
    const out = [];
    let merged = placeDecide(V, tag, out, rep, null);      // v109
    if(merged) out.again = true;
    return out;
  }
  // Match with one shape left: every unfinished group needs a place for it
  function matchPlaceStep(dmap){
    const X = matchList[0];
    for(const [rep, mem] of members){
      if(groupComplete(rep, mem)) continue;
      const r = placeStep(rep, X, dmap, 'match-place');
      if(r === null) return null;
      if(r.length > 0 || r.again) return r;
    }
    return [];
  }

  // ---- Mismatch ----
  // every shape with the same canonical key listed once (bank, stamps, free shapes), to get a shape back from its key
  let shapeIdx = null;
  function shapeEntry(key, size){
    if(!shapeIdx){
      shapeIdx = new Map();
      if(mBank) for(const s of mBank) shapeIdx.set(s.key, s);
      for(const sp of stampList) if(!shapeIdx.has(sp.key)) shapeIdx.set(sp.key, { key: sp.key, size: sp.size, orients: sp.shape.orients });
    }
    let e = shapeIdx.get(key);
    if(!e && size <= MINGLE_ENUM_MAX) for(const s of mFreeList(size)) if(s.key === key){ e = s; break; }
    return e || null;
  }
  // stamps of one shape: two pieces can not share a shape, so all those tiles are ONE piece
  const stampClasses = [];
  if(ruleMismatch){
    const byIdx = new Map();
    for(const id of activeIds){ const si = stampAt[id]; if(!si) continue; if(!byIdx.has(si)) byIdx.set(si, []); byIdx.get(si).push(id); }
    for(const ids of byIdx.values()) if(ids.length > 1) stampClasses.push(ids);
  }
  // the listed shapes a domain still has (null when it also holds unlisted ones: then nothing can be said about it)
  function domVals(d){
    if(d.wlo <= d.whi) return null;
    const out = [];
    for(const it of d.items) if(!(d.rm && d.rm.has(it.k))) out.push(it);
    return out;
  }
  // "naked pairs / triples": k groups that are pairwise KNOWN to be different pieces and can only take k shapes between them use up exactly those
  // shapes (every piece has its own), so every group known to be different from ALL of them loses those shapes. Fewer shapes than groups = impossible.
  // (Known different matters: two groups that might be one piece would share a shape and leave the other free.)
  // returns null (impossible, why = 'mismatch-pair'), true (a shape was removed) or false
  function nakedPass(dom, dmap){
    const vals = new Map();
    for(const [rep, d] of dom){ const v = domVals(d); if(v && v.length <= 3) vals.set(rep, v); }
    let changed = false;
    const strip = (members, U, size) => {
      let common = null;
      for(const m of members){
        const s = dmap.get(m);
        if(!s) return true;
        if(common === null) common = new Set(s); else for(const x of common) if(!s.has(x)) common.delete(x);
        if(common.size === 0) return true;
      }
      for(const h of common){
        const dh = dom.get(h); if(!dh || members.includes(h)) continue;
        for(const [k, sz] of U) if(domHas(dh, k, sz, false)){
          domRemove(dh, k, sz, false); changed = true;
          if(domEmpty(dh, false)){ why = 'mismatch-pair'; return false; }
        }
      }
      return true;
    };
    for(const [ra, va] of vals){
      const na = dmap.get(ra); if(!na) continue;
      for(const rb of na){
        if(rb <= ra) continue;
        const vb = vals.get(rb), sb = dmap.get(rb);
        if(!vb || !sb) continue;
        const U2 = new Map(); for(const it of va) U2.set(it.k, it.size); for(const it of vb) U2.set(it.k, it.size);
        if(U2.size < 2){ why = 'mismatch-pair'; return null; }
        if(U2.size === 2 && !strip([ra, rb], U2)) return null;
        for(const rc of na){
          if(rc <= rb || !sb.has(rc)) continue;
          const vc = vals.get(rc); if(!vc) continue;
          const U3 = new Map(U2); for(const it of vc) U3.set(it.k, it.size);
          if(U3.size < 3){ why = 'mismatch-pair'; return null; }
          if(U3.size === 3 && !strip([ra, rb, rc], U3)) return null;
        }
      }
    }
    return changed;
  }
  function mismatchStep(need, capOf, dmap){
    const out = [];
    let merged = false;
    for(const ids of stampClasses) for(let i = 1; i < ids.length; i++) if(find(ids[i]) !== find(ids[0])){ union(ids[0], ids[i]); merged = true; }
    if(merged){
      for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'mismatch-stamp' }); }
      out.again = true;
      return out;
    }
    // the shape each group can still have (the Mingle Shape machinery: bank + stamps + size limits + what the group already holds)
    const dom = new Map();
    for(const [rep, mem] of members){
      if(groupComplete(rep, mem) && mem.length >= need.get(rep) && mem.length <= capOf.get(rep)){ need.set(rep, mem.length); capOf.set(rep, mem.length); }   // v34: finished piece
      const d = mingleDomain('shape', mem, need.get(rep), capOf.get(rep));
      if(domEmpty(d, false)){ why = 'mismatch-clash'; markAt(why, mem); return null; }
      dom.set(rep, d);
    }
    {                                                                   // v166: two finished pieces of one shape (any size)
      const fin = new Map();
      for(const [rep, mem] of members){
        if(!groupComplete(rep, mem) || mem.length < need.get(rep) || mem.length > capOf.get(rep)) continue;
        const k = groupShapeKey(mem), o = fin.get(k);
        if(o !== undefined){ why = 'mismatch-clash'; markAt(why, o.concat(mem)); return null; }
        fin.set(k, mem);
      }
    }
    // v34: groups in different open regions (cut off from each other by decided walls) are different pieces too
    const regOf = new Int32Array(N).fill(-1);
    for(const start of activeIds){
      if(regOf[start] >= 0) continue;
      regOf[start] = start; const q = [start];
      for(let qi = 0; qi < q.length; qi++) for(const { e, o } of adjE[q[qi]]){ if(e.state === 1 || regOf[o] >= 0) continue; regOf[o] = start; q.push(o); }
    }
    // a group pinned to one shape takes it away from every group known to be a different piece (all pieces differ, not only neighbours)
    for(let guard = 0, changed = true; changed && guard < 60; guard++){
      changed = false;
      for(const [ra, da] of dom){
        const p = domCount(da, false);
        if(p.n !== 1) continue;
        for(const [rb, db] of dom){
          if(rb === ra || regOf[rb] === regOf[ra] || !domHas(db, p.k, p.size, false)) continue;
          domRemove(db, p.k, p.size, false); changed = true;
          if(domEmpty(db, false)){ why = 'mismatch-clash'; markAt(why, members.get(rb)); return null; }
        }
      }
      for(const [ra, set] of dmap){
        const da = dom.get(ra); if(!da) continue;
        const p = domCount(da, false);
        if(p.n !== 1) continue;
        for(const rb of set){
          const db = dom.get(rb);
          if(!db || !domHas(db, p.k, p.size, false)) continue;
          domRemove(db, p.k, p.size, false); changed = true;
          if(domEmpty(db, false)){ why = 'mismatch-clash'; markAt(why, members.get(rb)); return null; }
        }
      }
      const nk = nakedPass(dom, dmap);
      if(nk === null) return null;
      if(nk) changed = true;
    }
    if(tsOn) for(const [rep, d] of dom){                          // v108: the shapes taken away, and the sizes of those left
      if(!(d.rm && d.rm.size)) continue;
      for(const k of d.rm) excludeShape(rep, k);
      let m = 0;
      for(const it of d.items) if(!d.rm.has(it.k)) m |= tsBit(it.size);
      if(d.wlo <= d.whi) m |= tsRange(Math.max(d.wlo, 0), d.whi);
      keepOnly(rep, m);
    }
    for(const [rep, d] of dom){                                   // the surviving shapes bound the size (same write-back as Mingle)
      const b = domBounds(d, false);
      if(b.lo > Math.max(need.get(rep), ctx.sizeLo)) need.set(rep, b.lo);
      if(b.hi < capOf.get(rep)) capOf.set(rep, b.hi);
    }
    // two groups pinned to the same shape (and not known to be different) are one piece
    const pinned = new Map();
    for(const [rep, d] of dom){
      const p = domCount(d, false);
      if(p.n !== 1) continue;
      if(!pinned.has(p.k)) pinned.set(p.k, { size: p.size, reps: [] });
      pinned.get(p.k).reps.push(rep);
    }
    for(const { reps } of pinned.values()) for(let i = 1; i < reps.length; i++) if(find(reps[i]) !== find(reps[0])){ union(reps[0], reps[i]); merged = true; }
    if(merged){
      for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'mismatch-link' }); }
      out.again = true;
      return out;
    }
    // a pinned group (not a stamp: stampStep does those) must still have a place for its shape
    for(const [key, { size, reps }] of pinned){
      if(size < 2) continue;
      const X = shapeEntry(key, size);
      if(!X) continue;
      for(const rep0 of reps){
        const rep = find(rep0), mem = members.get(rep);
        if(!mem || groupComplete(rep, mem) || mem.some(id => stampAt[id])) continue;
        const r = placeStep(rep, X, dmap, 'mismatch-place');
        if(r === null) return null;
        if(r.length > 0 || r.again) return r;
      }
    }
    return out;
  }
  // ============================================================================================================
  // v26: facts about MINIMUM / MAXIMUM / RANGE (and Precision) of the piece size.
  // Same contract as v23 - v25: everything here holds in EVERY valid tiling, so it can only decide edges, never lose a solution.
  // The counting part is done once in buildSolverContext (`ctx.rangeInfo`, from `rangeCover`): the sizes that occur in SOME way of
  // covering the board with pieces of lo..hi tiles (ctx.sizeLo / ctx.sizeHi are already narrowed to the smallest / biggest of them).
  //   range-count   (static) the board can not be covered by pieces of the allowed sizes at all; or a size that fits no cover is removed
  //                 (when that leaves a hole inside lo..hi, `rangeSet` keeps the exact list and pieceInfo snaps to it)
  //   range-region  a region closed in by walls (walls decided so far) must itself be covered by pieces of the allowed sizes:
  //                 not coverable = impossible; only ONE way (one piece) = all its edges are links; as few groups as the fewest
  //                 pieces it needs = every group is its own piece, all its open edges are walls; fewer groups than that = impossible;
  //                 the sizes a piece of that region can have bound the groups in it (merges that get bigger than the biggest = wall)
  //   min-grow      a group smaller than the Minimum with exactly one open way out has to use it
  //   min-reach     a group that can not reach as many tiles as the Minimum (walls, other pieces in the way) is impossible; an open
  //                 edge whose closing would leave the group too few tiles to reach is a link
  // (the Maximum on its own: two groups whose union is bigger than the Maximum are separated by a wall, as before; region-size caps
  //  and the fewest-pieces count of range-region now add to it)
  // ============================================================================================================
  const RI = ctx.rangeInfo || null;
  const rLo = ctx.sizeLo, rHi = ctx.sizeHi, minOn = !!RI && rLo > 1;
  if(RI && RI.usable.length < rHi - rLo + 1) rangeSet = RI.usable;
  if(ctx.rangeInfeasible && !staticWhy) staticWhy = ctx.banWhy ? 'ban-size' : ctx.bankWhy ? 'bank-count' : 'range-count';

  // how many tiles can the group reach (open edges, not through groups known to be a different piece, `closed` counts as a wall)?
  // Stops counting at `need`. Only used when there are no roses / compasses (then the count is all reachOk looks at).
  const rStamp = new Int32Array(N), rQueue = new Int32Array(N), rDist = new Int32Array(N); let rTick = 0;
  function reachCount(rep, mem, blocked, closed, need, cap){
    const tick = ++rTick; let qn = 0;
    for(const id of mem){ rStamp[id] = tick; rDist[id] = 0; rQueue[qn++] = id; }
    if(qn >= need) return qn;
    const far = closed ? find(find(closed.a) === rep ? closed.b : closed.a) : -1;
    const grpMet = (opts.reachGroupSize !== false && cap > 0) ? new Map() : null;   // v131: see reachOk
    for(let qi = 0; qi < qn; qi++){
      const cur = rQueue[qi];
      if(palPass && !palPass[cur] && find(cur) !== rep) continue;   // v68
      for(const { e, o } of adjE[cur]){
        if(rStamp[o] === tick || e.state === 1 || e === closed) continue;
        if(rbRep === rep && ((o % w) < rbX0 || (o % w) > rbX1 || ((o - o % w) / w) < rbY0 || ((o - o % w) / w) > rbY1)) continue;   // v112: outside the piece's box
        const g = find(o);
        if(g === far || blocked.has(g)) continue;
        if(grpMet && g !== rep && g !== find(cur)){ let ok = grpMet.get(g);
          if(ok === undefined){ ok = mem.length + rDist[cur] + members.get(g).length <= cap; grpMet.set(g, ok); }
          if(!ok) continue; }
        rStamp[o] = tick; rDist[o] = rDist[cur] + 1; rQueue[qn++] = o;
        if(qn >= need) return qn;
      }
    }
    return qn;
  }

  // ---- regions closed in by walls must be coverable by pieces of the allowed sizes ----
  function rangeStep(need, capOf){
    const regionTag = ctx.bankMatters ? 'bank-region' : 'range-region';
    const out = [], regs = openRegions(), regOf = new Int32Array(N).fill(-1);
    regs.forEach((tiles, i) => { for(const id of tiles) regOf[id] = i; });
    const groups = regs.map(() => []);
    for(const rep of members.keys()) groups[regOf[rep]].push(rep);
    let merged = false;
    {                                                               // v130: every area first; ring the smallest one that fails
      let bad = -1;
      for(let ri = 0; ri < regs.length; ri++){
        const s = regs[ri].length, reps = groups[ri]; let fail = !RI.reach[s] || reps.length < RI.minN[s];
        if(!fail){ let zlo = 0, zhi = 0; for(const z of RI.usable){ if(z > s) break; if(RI.reach[s - z]){ if(!zlo) zlo = z; zhi = z; } }
          fail = !zlo || (reps.length === 1 && members.get(reps[0]).length > zhi); }
        if(fail && (bad < 0 || s < regs[bad].length)) bad = ri;
      }
      if(bad >= 0){ why = regionTag; markAt(why, regs[bad]); return null; }
    }
    for(let ri = 0; ri < regs.length; ri++){
      const tiles = regs[ri], s = tiles.length, reps = groups[ri];
      if(!RI.reach[s]){ why = regionTag; markAt(why, tiles); return null; }
      let zlo = 0, zhi = 0;                                         // the sizes a piece inside this region can have
      for(const z of RI.usable){ if(z > s) break; if(RI.reach[s - z]){ if(!zlo) zlo = z; zhi = z; } }
      if(!zlo){ why = regionTag; markAt(why, tiles); return null; }
      if(reps.length < RI.minN[s]){ why = regionTag; markAt(why, tiles); return null; }      // fewer groups than the fewest pieces the region needs
      if(reps.length === 1) { if(members.get(reps[0]).length > zhi){ why = regionTag; markAt(why, tiles); return null; } }
      for(const rep of reps){
        if(need.get(rep) < zlo) need.set(rep, zlo);
        if(capOf.get(rep) > zhi) capOf.set(rep, zhi);
        if(members.get(rep).length > capOf.get(rep) || need.get(rep) > capOf.get(rep)){ why = regionTag; markAt(why, members.get(rep)); return null; }
      }
      if(reps.length === 1) continue;
      if(zlo === s && zhi === s){                                   // the only cover of this region is one piece
        for(const id of tiles) if(find(id) !== find(tiles[0])){ union(tiles[0], id); merged = true; }
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) === find(id)){ e.state = 2; out.push({ e, value: 'same', rule: regionTag }); }
      } else if(reps.length === RI.minN[s]){                        // as many groups as pieces: every group is a piece of its own
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) !== find(id)){ e.state = 1; out.push({ e, value: 'wall', rule: regionTag }); }
      } else {                                                      // a merge bigger than any piece of this region can be is a wall
        for(const id of tiles) for(const { e, o } of adjE[id]){
          if(e.state !== 0) continue;
          const ra = find(id), rb = find(o);
          if(ra !== rb && members.get(ra).length + members.get(rb).length > zhi){ e.state = 1; out.push({ e, value: 'wall', rule: regionTag }); }
        }
      }
    }
    if(merged) out.again = true;
    return out;
  }

  // v104 'piece-region': the areas closed in by walls hold minN .. maxN pieces each; together pieceLo .. pieceHi
  const pcT = activeIds.length;
  const pcOn = opts.pieceCount !== false && ctx.pieceLo != null &&
    (ctx.pieceHi < Math.floor(pcT / Math.max(1, rLo)) || ctx.pieceLo > Math.ceil(pcT / Math.max(1, rHi)));
  // v122: two groups whose area numbers add up to more than the area closed in by walls round them are one piece (see build/patch_core122.py)
  const areaPairOn = opts.areaPair !== false && activeIds.some(id => areaAt[id] > 0);
  function areaPairStep(dmap){
    const out = [];
    for(const tiles of openRegions()){
      const s = tiles.length, gr = new Map();                  // rep -> [area number, a tile with it]
      for(const id of tiles) if(areaAt[id] > 0){ const r = find(id); if(!gr.has(r)) gr.set(r, [areaAt[id], id]); }
      if(gr.size < 2) continue;
      const list = [...gr.values()];
      for(let i = 0; i < list.length; i++) for(let j = i + 1; j < list.length; j++){
        const [a, ta] = list[i], [b, tb] = list[j];
        if(find(ta) === find(tb) || a + b <= s) continue;
        if(a !== b){ why = 'area-pair'; markAt(why, [ta, tb]); return null; }
        const d = dmap.get(find(ta)); if(d && d.has(find(tb))){ why = 'area-pair'; markAt(why, [ta, tb]); return null; }
        factTag = 'area-pair'; try { union(ta, tb); } finally { factTag = ''; }
        out.again = true;
      }
    }
    return out;
  }
  // v168: the wall budget of each area closed in by walls (see build/patch_core168.py)
  const rbOn = opts.regionBudget !== false;
  let rbReg = null, rbVS = null, rbVP = null, rbDS = null, rbDeg = null, rbStamp = 0;
  function regionBudget(regs, HI, out){
    const W1 = w + 1, NV = W1 * (h + 1);
    if(!rbReg){ rbReg = new Int32Array(N); rbVS = new Int32Array(NV); rbVP = new Int32Array(NV); rbDS = new Int32Array(NV); rbDeg = new Int32Array(NV); }
    const vf = x => { while(rbVP[x] !== x){ rbVP[x] = rbVP[rbVP[x]]; x = rbVP[x]; } return x; };
    for(let i = 0; i < regs.length; i++) for(const id of regs[i]) rbReg[id] = i;
    for(let i = 0; i < regs.length; i++){
      const tiles = regs[i];
      if(tiles.length < 4) continue;                                            // too small for a wall to branch or end inside
      let nw = 0;                                                               // walls inside the area: each adds 2 at most
      for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 1 && e.a === id && rbReg[o] === i) nw++;
      if(2 * nw + 4 <= 2 * (HI[i] - 1)) continue;                               // the budget (C >= 1) is far away: nothing to find
      const st = ++rbStamp;
      const seen = v => { if(rbVS[v] !== st){ rbVS[v] = st; rbVP[v] = v; } };
      for(const id of tiles){                                                   // the area's outline: sides with no tile of the area beyond
        const x = id % w, y = (id - x) / w;
        for(const [ax, ay, bx, by, nx, ny] of [[x, y, x + 1, y, x, y - 1], [x, y + 1, x + 1, y + 1, x, y + 1], [x, y, x, y + 1, x - 1, y], [x + 1, y, x + 1, y + 1, x + 1, y]]){
          if(nx >= 0 && nx < w && ny >= 0 && ny < h && ctx.isActive(nx, ny) && rbReg[cid(nx, ny)] === i) continue;
          const a = ay * W1 + ax, b = by * W1 + bx; seen(a); seen(b); rbVP[vf(a)] = vf(b);
        }
      }
      const roots = new Set();                                                  // C = the separate outlines of the area (outer + holes)
      for(const id of tiles){ const x = id % w, y = (id - x) / w; for(const v of [y * W1 + x, y * W1 + x + 1, (y + 1) * W1 + x, (y + 1) * W1 + x + 1]) if(rbVS[v] === st) roots.add(vf(v)); }
      const C = roots.size;
      const budget = 2 * (HI[i] + C - 2);
      let lhs = 0;
      const end = v => { if(rbVS[v] === st) return 1; if(rbDS[v] !== st){ rbDS[v] = st; rbDeg[v] = 0; } return rbDeg[v]++ >= 2 ? 1 : 0; };
      for(const id of tiles) for(const { e, o } of adjE[id]){
        if(e.state !== 1 || e.a !== id || rbReg[o] !== i) continue;             // a wall inside the area, once
        lhs += end(e.v1) + end(e.v2);
      }
      if(lhs > budget){ why = 'region-budget'; markAt(why, tiles); return false; }
      const slack = budget - lhs, deg = v => rbDS[v] === st ? rbDeg[v] : 0;
      if(slack >= 4) continue;                                                  // every wall costs 2 at most
      for(const id of tiles) for(const { e } of adjE[id]){
        if(e.state !== 0 || e.a !== id) continue;
        const cost = (rbVS[e.v1] === st || deg(e.v1) >= 2 ? 1 : 0) + (rbVS[e.v2] === st || deg(e.v2) >= 2 ? 1 : 0);   // what a wall here would add
        if(cost > slack){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-budget' }); }
      }
    }
    return true;
  }
  // v170: in an area of at most two pieces, every border (the outside, each hole) has no wall end or two (see build/patch_core170.py)
  const reOn = opts.regionEnds !== false;
  function regionEnds(regs, HI, out){
    const W1 = w + 1, NV = W1 * (h + 1);
    if(!rbReg) rbReg = new Int32Array(N);
    if(!rbVS){ rbVS = new Int32Array(NV); rbVP = new Int32Array(NV); rbDS = new Int32Array(NV); rbDeg = new Int32Array(NV); }
    const vf = x => { while(rbVP[x] !== x){ rbVP[x] = rbVP[rbVP[x]]; x = rbVP[x]; } return x; };
    for(let i = 0; i < regs.length; i++) for(const id of regs[i]) rbReg[id] = i;
    for(let i = 0; i < regs.length; i++){
      const tiles = regs[i];
      if(HI[i] !== 2 || tiles.length < 3) continue;
      const st = ++rbStamp;
      const seen = v => { if(rbVS[v] !== st){ rbVS[v] = st; rbVP[v] = v; } };
      for(const id of tiles){                                                   // the area's borders, as in regionBudget
        const x = id % w, y = (id - x) / w;
        for(const [ax, ay, bx, by, nx, ny] of [[x, y, x + 1, y, x, y - 1], [x, y + 1, x + 1, y + 1, x, y + 1], [x, y, x, y + 1, x - 1, y], [x + 1, y, x + 1, y + 1, x + 1, y]]){
          if(nx >= 0 && nx < w && ny >= 0 && ny < h && ctx.isActive(nx, ny) && rbReg[cid(nx, ny)] === i) continue;
          const a = ay * W1 + ax, b = by * W1 + bx; seen(a); seen(b); rbVP[vf(a)] = vf(b);
        }
      }
      const ends = new Map(), on = v => rbVS[v] === st;                       // border -> wall ends on it
      for(const id of tiles) for(const { e, o } of adjE[id]){
        if(e.state !== 1 || e.a !== id || rbReg[o] !== i) continue;             // a wall inside the area, once
        for(const v of [e.v1, e.v2]) if(on(v)){ const r = vf(v); ends.set(r, (ends.get(r) || 0) + 1); }
      }
      for(const [r, n] of ends) if(n > 2){ why = 'region-ends'; markAt(why, tiles); return false; }
      for(const id of tiles) for(const { e, o } of adjE[id]){
        if(e.state !== 0 || e.a !== id || rbReg[o] !== i || find(e.a) === find(e.b)) continue;
        const r1 = on(e.v1) ? vf(e.v1) : -1, r2 = on(e.v2) ? vf(e.v2) : -1;
        if(r1 < 0 && r2 < 0) continue;
        if((r1 >= 0 && (ends.get(r1) || 0) + (r1 === r2 ? 2 : 1) > 2) || (r2 >= 0 && r2 !== r1 && (ends.get(r2) || 0) + 1 > 2)){
          e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-ends' });
        }
      }
    }
    return true;
  }
  // v169: two (or three) colours in each area closed in by walls that holds at most 2 (3) pieces (see build/patch_core169.py)
  const rcOnA = opts.regionColour !== false;
  function regionColour(regs, HI, out, dmap){
    if(!rbReg) rbReg = new Int32Array(N);
    for(let i = 0; i < regs.length; i++) for(const id of regs[i]) rbReg[id] = i;
    for(let i = 0; i < regs.length; i++){
      if(HI[i] !== 2 && HI[i] !== 3) continue;
      const tiles = regs[i], reps = new Set();
      for(const id of tiles) reps.add(find(id));
      if(reps.size < 3) continue;                                              // two groups: the budget and the count say it all
      const nb = r => { const s = dmap.get(r), o = []; if(s) for(const x of s) if(reps.has(x)) o.push(x); return o; };
      if(HI[i] === 2){
        // every inner corner (four tiles of the area round it) has no wall or two: one or three walls end or branch there, four
        // make a cross, and one piece going round the corner to join its two diagonal tiles would cut the other piece in two
        const ins = (x, y) => x >= 0 && y >= 0 && x < w && y < h && ctx.isActive(x, y) && rbReg[cid(x, y)] === i;
        for(const id of tiles){
          const x = id % w, y = (id - x) / w;
          if(!ins(x + 1, y) || !ins(x, y + 1) || !ins(x + 1, y + 1)) continue;          // the corner at the bottom right of tile (x, y)
          const es = [edgeBetween(x, y, x + 1, y), edgeBetween(x + 1, y, x + 1, y + 1), edgeBetween(x, y + 1, x + 1, y + 1), edgeBetween(x, y, x, y + 1)];
          let nw = 0, open = 0;
          for(const e of es){ if(e.state === 1) nw++; else if(e.state === 0 && find(e.a) !== find(e.b)) open++; }
          if(nw > 2 || (nw === 1 && open === 0)){ why = 'region-colour'; markAt(why, [id, cid(x + 1, y), cid(x, y + 1), cid(x + 1, y + 1)]); return false; }
          if(open === 0 || (nw !== 2 && !(nw === 1 && open === 1))) continue;
          for(const e of es){
            if(e.state !== 0 || find(e.a) === find(e.b)) continue;
            if(nw === 2){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-colour' }); }
            else { e.state = 1; out.push({ e, value: 'wall', rule: 'region-colour' }); }
          }
          return true;                                                         // the groups changed: the next pass looks again
        }
        const col = new Map(), comp = new Map(); let cn = 0;
        for(const s0 of reps){
          if(col.has(s0) || nb(s0).length === 0) continue;
          col.set(s0, 0); comp.set(s0, cn);
          const st = [s0];
          while(st.length){
            const u = st.pop();
            for(const v of nb(u)){
              if(!col.has(v)){ col.set(v, 1 - col.get(u)); comp.set(v, cn); st.push(v); }
              else if(col.get(v) === col.get(u)){ why = 'region-colour'; markAt(why, tiles); return false; }
            }
          }
          cn++;
        }
        for(const id of tiles) for(const { e } of adjE[id]){
          if(e.state !== 0 || e.a !== id) continue;
          const ra = find(e.a), rb = find(e.b);
          if(ra === rb || !col.has(ra) || !col.has(rb) || comp.get(ra) !== comp.get(rb)) continue;
          if(col.get(ra) === col.get(rb)){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-colour' }); }
          else { e.state = 1; out.push({ e, value: 'wall', rule: 'region-colour' }); }
        }
        if(out.length) return true;
        continue;
      }
      const R3 = [...reps], adj = new Map(R3.map(r => [r, new Set(nb(r))]));
      for(const a of R3) for(const b of adj.get(a)) if(b > a) for(const c of adj.get(b)) if(c > b && adj.get(a).has(c)){
        for(const g of R3){
          if(g === a || g === b || g === c) continue;
          const ng = adj.get(g), na = ng.has(a), nbb = ng.has(b), nc = ng.has(c), n = (na ? 1 : 0) + (nbb ? 1 : 0) + (nc ? 1 : 0);
          if(n === 3){ why = 'region-colour'; markAt(why, tiles); return false; }
          if(n !== 2) continue;
          const m = !na ? a : !nbb ? b : c;
          for(const id of tiles) for(const { e } of adjE[id]){
            if(e.state !== 0 || e.a !== id) continue;
            const ra = find(e.a), rb = find(e.b);
            if((ra === g && rb === m) || (ra === m && rb === g)){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'region-colour' }); }
          }
          if(out.length) return true;                                          // the groups changed: the next pass looks again
        }
      }
    }
    return true;
  }
  // v110: one count step for the areas closed in by walls (see build/patch_core110.py)
  function areaCountStep(budgetOnly, dmap){
    const regs = openRegions(), R = regs.length;
    if(R === 0) return [];
    const useGlobal = pcOn && !inProbe;
    const matchS = (ruleMatch && sizeSet && sizeSet.length === 1 && sizeSet[0] >= 2) ? sizeSet[0] : 0;
    const G = new Int32Array(R), LO = new Int32Array(R), HI = new Int32Array(R), loTag = new Array(R), hiTag = new Array(R);
    for(let i = 0; i < R; i++){
      const tiles = regs[i], s = tiles.length, gs = new Set();
      for(const id of tiles) gs.add(find(id));
      const g = gs.size; G[i] = g;
      let lo = 1, hi = g, lt = 'size', ht = 'size';
      let a = RI ? RI.minN[s] : Math.ceil(s / Math.max(1, rHi)), b = RI ? RI.maxN[s] : Math.floor(s / Math.max(1, rLo));
      if(a >= 0 && b >= a && a <= s){ if(a > lo){ lo = a; lt = 'size'; } if(b < hi){ hi = b; ht = 'size'; } }
      if(K > 0){                                                              // roses / Solitude: exactly the count of each type
        const cnt = new Array(K).fill(0);
        for(const id of tiles){ const m = roseMask[id]; if(m) for(let q = 0; q < K; q++) if(m & (1 << q)) cnt[q]++; }
        const n = cnt[0];
        if(n === 0 || cnt.some(c => c !== n)){ why = roseTag('region'); markAt(why, tiles); return null; }
        if(s < n * ctx.sizeLo || s > n * ctx.sizeHi){ why = roseTag('region'); markAt(why, tiles); return null; }
        if(n > lo){ lo = n; lt = roseTag('region'); }
        if(n < hi){ hi = n; ht = roseTag('region'); }
      }
      if(matchS && s % matchS === 0){ const n = s / matchS; if(n > lo){ lo = n; lt = 'match-region'; } if(n < hi){ hi = n; ht = 'match-region'; } }
      if(lo > hi){ why = K > 0 ? roseTag('region') : matchS ? 'match-region' : 'piece-region'; markAt(why, tiles); return null; }
      LO[i] = lo; HI[i] = hi; loTag[i] = lt; hiTag[i] = ht;
    }
    if(useGlobal && !budgetOnly){                                                            // the areas add up to the board's number of pieces
      let sMin = 0, sMax = 0;
      for(let i = 0; i < R; i++){ sMin += LO[i]; sMax += HI[i]; }
      if(sMin > ctx.pieceHi || sMax < ctx.pieceLo){ why = 'piece-region'; return null; }
      for(let i = 0; i < R; i++){
        const hiI = ctx.pieceHi - (sMin - LO[i]), loI = ctx.pieceLo - (sMax - HI[i]);
        if(hiI < HI[i]){ HI[i] = hiI; hiTag[i] = 'piece-region'; }
        if(loI > LO[i]){ LO[i] = loI; loTag[i] = 'piece-region'; }
        if(LO[i] > HI[i]){ why = 'piece-region'; markAt(why, regs[i]); return null; }
      }
    }
    const out = []; let merged = false;
    if(budgetOnly){ if(rbOn && !regionBudget(regs, HI, out)) return null; if(out.length === 0 && reOn && !regionEnds(regs, HI, out)) return null; if(out.length === 0 && rcOnA && dmap && !regionColour(regs, HI, out, dmap)) return null; return out; }
    for(let i = 0; i < R; i++){
      const tiles = regs[i];
      if(HI[i] === 1 && tiles.length > 1 && hiTag[i] !== 'size'){              // one piece: the whole area is linked
        const s = tiles.length;
        if(s > rHi || s < rLo || (RI && !RI.usable.includes(s))){ why = hiTag[i]; markAt(why, tiles); return null; }
        for(const id of tiles) if(find(id) !== find(tiles[0])){ union(tiles[0], id); merged = true; }
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) === find(id)){ e.state = 2; out.push({ e, value: 'same', rule: hiTag[i] }); }
      } else if(G[i] > 1 && LO[i] >= G[i] && loTag[i] !== 'size'){              // as many pieces as groups: every group is a piece of its own
        const tag = loTag[i] === 'piece-region' ? 'piece-region' : 'region-apart';
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) !== find(id)){ e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
      }
    }
    if(merged){ out.again = true; return out; }                                 // the areas' groups changed: count again on the next pass
    if(rbOn && out.length === 0 && !regionBudget(regs, HI, out)) return null;   // v168
    if(reOn && out.length === 0 && !regionEnds(regs, HI, out)) return null;   // v170
    if(rcOnA && out.length === 0 && dmap && !regionColour(regs, HI, out, dmap)) return null;   // v169
    return out;
  }
  function pieceCountStep(need, capOf){
    const regs = openRegions();
    if(regs.length < 2 && ctx.pieceLo <= 1 && ctx.pieceHi > 1) return [];
    const reps = regs.map(() => new Set());
    for(let i = 0; i < regs.length; i++) for(const id of regs[i]) reps[i].add(find(id));
    const mn = [], mx = [];
    let sMin = 0, sMax = 0;
    for(let i = 0; i < regs.length; i++){
      const s = regs[i].length, g = reps[i].size;
      let a = RI ? RI.minN[s] : Math.ceil(s / Math.max(1, rHi)), b = RI ? RI.maxN[s] : Math.floor(s / Math.max(1, rLo));
      if(!(a <= s)) a = Math.ceil(s / Math.max(1, rHi));
      if(!(b >= 0)) b = s;
      b = Math.min(b, g);
      if(a > b){ why = 'piece-region'; markAt(why, regs[i]); return null; }
      mn.push(a); mx.push(b); sMin += a; sMax += b;
    }
    if(sMin > ctx.pieceHi || sMax < ctx.pieceLo){ why = 'piece-region'; return null; }
    const out = []; let merged = false;
    for(let i = 0; i < regs.length; i++){
      const g = reps[i].size; if(g < 2) continue;
      const hiI = Math.min(mx[i], ctx.pieceHi - (sMin - mn[i])), loI = Math.max(mn[i], ctx.pieceLo - (sMax - mx[i]));
      if(hiI < loI){ why = 'piece-region'; markAt(why, regs[i]); return null; }
      const tiles = regs[i];
      if(loI >= g){                                                  // as many pieces as groups: every group is a piece of its own
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) !== find(id)){ e.state = 1; out.push({ e, value: 'wall', rule: 'piece-region' }); }
      } else if(hiI === 1){                                          // one piece only: the whole area is linked
        const s = tiles.length;
        if(s > rHi || s < rLo || (RI && !RI.usable.includes(s))){ why = 'piece-region'; markAt(why, tiles); return null; }
        for(const id of tiles) if(find(id) !== find(tiles[0])){ union(tiles[0], id); merged = true; }
        for(const id of tiles) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) === find(id)){ e.state = 2; out.push({ e, value: 'same', rule: 'piece-region' }); }
      }
    }
    if(merged) out.again = true;
    return out;
  }

  // ============================================================================================================
  // v27: facts about AREA NUMBERS - and about everything else that fixes the size of a piece. A polyomino stamp is an area number with
  // a shape, so a stamp counts here with the size of its shape (`fixedAt[tile]` = the size the piece of that tile must have, 0 = none).
  // Same contract as v23 - v26: everything here holds in EVERY valid tiling, so it can only decide edges, never lose a solution.
  //   area-count   a region closed in by walls (the whole board when there are none): the numbered pieces need whole pieces of their own size
  //                (a piece holds the tiles of its groups, so m tiles of number v need at least m/v pieces, and at most one per group); with
  //                the rest of the region still coverable by pieces of the allowed sizes. No way = impossible
  //   area-region  ... and from the number of pieces that is left: only ONE piece possible = the groups with that number are linked;
  //                as many pieces as groups = they are all separate (the edges between them are walls)
  //   area-rel     the walls that compare sizes (bigger / smaller / differ by N / same shape): every piece keeps the list of sizes it can still
  //                have, a size with no partner on the other side of the wall is dropped (a number on one side can pin the other side's size,
  //                and a pinned size then feeds area-count); two groups with no size in common are separated
  // ============================================================================================================
  const fixedAt = new Int16Array(N);
  let areaOn = false;
  for(const id of activeIds){
    let v = areaAt[id];
    if(!v && stampAt[id]) v = stampList[stampAt[id] - 1].size;
    if(v){ fixedAt[id] = v; areaOn = true; }
  }
  let inProbe = false;                                  // true while probeLoop tries an assumption: the counting / reach steps stay out of those thousands of passes (they cost more than they find there)
  let relPassDom = null;                                 // v134: the size domains relbounds left in this pass (relStep 'walls' reads them)
  let derived = new Map(), relRaised = new Set();      // per pass: group -> the one size the walls that compare sizes leave it; groups whose need they raised
  function groupFixed(rep){
    const d = derived.get(rep); if(d) return d;
    const mem = members.get(rep);
    for(let i = 0; i < mem.length; i++){ const f = fixedAt[mem[i]]; if(f) return f; }
    return 0;
  }

  // ---- area-count / area-region ----
  // For a region of s tiles and the numbers in it: for every number v the pieces holding it (p of them, lo..hi) and the other tiles
  // of the region must add up: s = sum(v * p) + rest, with the rest coverable by pieces of the allowed sizes. Returns, for every v,
  // the smallest and the biggest p that has such a completion, or null when there is none.
  const areaMemo = new Map();
  function areaFeasible(s, list){
    const k = list.length;
    const rest = new Uint8Array(s + 1);
    for(let y = 0; y <= s; y++) rest[y] = RI ? RI.reach[y] : 1;
    const F = [new Uint8Array(s + 1)]; F[0][0] = 1;                       // F[i][x]: stages 0..i-1 can add up to x
    for(let i = 0; i < k; i++){
      const nx = new Uint8Array(s + 1), cur = F[i], v = list[i].v;
      for(let x = 0; x <= s; x++){ if(!cur[x]) continue; for(let p = list[i].lo; p <= list[i].hi; p++){ const y = x + v * p; if(y > s) break; nx[y] = 1; } }
      F.push(nx);
    }
    const B = new Array(k + 1); B[k] = rest;                              // B[i][y]: stages i..k-1 and the rest can add up to y
    for(let i = k - 1; i >= 0; i--){
      const nx = new Uint8Array(s + 1), nxt = B[i + 1], v = list[i].v;
      for(let y = 0; y <= s; y++){ for(let p = list[i].lo; p <= list[i].hi; p++){ const d = y - v * p; if(d < 0) break; if(nxt[d]){ nx[y] = 1; break; } } }
      B[i] = nx;
    }
    if(!B[0][s]) return null;
    const res = [];
    for(let i = 0; i < k; i++){
      let pmin = -1, pmax = -1; const v = list[i].v;
      for(let p = list[i].lo; p <= list[i].hi; p++){
        const room = s - v * p; if(room < 0) break;
        let ok = false;
        for(let x = 0; x <= room; x++) if(F[i][x] && B[i + 1][room - x]){ ok = true; break; }
        if(ok){ if(pmin < 0) pmin = p; pmax = p; }
      }
      res.push([pmin, pmax]);
    }
    return res;
  }
  function areaStep(dmap, addDiff){
    const out = [], regs = openRegions();
    let merged = false;
    for(const tiles of regs){
      const seen = new Set(), byV = new Map();
      for(const id of tiles){
        const rep = find(id); if(seen.has(rep)) continue; seen.add(rep);
        const v = groupFixed(rep); if(!v) continue;
        let ent = byV.get(v); if(!ent){ ent = { v, reps: [], m: 0 }; byV.set(v, ent); }
        ent.reps.push(rep); ent.m += members.get(rep).length;
      }
      if(byV.size === 0) continue;
      const s = tiles.length;
      // cheap exit: no size rules and every group could be a piece of its own with room to spare = nothing to learn (groups known to be apart already have their walls)
      if(!RI){ let all = 0; for(const ent of byV.values()) all += ent.v * ent.reps.length; if(all <= s) continue; }
      const list = [...byV.values()].sort((x, y) => x.v - y.v);
      let key = '' + s;
      for(const ent of list){
        const g = ent.reps.length;
        let clique = 1;                                                    // groups that are known to be different pieces need a piece each
        if(g > 1) for(let st = 0; st < Math.min(g, 8); st++){
          const cl = [ent.reps[st]];
          for(let j = 0; j < g; j++){ if(j === st) continue; const r = ent.reps[j]; if(cl.every(c => { const dm = dmap.get(c); return dm && dm.has(r); })) cl.push(r); }
          if(cl.length > clique) clique = cl.length;
        }
        ent.lo = Math.max(1, Math.ceil(ent.m / ent.v), clique);
        ent.hi = Math.min(g, Math.floor(s / ent.v));
        if(ent.lo > ent.hi){ why = 'area-count'; return null; }
        key += '|' + ent.v + ':' + ent.lo + ':' + ent.hi;
      }
      let res = areaMemo.get(key);
      if(res === undefined){ if(areaMemo.size > 4000) areaMemo.clear(); res = areaFeasible(s, list); areaMemo.set(key, res); }
      if(res === null){ why = 'area-count'; return null; }
      for(let i = 0; i < list.length; i++){
        const ent = list[i], g = ent.reps.length; if(g < 2) continue;
        const [pmin, pmax] = res[i];
        if(pmax === 1){                                                    // one piece only: the groups with this number that touch are in it
          // (groups that do not touch are NOT merged: a merged group is treated as one connected block, which they are not yet)
          const inSet = new Set(ent.reps);
          for(const r0 of ent.reps) for(const id of members.get(find(r0))) for(const { e, o } of adjE[id]){
            if(e.state !== 0) continue;
            const ro = find(o);
            if(ro !== find(id) && inSet.has(ro)){ e.state = 2; union(e.a, e.b); merged = true; out.push({ e, value: 'same', rule: 'area-region' }); }
          }
        } else if(pmin === g){                                             // a piece for every group: they stay apart
          const inSet = new Set(ent.reps);
          for(let a = 0; a < g; a++) for(let b = a + 1; b < g; b++) addDiff(ent.reps[a], ent.reps[b], 'area-region');
          for(const r of ent.reps) for(const id of members.get(r)) for(const { e, o } of adjE[id]){
            if(e.state !== 0) continue;
            const ro = find(o);
            if(ro !== r && inSet.has(ro)){ e.state = 1; out.push({ e, value: 'wall', rule: 'area-region' }); }
          }
        }
      }
    }
    if(merged) out.again = true;
    return out;
  }

  // ============================================================================================================
  // v40: AREA-SUM. The area numbers (and stamps) of a region closed in by walls need whole pieces: for every number at least
  // ceil(tiles of that number / number) pieces, at least one per group known to be apart. What is left of the region's tiles
  // after that is the SLACK (s0). Every fact below holds in every valid tiling (a necessary condition, never a guess).
  //   * slack 0   no piece without a number can exist (10 + 15 on 25 tiles).
  //   * slack 1   the only piece without a number is ONE tile (the last shape has exactly size 1).
  //   * slack >=2 the sizes U an unnumbered piece can still have are found with a small count over the allowed sizes (size rules,
  //               bank, Non-boxy takes out the sizes 1 and 2): 14 tiles with a 4 and a 5 and Non-boxy leave 5 tiles that cannot be cut
  //               into non-rectangles, so U = {5}.
  // Tag area-sum:
  //   (1) a group without a number that is too big for U (or when U is empty) must grow into a numbered piece: it needs an open edge,
  //       and it must still be able to reach a numbered group that has room for both (sizes of both groups + the tiles between);
  //       an edge without which it could not is a link.
  //   (2) groups that cannot reach any numbered group are pieces of their own: each has a size in U, and together they need no more
  //       tiles than the slack; one of exactly the biggest size of U can not grow, so its open edges are walls.
  //   (3) a number that cannot get a second piece (the slack is smaller than the number) with all its groups: they are ONE piece, even
  //       when they do not touch yet, so each must still be able to reach every other one.
  // Runs in every propagation pass (also in probes and inside the edge search), one sweep over the open regions.
  // opts.areaSumSlack caps the slack that is used (0, 1, ...; default 1), to measure what each step buys.
  // ============================================================================================================
  const asMax = opts.areaSumSlack != null ? +opts.areaSumSlack : 1;        // default: slack 0 and 1 (measured: slack >= 2 costs about what it saves)
  const asAllowed = new Uint8Array(N + 2), asCover = new Uint8Array(N + 2);
  let asReady = false;
  function asInit(){            // lazy: nbOn / RI are set up later in this function
    asReady = true;
    const useSet = RI ? new Set(RI.usable) : null;
    for(let z = 1; z <= N; z++) asAllowed[z] = ((!useSet || useSet.has(z)) && (!nbOn || z >= 3)) ? 1 : 0;      // ONLY real rules: ctx.sizeLo/sizeHi are search bounds, not rules
    asCover[0] = 1;
    for(let y = 1; y <= N; y++) for(let z = 1; z <= y; z++) if(asAllowed[z] && asCover[y - z]){ asCover[y] = 1; break; }
  }
  const asMemo = new Map();
  // sizes an unnumbered piece can have in a region of s tiles, given the numbers' piece-count ranges: { U: sorted sizes, zero: no piece needed is possible, restMax }  | null = nothing fits
  function areaSumSizes(s, list){
    let key = '' + s; for(const x of list) key += '|' + x.v + ':' + x.lo + ':' + x.hi;
    let res = asMemo.get(key); if(res !== undefined) return res;
    let F = new Uint8Array(s + 1); F[0] = 1;
    for(const x of list){
      const G = new Uint8Array(s + 1);
      for(let t = 0; t <= s; t++){ if(!F[t]) continue; for(let p = x.lo; p <= x.hi; p++){ const y = t + x.v * p; if(y > s) break; G[y] = 1; } }
      F = G;
    }
    const U = new Set(); let zero = false, restMax = 0, any = false;
    for(let t = 0; t <= s; t++){
      if(!F[t]) continue;
      const r = s - t;
      if(r === 0){ zero = true; any = true; continue; }
      let ok = false;
      for(let z = 1; z <= r; z++) if(asAllowed[z] && asCover[r - z]){ U.add(z); ok = true; }
      if(ok){ any = true; if(r > restMax) restMax = r; }
    }
    res = any ? { U: [...U].sort((a, b) => a - b), zero, restMax } : null;
    if(asMemo.size > 4000) asMemo.clear();
    asMemo.set(key, res);
    return res;
  }
  function areaSumStep(dmap){
    if(!areaOn) return [];
    if(!asReady) asInit();
    const out = [], regs = openRegions();
    for(const tiles of regs){
      const byV = new Map(), unnum = [], seen = new Set();
      for(const id of tiles){
        const rep = find(id); if(seen.has(rep)) continue; seen.add(rep);
        const v = groupFixed(rep);
        if(!v){ unnum.push(rep); continue; }
        let ent = byV.get(v); if(!ent){ ent = { v, reps: [], m: 0 }; byV.set(v, ent); }
        ent.reps.push(rep); ent.m += members.get(rep).length;
      }
      if(byV.size === 0) continue;
      let sumLo = 0;
      for(const ent of byV.values()){
        const g = ent.reps.length;
        let clique = 1;
        if(g > 1) for(let st = 0; st < Math.min(g, 8); st++){
          const cl = [ent.reps[st]];
          for(let j = 0; j < g; j++){ if(j === st) continue; const r = ent.reps[j]; if(cl.every(c => { const dm = dmap.get(c); return dm && dm.has(r); })) cl.push(r); }
          if(cl.length > clique) clique = cl.length;
        }
        ent.lo = Math.max(1, Math.ceil(ent.m / ent.v), clique);
        ent.hi = Math.min(g, Math.floor(tiles.length / ent.v));
        sumLo += ent.v * ent.lo;
      }
      const s0 = tiles.length - sumLo;
      if(s0 < 0 || s0 > asMax) continue;                         // (a number that does not fit is the job of area-count)
      let ok = true; for(const ent of byV.values()) if(ent.lo > ent.hi) ok = false;
      if(!ok) continue;
      const sz = areaSumSizes(tiles.length, [...byV.values()].sort((x, y) => x.v - y.v));
      if(sz === null){ why = 'area-count'; return null; }
      if(s0 === 0 && opts.areaJoin === true){                                       // v77: area-colour (see patch_core77.py); v78: off by default
        let onePer = true; for(const ent of byV.values()) if(!(ent.lo === 1 && ent.v > s0)) onePer = false;
        if(onePer && byV.size >= 2){
          const regSet = new Set(); for(const id of tiles) regSet.add(find(id));
          const col = new Map();                                                    // rep -> colour: the number (absolute) or 'c<comp>:<0|1>' (relative, two pieces only)
          for(const ent of byV.values()) for(const r of ent.reps) col.set(r, ent.v);
          for(const ent of byV.values()) for(const r of ent.reps){ const dm = dmap.get(r); if(dm) for(const r2 of ent.reps) if(dm.has(r2)){ why = 'area-sum'; return null; } }
          const vals = [...byV.keys()];
          if(vals.length === 2){                                                    // two pieces: 2-colour the known-different graph
            const other = v => v === vals[0] ? vals[1] : vals[0];
            const q = [...col.keys()];
            for(let qi = 0; qi < q.length; qi++){ const cur = q[qi], dm = dmap.get(cur); if(!dm) continue; const c = other(col.get(cur));
              for(const nb of dm){ if(!regSet.has(nb)) continue; if(!col.has(nb)){ col.set(nb, c); q.push(nb); } else if(col.get(nb) !== c){ why = 'area-sum'; return null; } } }
            let cn = 0;
            for(const st of regSet){
              if(col.has(st)) continue;
              const q2 = [st]; col.set(st, 'c' + cn + ':0');
              for(let qi = 0; qi < q2.length; qi++){ const cur = q2[qi], dm = dmap.get(cur); if(!dm) continue; const cc = col.get(cur), c = cc.slice(0, -1) + (cc.endsWith('0') ? '1' : '0');
                for(const nb of dm){ if(!regSet.has(nb)) continue; if(!col.has(nb)){ col.set(nb, c); q2.push(nb); } else if(col.get(nb) !== c){ why = 'area-sum'; return null; } } }
              cn++;
            }
          } else {                                                                  // more pieces: excluded from all numbers but one = that one
            for(const r of regSet){
              if(col.has(r)) continue;
              const dm = dmap.get(r); if(!dm) continue;
              const cand = [];
              for(const ent of byV.values()) if(!ent.reps.some(x => dm.has(x))) cand.push(ent.v);
              if(cand.length === 0){ why = 'area-sum'; return null; }
              if(cand.length === 1) col.set(r, cand[0]);
            }
          }
          for(const e of spots){
            if(e.state !== 0) continue;
            const ra = find(e.a), rb = find(e.b); if(ra === rb || !col.has(ra) || !col.has(rb)) continue;
            const ca = col.get(ra), cb = col.get(rb);
            if(typeof ca === 'string' && typeof cb === 'string'){ if(ca.split(':')[0] !== cb.split(':')[0]) continue; }
            else if(typeof ca === 'string' || typeof cb === 'string') continue;
            if(ca === cb){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'area-sum' }); }
            else { e.state = 1; out.push({ e, value: 'wall', rule: 'area-sum' }); }
            return out;                                                             // one at a time: dmap / reps change with it
          }
        }
      }
      const maxU = sz.U.length ? sz.U[sz.U.length - 1] : 0;
      // BFS over tiles that can still be in one piece with `rep`: true if a group accepted by `want(otherRep)` can be reached
      // with room for both groups and the tiles between them (steps - 1); want() = size of the piece the goal belongs to, 0 = not a goal
      const reach = (rep, forbid, want) => {
        const mem = members.get(rep), blocked = dmap.get(rep) || null, dist = new Map(), q = [];
        for(const id of mem){ dist.set(id, 0); q.push(id); }
        for(let qi = 0; qi < q.length; qi++){
          const id = q[qi], d = dist.get(id);
          for(const { e, o } of adjE[id]){
            if(e.state === 1 || e === forbid || dist.has(o)) continue;
            const ro = find(o);
            if(ro === rep) continue;
            if(blocked && blocked.has(ro)) continue;
            const room = want(ro);
            if(room > 0 && mem.length + members.get(ro).length + d <= room) return true;
            dist.set(o, d + 1); q.push(o);
          }
        }
        return false;
      };
      const exitsOf = rep => { const ex = []; for(const id of members.get(rep)) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) !== rep) ex.push(e); return ex; };
      const numWant = r => groupFixed(r);
      const needs = [];                                          // [rep, wants[], mustJoin] : every `want` must stay reachable
      let freeTiles = 0;
      for(const rep of unnum){
        const n = members.get(rep).length;
        if(n > maxU){ needs.push([rep, [numWant], true]); continue; }          // too big to be a piece of its own
        if(!reach(rep, null, numWant)){                                          // cannot join a numbered piece: a free piece of its own
          freeTiles += n;
          if(freeTiles > sz.restMax){ why = 'area-sum'; return null; }
          if(n === maxU) for(const e of exitsOf(rep)){ e.state = 1; out.push({ e, value: 'wall', rule: 'area-sum' }); }
          else if(!sz.U.some(z => z >= n)){ why = 'area-sum'; return null; }
        }
      }
      if(out.length > 0) return out;
      for(const ent of byV.values()) if(ent.lo === 1 && ent.reps.length > 1 && ent.v > s0) for(const rep of ent.reps){
        const wants = [];
        for(const so of ent.reps) if(so !== rep) wants.push(r => r === so ? ent.v : 0);
        needs.push([rep, wants, false]);
      }
      for(const [rep, wants, mustJoin] of needs){
        const ex = exitsOf(rep);
        if(mustJoin && ex.length === 0){ why = 'area-sum'; return null; }
        for(const wt of wants) if(!reach(rep, null, wt)){ why = 'area-sum'; return null; }
        for(const e of ex){
          if(wants.some(wt => !reach(rep, e, wt))){
            e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'area-sum' });
            return out;
          }
        }
      }
    }
    return out;
  }

  // ============================================================================================================
  // v40: BRIDGE-COUNT -- counting the tiles behind a choke point. Take the tiles joined by edges that are not walls. An OPEN edge whose
  // removal cuts the board into a side A (nA tiles) and a side B (nB tiles) is a bridge. Either
  //   * it is a wall: then A and B are each covered by whole pieces, so nA and nB must both be sums of allowed piece sizes, or
  //   * it joins ONE piece that has a tiles in A and b tiles in B (a + b an allowed size, a >= the tiles of the two end groups that lie in A,
  //     b >= those in B), and the other nA - a / nB - b tiles are covered by whole pieces.
  // A case that cannot be is excluded, so the edge is decided (both excluded = contradiction). Example: 24 tiles behind one connection
  // with all pieces of size 5: 24 is not a multiple of 5, so the connection is a link, the crossing piece has 4 tiles inside and 1 outside,
  // and the 20 others are four whole pieces. Allowed sizes = size rules, bank sizes, Non-boxy (no 1, 2); only relaxations are used, so it is
  // always sound. Only runs when some size is not allowed (otherwise every count fits). Tag bridge-count.
  // ============================================================================================================
  let bridgeOn = null;                                           // null = not decided yet
  // v48: match-isoK (see patch_core48.py)
  let isoK = null;                                      // inside a K-piece isometry case: { K, d, anc, img, inv, inD, Dlist }
  const pc32 = v => { v = v - ((v >>> 1) & 0x55555555); v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); return (((v + (v >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
  // every set {g_1 .. g_{K-1}} of isometries that can map a piece A (holding the anchor tile) onto the other K-1 pieces.  Returns null when there are
  // too many candidates / cases (the caller then searches without the split) and { cases, t0 } otherwise.
  function isoKCases(d, K){
    const T = activeIds.length, fs = [(x, y) => [x, y], (x, y) => [-x, y], (x, y) => [x, -y], (x, y) => [-x, -y], (x, y) => [y, x], (x, y) => [-y, x], (x, y) => [y, -x], (x, y) => [-y, -x]];
    const cidx = new Int32Array(N).fill(-1); activeIds.forEach((id, i) => { cidx[id] = i; });
    const W32 = (T + 31) >>> 5, LIMIT = opts.isoKLimit != null ? +opts.isoKLimit : 3000000, CASE_MAX = opts.isoKCases != null ? +opts.isoKCases : 5000;
    const mapOf = (fi, tx, ty, img) => {                       // fills img (id -> id or -1); returns how many tiles have an image on the board
      let cnt = 0;
      for(const id of activeIds){
        const x = id % w, y = (id - x) / w, f2 = fs[fi](x, y), gx = f2[0] + tx, gy = f2[1] + ty;
        if(gx >= 0 && gx < w && gy >= 0 && gy < h && ctx.isActive(gx, gy)){ img[id] = gy * w + gx; cnt++; } else img[id] = -1;
      }
      return cnt;
    };
    const tmp = new Int32Array(N);
    const candFor = (t0, keep) => {                              // maps with t0 in the domain and image(t0) a different tile
      const x0 = t0 % w, y0 = (t0 - x0) / w, list = [];
      for(let fi = 0; fi < 8; fi++){
        const p0 = fs[fi](x0, y0);
        for(const q of activeIds){
          if(q === t0) continue;
          const tx = (q % w) - p0[0], ty = Math.floor(q / w) - p0[1];
          if(mapOf(fi, tx, ty, tmp) < d) continue;
          list.push(keep ? { fi, tx, ty, q, img: Int32Array.from(tmp) } : 1);
        }
      }
      return list;
    };
    // the anchor: among the tiles with the fewest neighbours (and the first one), the one with the fewest candidate maps
    const deg = id => { let n = 0; for(const { e } of adjE[id]) n++; return n; };
    const order = activeIds.slice().sort((a, b) => deg(a) - deg(b) || a - b), tries = order.slice(0, Math.min(6, order.length));
    let t0 = tries[0], best = Infinity;
    for(const t of tries){ const n = candFor(t, false).length; if(n < best){ best = n; t0 = t; } }
    const gs = candFor(t0, true);
    if(gs.length > 700) return null;
    for(const g of gs){                                           // domain / no-fixed-point masks over the compact tile index
      g.dm = new Int32Array(W32);
      for(const id of activeIds) if(g.img[id] >= 0 && g.img[id] !== id){ const c = cidx[id]; g.dm[c >>> 5] |= (1 << (c & 31)); }
    }
    const G = gs.length, ok = new Array(G);                       // ok[i][j]: tiles where g_i and g_j do NOT collide (the same tile cannot be in two pieces)
    for(let i = 0; i < G; i++){
      ok[i] = new Array(G);
      for(let j = i + 1; j < G; j++){
        if(gs[i].q === gs[j].q){ ok[i][j] = null; continue; }
        const m = new Int32Array(W32).fill(-1);
        for(const id of activeIds){ const a = gs[i].img[id]; if(a >= 0 && a === gs[j].img[id]){ const c = cidx[id]; m[c >>> 5] &= ~(1 << (c & 31)); } }
        ok[i][j] = m;
      }
    }
    const cases = []; let checks = 0, aborted = false;
    const fullD = new Int32Array(W32); for(let c = 0; c < T; c++) fullD[c >>> 5] |= (1 << (c & 31));
    const cover = new Uint8Array(N);
    function rec(start, chosen, D){
      if(aborted) return;
      if(chosen.length === K - 1){
        cover.fill(0);
        for(let c = 0; c < T; c++){
          if(!(D[c >>> 5] & (1 << (c & 31)))) continue;
          const id = activeIds[c]; cover[id] = 1;
          for(const k of chosen) cover[gs[k].img[id]] = 1;
        }
        for(const id of activeIds) if(!cover[id]) return;
        cases.push(chosen.slice()); if(cases.length > CASE_MAX) aborted = true;
        return;
      }
      for(let i = start; i < G; i++){
        if(++checks > LIMIT){ aborted = true; return; }
        const D2 = new Int32Array(W32); let n = 0, bad = false;
        for(let k = 0; k < W32; k++) D2[k] = D[k] & gs[i].dm[k];
        for(const c of chosen){
          const m = ok[c][i];
          if(m === null){ bad = true; break; }
          for(let k = 0; k < W32; k++) D2[k] &= m[k];
        }
        if(bad) continue;
        for(let k = 0; k < W32; k++) n += pc32(D2[k]);
        if(n < d) continue;
        chosen.push(i); rec(i + 1, chosen, D2); chosen.pop();
        if(aborted) return;
      }
    }
    // ok[c][i] is only filled for c < i (chosen indices are increasing)
    rec(0, [], fullD);
    if(aborted) return null;
    const out = [];
    for(const tuple of cases){
      const imgs = tuple.map(k => gs[k].img);
      const inD = new Uint8Array(N); let D = null;
      for(const id of activeIds){ let good = true; for(const g of imgs){ const a = g[id]; if(a < 0 || a === id){ good = false; break; } } if(good) inD[id] = 1; }
      for(let a = 0; a < imgs.length && true; a++) for(let b = a + 1; b < imgs.length; b++) for(const id of activeIds) if(inD[id] && imgs[a][id] === imgs[b][id]) inD[id] = 0;
      const Dlist = activeIds.filter(id => inD[id]);
      const inv = [null], img = [null];
      for(const g of imgs){ const iv = new Int32Array(N).fill(-1); for(const id of Dlist) iv[g[id]] = id; inv.push(iv); img.push(g); }
      out.push({ K, d, anc: [t0].concat(tuple.map(k => gs[k].q)), img, inv, inD, Dlist, aBuf: new Int8Array(N) });
    }
    return { cases: out, t0, checks };
  }
  // the facts a case adds at its start: the K anchors are different pieces; a tile that cannot have label i is not in the piece of anchor i
  function isoKEnter(cs){
    const K = cs.K, anc = cs.anc;
    for(let i = 0; i < K; i++) for(let j = i + 1; j < K; j++) forbidden.push([anc[i], anc[j], 'match-iso']);
    for(const x of activeIds) for(let i = 0; i < K; i++){
      const y = i === 0 ? x : cs.inv[i][x];
      if(y < 0 || !cs.inD[y]) if(x !== anc[i]) forbidden.push([x, anc[i], 'match-iso']);
    }
  }
  function isoKStep(dmap){
    const cs = isoK, K = cs.K, anc = cs.anc, d = cs.d, a = cs.aBuf, D = cs.Dlist, inD = cs.inD, r = new Array(K);
    for(let i = 0; i < K; i++) r[i] = find(anc[i]);
    const tileOf = (y, i) => i === 0 ? y : cs.img[i][y];
    const known0 = (z, i) => {                                   // z is known NOT to be in piece i
      const rz = find(z); if(rz === r[i]) return false;
      for(let j = 0; j < K; j++) if(j !== i && rz === r[j]) return true;
      const st = dmap.get(rz); return !!(st && st.has(r[i]));
    };
    // 1. a_y from what is known about the K tiles y, g_1(y) .. g_{K-1}(y): 1 = in A, 0 = not, -1 = open
    for(const y of D){
      let one = false, zero = false;
      for(let i = 0; i < K; i++){ const z = tileOf(y, i); if(find(z) === r[i]) one = true; else if(known0(z, i)) zero = true; }
      if(one && zero){ why = 'match-iso'; return null; }
      a[y] = one ? 1 : zero ? 0 : -1;
    }
    // 2. exact cover + |A| = d, to a fixpoint
    for(let guard = 0; guard < 64; guard++){
      let changed = false;
      for(const x of activeIds){
        let cnt = 0, last = -1, ones = 0;
        for(let i = 0; i < K; i++){
          const y = i === 0 ? x : cs.inv[i][x];
          if(y < 0 || !inD[y] || a[y] === 0) continue;
          cnt++; last = y; if(a[y] === 1) ones++;
        }
        if(cnt === 0 || ones > 1){ why = 'match-iso'; return null; }
        if(ones === 1){
          for(let i = 0; i < K; i++){ const y = i === 0 ? x : cs.inv[i][x]; if(y >= 0 && inD[y] && a[y] === -1){ a[y] = 0; changed = true; } }
        } else if(cnt === 1){ a[last] = 1; changed = true; }
      }
      let ones = 0, open = 0;
      for(const y of D){ if(a[y] === 1) ones++; else if(a[y] === -1) open++; }
      if(ones > d || ones + open < d){ why = 'match-iso'; return null; }
      if(open > 0){
        if(ones === d){ for(const y of D) if(a[y] === -1) a[y] = 0; changed = true; }
        else if(ones + open === d){ for(const y of D) if(a[y] === -1) a[y] = 1; changed = true; }
      }
      if(!changed) break;
    }
    // 3. write back: first the 'not in piece' facts (they are read against the groups as they are now), then the unions
    let any = false;
    for(const y of D){
      if(a[y] !== 0) continue;
      for(let i = 0; i < K; i++){ const z = tileOf(y, i); if(z !== anc[i] && !known0(z, i)){ forbidden.push([z, anc[i], 'match-iso']); any = true; } }
    }
    for(const y of D){
      if(a[y] !== 1) continue;
      for(let i = 0; i < K; i++){ const z = tileOf(y, i); if(find(z) !== find(anc[i])){ union(z, anc[i]); any = true; } }
    }
    const out = []; if(any) out.again = true;
    return out;
  }
  // v52: gemini-iso (see patch_core52.py)
  let gemIso = null;                                    // inside a case: { a, b, img, inv }
  const GEM_FS = [(x, y) => [x, y], (x, y) => [-x, y], (x, y) => [x, -y], (x, y) => [-x, -y], (x, y) => [y, x], (x, y) => [-y, x], (x, y) => [y, -x], (x, y) => [-y, -x]];
  function gemNot(z, r, other, dmap){ const rz = find(z); if(rz === r) return false; if(rz === other) return true; const st = dmap && dmap.get(rz); return !!(st && st.has(r)); }
  function gemDmap(){
    const dm = new Map(), add = (x, y) => { if(!dm.has(x)) dm.set(x, new Set()); dm.get(x).add(y); };
    for(const e of edges){ if(e.state !== 1) continue; const ra = find(e.a), rb = find(e.b); if(ra !== rb){ add(ra, rb); add(rb, ra); } }
    for(const [fa, fb] of forbidden){ const ra = find(fa), rb = find(fb); if(ra !== rb){ add(ra, rb); add(rb, ra); } }
    return dm;
  }
  const forcedIso = [];                                       // v155: orientations the probe found forced (one case left), applied by propagate
  function gemIsoCases(geIn){                                 // v155: geIn = the Gemini pair to split (default: the first one open)
    if(ruleMatch || opts.gemIso === false) return null;
    let ge = geIn || null;
    if(!ge) for(const g of gdAll) if(g.gem && find(g.a) !== find(g.b)){ ge = g; break; }
    if(!ge) return null;
    const dm = gemDmap(), rA = find(ge.a), rB = find(ge.b), mA = members.get(rA), mB = members.get(rB), out = [];
    const ax = ge.a % w, ay = (ge.a - ax) / w;
    for(const f of GEM_FS){
      const [fx, fy] = f(ax, ay);
      for(const t of activeIds){
        if(find(t) === rA || gemNot(t, rB, rA, dm)) continue;
        const tx = t % w - fx, ty = (t - t % w) / w - fy;
        const img = new Int32Array(N).fill(-1), inv = new Int32Array(N).fill(-1);
        for(const id of activeIds){
          const x = id % w, [gx0, gy0] = f(x, (id - x) / w), gx = gx0 + tx, gy = gy0 + ty;
          if(gx >= 0 && gx < w && gy >= 0 && gy < h && ctx.isActive(gx, gy)){ const q = gy * w + gx; img[id] = q; inv[q] = id; }
        }
        let ok = true;
        for(const x of mA){ const y = img[x]; if(y < 0 || find(y) === rA || gemNot(y, rB, rA, dm)){ ok = false; break; } }
        if(ok) for(const x of mB){ const y = inv[x]; if(y < 0 || find(y) === rB || gemNot(y, rA, rB, dm)){ ok = false; break; } }
        if(ok) out.push({ a: ge.a, b: ge.b, img, inv });
      }
    }
    return out;
  }
  function gemIsoStep(dmap){
    const cs = gemIso, rA = find(cs.a), rB = find(cs.b);
    if(rA === rB){ why = 'gemini-iso'; return null; }
    const uni = [], forb = [];
    for(const id of activeIds){
      const r = find(id), y = cs.img[id], z = cs.inv[id];
      if(r === rA){                                                 // in A: its image is in B
        if(y < 0 || find(y) === rA || gemNot(y, rB, rA, dmap)){ why = 'gemini-iso'; return null; }
        if(find(y) !== rB) uni.push([y, cs.b]);
      } else if(gemNot(id, rA, rB, dmap)){                          // not in A: its image is not in B
        if(y >= 0 && !gemNot(y, rB, rA, dmap)){ if(find(y) === rB){ why = 'gemini-iso'; return null; } forb.push([y, cs.b]); }
      } else if(y < 0 || (y >= 0 && gemNot(y, rB, rA, dmap))) forb.push([id, cs.a]);       // image off the board / known not in B: not in A
      if(r === rB){                                                 // in B: its preimage is in A
        if(z < 0 || find(z) === rB || gemNot(z, rA, rB, dmap)){ why = 'gemini-iso'; return null; }
        if(find(z) !== rA) uni.push([z, cs.a]);
      } else if(gemNot(id, rB, rA, dmap)){
        if(z >= 0 && !gemNot(z, rA, rB, dmap)){ if(find(z) === rA){ why = 'gemini-iso'; return null; } forb.push([z, cs.a]); }
      } else if(z < 0 || (z >= 0 && gemNot(z, rA, rB, dmap))) forb.push([id, cs.b]);
    }
    let any = false;
    for(const [x, y] of forb){ if(find(x) === find(y)){ why = 'gemini-iso'; return null; } forbidden.push([x, y, 'gemini-iso']); any = true; }
    {                                                                // a group or union across regions closed in by walls is impossible (other rules assume it never happens;
      const reg = new Int32Array(N).fill(-1), q = new Int32Array(N);  //  a union of two far tiles can be cut apart by walls decided later)
      for(const s0 of activeIds){
        if(reg[s0] >= 0) continue;
        let qh = 0, qt = 0; q[qt++] = s0; reg[s0] = s0;
        while(qh < qt){ const u = q[qh++]; for(const { e, o } of adjE[u]){ if(e.state === 1 || reg[o] >= 0) continue; reg[o] = s0; q[qt++] = o; } }
      }
      for(const [, mem] of members) for(let i = 1; i < mem.length; i++) if(reg[mem[i]] !== reg[mem[0]]){ why = 'gemini-iso'; return null; }
      for(const [x, y] of uni){ if(reg[x] !== reg[y]){ why = 'gemini-iso'; return null; } }
    }
    for(const [x, y] of uni){ if(find(x) !== find(y)){ union(x, y); any = true; } }
    const out = []; if(any) out.again = true;
    return out;
  }
  // v46: match-iso (see patch_core46.py)
  let isoCase = null;                                   // inside an isometry case: { lab, pairs }
  function isoCases(){
    const out = [], B = w + h;
    const fs = [(x, y) => [x, y], (x, y) => [-x, y], (x, y) => [x, -y], (x, y) => [-x, -y], (x, y) => [y, x], (x, y) => [-y, x], (x, y) => [y, -x], (x, y) => [-y, -x]];
    const nxt = new Int32Array(N), prv = new Int32Array(N), lab = new Int8Array(N), vis = new Uint8Array(N);
    for(const f of fs) for(let tx = -B; tx <= B; tx++) for(let ty = -B; ty <= B; ty++){
      nxt.fill(-1); prv.fill(-1); lab.fill(0); vis.fill(0);
      let bad = false;
      for(const id of activeIds){
        const x = id % w, y = (id - x) / w, fx = f(x, y), gx = fx[0] + tx, gy = fx[1] + ty;
        if(gx >= 0 && gx < w && gy >= 0 && gy < h && ctx.isActive(gx, gy)){ const q = gy * w + gx; if(q === id){ bad = true; break; } nxt[id] = q; prv[q] = id; }
      }
      if(bad) continue;
      for(const id of activeIds){                                   // chains: first tile has no preimage -> A, labels alternate, last must be B
        if(prv[id] !== -1) continue;
        let cnt = 0, cur = id;
        while(cur !== -1){ lab[cur] = (cnt % 2 === 0) ? 1 : 2; vis[cur] = 1; cnt++; cur = nxt[cur]; }
        if(cnt % 2 === 1){ bad = true; break; }
      }
      if(bad) continue;
      for(const id of activeIds){                                   // cycles: even length
        if(vis[id]) continue;
        let cnt = 0, cur = id;
        do { vis[cur] = 1; cnt++; cur = nxt[cur]; } while(cur !== id && cur !== -1);
        if(cur === -1 || cnt % 2 === 1){ bad = true; break; }
      }
      if(bad) continue;
      const pairs = [];
      for(const e of edges){
        const qa = nxt[e.a], qb = nxt[e.b];
        if(qa < 0 || qb < 0) continue;
        const e2 = edgeBetween(qa % w, (qa - qa % w) / w, qb % w, (qb - qb % w) / w);
        if(e2 && e2 !== e) pairs.push(e.idx, e2.idx);
      }
      out.push({ lab: Int8Array.from(lab), pairs });
    }
    return out;
  }
  function isoStep(){
    const out = [], P = isoCase.pairs;
    for(let i = 0; i < P.length; i += 2){
      const e1 = edges[P[i]], e2 = edges[P[i + 1]];
      if(e1.state === e2.state) continue;
      if(e1.state !== 0 && e2.state !== 0){ why = 'match-iso'; return null; }
      const src = e1.state !== 0 ? e1 : e2, dst = src === e1 ? e2 : e1;
      dst.state = src.state; if(dst.state === 2) union(dst.a, dst.b);
      out.push({ e: dst, value: dst.state === 1 ? 'wall' : 'same', rule: 'match-iso' });
    }
    return out;
  }
  // v42: the wall budget  b + T + 2X <= 2(Kmax-1)  (see the header of patch_core42.py: b = wall ends on the outline, T/X = inner corners with 3 / 4 walls); tag euler-count
  function eulerStep(){
    eDeg.fill(0);
    let lhs = 0;
    for(const e of edges){
      if(e.state !== 1) continue;
      if(eVert[e.v1]) lhs++; else { if(eDeg[e.v1] >= 2) lhs++; eDeg[e.v1]++; }
      if(eVert[e.v2]) lhs++; else { if(eDeg[e.v2] >= 2) lhs++; eDeg[e.v2]++; }
    }
    const budget = eulerBudget;
    if(lhs > budget){ why = 'euler-count'; return null; }
    const slack = budget - lhs, out = [];
    for(const e of spots){
      if(e.state !== 0) continue;
      const cost = (eVert[e.v1] || eDeg[e.v1] >= 2 ? 1 : 0) + (eVert[e.v2] || eDeg[e.v2] >= 2 ? 1 : 0);   // what a wall here would add to the left side
      if(cost > slack){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'euler-count' }); }
    }
    return out;
  }
  // v44: colour-count (see patch_core44.py)
  function colourStep(dmap){
    const K = matchRestrict ? Math.round(ctx.totalActive / matchRestrict[0]) : ctx.pieceCapMax;
    if((K !== 2 && K !== 3) || dmap.size === 0 || opts.colour === false) return [];
    const out = [];
    if(K === 2){
      const col = new Map(), comp = new Map(); let cn = 0;
      for(const s0 of dmap.keys()){
        if(col.has(s0)) continue;
        col.set(s0, 0); comp.set(s0, cn);
        const st = [s0];
        while(st.length){
          const u = st.pop();
          for(const v of dmap.get(u)){
            if(!col.has(v)){ col.set(v, 1 - col.get(u)); comp.set(v, cn); st.push(v); }
            else if(col.get(v) === col.get(u)){ why = 'colour-count'; return null; }
          }
        }
        cn++;
      }
      for(const e of spots){
        if(e.state !== 0) continue;
        const ra = find(e.a), rb = find(e.b);
        if(ra === rb || !col.has(ra) || !col.has(rb) || comp.get(ra) !== comp.get(rb)) continue;
        if(col.get(ra) === col.get(rb)){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'colour-count' }); }
        else { e.state = 1; out.push({ e, value: 'wall', rule: 'colour-count' }); }
      }
      return out;
    }
    const reps = [...dmap.keys()];
    for(const a of reps) for(const b of dmap.get(a)) if(b > a) for(const c of dmap.get(b)) if(c > b && dmap.get(a).has(c)){
      for(const g of reps){
        if(g === a || g === b || g === c) continue;
        const ng = dmap.get(g), na = ng.has(a), nb = ng.has(b), nc = ng.has(c), n = (na ? 1 : 0) + (nb ? 1 : 0) + (nc ? 1 : 0);
        if(n === 3){ why = 'colour-count'; return null; }
        if(n === 2){
          const m = !na ? a : !nb ? b : c;
          for(const e of spots){
            if(e.state !== 0) continue;
            const ra = find(e.a), rb = find(e.b);
            if((ra === g && rb === m) || (ra === m && rb === g)){ e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'colour-count' }); }
          }
        }
      }
    }
    return out;
  }
  function bridgeStep(){
    if(!asReady) asInit();
    if(bridgeOn === null){ bridgeOn = false; for(let z = 1; z <= N; z++) if(!asAllowed[z]) bridgeOn = true; }
    if(!bridgeOn) return [];
    const tin = new Int32Array(N).fill(-1), low = new Int32Array(N), sub = new Int32Array(N), par = new Int32Array(N).fill(-1), parE = new Array(N).fill(null), it = new Int32Array(N);
    let timer = 0;
    const order = [];                                            // dfs order of each component's root
    const compSize = new Map(), compOf = new Int32Array(N).fill(-1);
    for(const root of activeIds){
      if(tin[root] >= 0) continue;
      const stack = [root]; tin[root] = low[root] = timer++; sub[root] = 1;
      const visit = [root];
      while(stack.length){
        const u = stack[stack.length - 1], list = adjE[u];
        if(it[u] < list.length){
          const { e, o } = list[it[u]++];
          if(e.state === 1 || e === parE[u]) continue;
          if(tin[o] < 0){ tin[o] = low[o] = timer++; sub[o] = 1; par[o] = u; parE[o] = e; stack.push(o); visit.push(o); }
          else if(tin[o] < low[u]) low[u] = tin[o];
        } else {
          stack.pop();
          const p = par[u];
          if(p >= 0){ if(low[u] < low[p]) low[p] = low[u]; sub[p] += sub[u]; }
        }
      }
      compSize.set(root, sub[root]);
      for(const t of visit) compOf[t] = root;
      order.push([root, visit]);
    }
    for(const [root, visit] of order){
      const n = compSize.get(root);
      for(const c of visit){
        const p = par[c]; if(p < 0) continue;
        const e = parE[c];
        if(e.state !== 0 || low[c] <= tin[p]) continue;          // not an open bridge
        const nB = sub[c], nA = n - nB;
        // tiles of the two end groups on each side (a group may hold tiles that do not touch: count them where they are)
        const gs = find(p) === find(c) ? [find(p)] : [find(p), find(c)];
        let gA = 0, gB = 0, skip = false;
        for(const g of gs) for(const t of members.get(g)){
          if(compOf[t] !== root){ skip = true; break; }
          if(tin[t] >= tin[c] && tin[t] < tin[c] + sub[c]) gB++; else gA++;
        }
        if(skip) continue;
        // wall: both sides coverable
        const wallOk = asCover[nA] === 1 && asCover[nB] === 1;
        // same: one piece with a tiles in A and b in B
        let sameOk = false;
        const As = [], Bs = [];
        for(let a = gA; a <= nA; a++) if(asCover[nA - a]) As.push(a);
        for(let b = gB; b <= nB; b++) if(asCover[nB - b]) Bs.push(b);
        outer: for(const a of As) for(const b of Bs){ const z = a + b; if(z <= N && asAllowed[z]){ sameOk = true; break outer; } }
        if(!wallOk && !sameOk){ why = 'bridge-count'; return null; }
        if(!wallOk){ e.state = 2; union(e.a, e.b); return [{ e, value: 'same', rule: 'bridge-count' }]; }
        if(!sameOk){ e.state = 1; return [{ e, value: 'wall', rule: 'bridge-count' }]; }
      }
    }
    return [];
  }

  // ---- area-rel: walls that compare sizes ----
  // lt / gt: the piece on one side is smaller / bigger; diffN: the sizes differ by exactly N (0 = equal); gemini (same shape) means equal sizes.
  // Every group on such a wall keeps the list of sizes it can still have (starting from need..cap, which already knows the size rules, the
  // numbers, the stamps ...). A size with no partner across the wall is dropped. The walls themselves are physical barriers, so the two sides
  // are always different pieces.
  const relEdges = [];
  for(const se of (specialEdges || [])){
    const kind = se.kind === 'gemini' ? 'diff' : se.kind;
    if(kind !== 'lt' && kind !== 'gt' && kind !== 'diff') continue;
    if(!ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    relEdges.push({ a: cid(se.c1, se.r1), b: cid(se.c2, se.r2), kind, value: se.kind === 'gemini' ? 0 : (se.value || 0) });
  }
  const relOn = relEdges.length > 0;
  capAllOn = opts.reachCapAll !== false && opts.reachCap !== false && (ruleMatch || ctx.heteroRule || mingleModes.length > 0);   // v140
  // ============================================================================================================
  // v29: gemini / delta walls and polyomino stamps (the "not done" idea of v27 / v28). A gemini wall is a real wall (two different pieces) with the
  // SAME shape on both sides; a delta wall has DIFFERENT shapes. So a piece that holds a stamp pins the shape of the piece across a gemini wall
  // (derived stamp, dStamp: tile -> stamp index + 1, rebuilt at the start of every pass, never kept across a probe rollback), two different pinned
  // shapes across a gemini wall are impossible, and the same pinned shape on both sides of a delta wall is impossible.
  // Derived stamps only go into pieceInfo (size, shape fit, bank fit); the stamp placement logic and "same stamp = one piece" look at real stamps only.
  //   gemini-shape  two different shapes are pinned on the two sides of a same-shape wall
  //   delta-shape   the same shape is pinned on both sides of a different-shape wall
  // ============================================================================================================
  const gdEdges = [];
  if(stampList.length > 0) for(const se of (specialEdges || [])){
    if((se.kind !== 'gemini' && se.kind !== 'delta') || !ctx.isActive(se.c1, se.r1) || !ctx.isActive(se.c2, se.r2)) continue;
    gdEdges.push({ a: cid(se.c1, se.r1), b: cid(se.c2, se.r2), gem: se.kind === 'gemini' });
  }
  if(gdEdges.length > 0) dStamp = new Int16Array(N);
  function derivePrepare(){
    dStamp.fill(0);
    const stampOf = rep => { const mem = members.get(rep); for(let i = 0; i < mem.length; i++){ const s = stampAt[mem[i]] || dStamp[mem[i]]; if(s) return s; } return 0; };
    for(let round = 0; round < 8; round++){
      let changed = false;
      for(const ge of gdEdges){
        const ra = find(ge.a), rb = find(ge.b);
        if(ra === rb) continue;
        const sa = stampOf(ra), sb = stampOf(rb);
        if(ge.gem){
          if(sa && sb){ if(sa !== sb){ why = 'gemini-shape'; return false; } }
          else if(sa || sb){ const to = members.get(sa ? rb : ra), s = sa || sb; for(let i = 0; i < to.length; i++) dStamp[to[i]] = s; changed = true; }
        } else if(sa && sb && sa === sb){ why = 'delta-shape'; return false; }
      }
      if(!changed) break;
    }
    return true;
  }
  const extraOn = relOn;                                 // v28 facts (relExtra): all walls that compare sizes
  // sizes as bits of a BigInt: bit k = "a piece of k tiles". lt / gt / diffN then cost a few shifts per wall instead of a loop over every size
  const relUsable = RI ? RI.usable.reduce((m, z) => m | (1n << BigInt(z)), 0n) : null;
  const bitLo = m => (m & -m).toString(2).length - 1, bitHi = m => m.toString(2).length - 1;
  // keep the sizes of X that some size of Y supports (flip: X belongs to the SECOND tile of the wall); returns the new X
  function relPrune(X, Y, kind, value, flip){
    if(flip) kind = kind === 'lt' ? 'gt' : kind === 'gt' ? 'lt' : kind;
    if(Y === 0n) return 0n;
    if(kind === 'lt') return X & ((1n << BigInt(bitHi(Y))) - 1n);                                  // x < the biggest y
    if(kind === 'gt') return X & ~((1n << BigInt(bitLo(Y) + 1)) - 1n);                              // x > the smallest y
    const v = BigInt(value);
    return X & ((Y << v) | (Y >> v));                                                              // x = y +- N
  }
  // ============================================================================================================
  // v28: more facts about the walls that compare sizes (relEdges, see v27). Holds in EVERY valid tiling.
  //   Two pieces on the two sides of such a wall are always two different pieces (a piece can not hold both sides of a wall), and a piece
  //   lies inside ONE region closed in by decided walls, so the pieces of a region share its tiles:
  //   area-chain   smaller / bigger walls that chain (A < B < C ...): the pieces of one chain are pairwise different pieces with different
  //                sizes, so a chain of k pieces needs at least lo(A) + lo(B) + ... tiles (lo = the smallest size left for each piece, which
  //                already counts the chain: 1, 2, 3, 4 for a chain of four). More than the region has = impossible; and every piece of the
  //                chain gets at most (region - the smallest sizes of the others on its chain). A loop A < B < ... < A is impossible.
  //                The same budget holds for the two sides of any wall that compares sizes: the larger side of a differ-by-N wall (N = 0:
  //                same size, same shape) has at most (region + N) / 2 tiles.
  //   area-parity  differ-by-N walls: an odd N flips "even / odd number of tiles", an even N keeps it. Pieces that hang together through such
  //                walls form one parity class; a loop with an odd number of odd differences is impossible, and a piece that can only be even
  //                (or odd) pins the whole class.
  // ============================================================================================================
  const chainOn = relEdges.some(r => r.kind === 'lt' || r.kind === 'gt');
  const parityEdges = relEdges.filter(r => r.kind === 'diff');
  let bitsEven = 0n, bitsOdd = 0n;
  if(parityEdges.length > 0) for(let k = 0; k <= N + 2; k++){ if(k & 1) bitsOdd |= 1n << BigInt(k); else bitsEven |= 1n << BigInt(k); }
  const lowMask = k => (1n << BigInt(k + 1)) - 1n;                       // sizes 0..k
  function regionLabels(){                                               // region of every tile (closed in by walls), and the tiles of each
    const comp = new Int32Array(N).fill(-1), size = []; let k = 0;
    for(const start of activeIds){
      if(comp[start] >= 0) continue;
      const q = [start]; comp[start] = k;
      for(let qi = 0; qi < q.length; qi++) for(const { e, o } of adjE[q[qi]]){ if(e.state === 1 || comp[o] >= 0) continue; comp[o] = k; q.push(o); }
      size.push(q.length); k++;
    }
    return { comp, size };
  }
  // returns null = impossible (why is set), else true when some list of sizes got shorter
  function relExtra(dom, getDom, dmap){
    let changed = false;
    for(const [r0, d0] of dom) if(d0 === 0n){ why = 'area-rel'; markAt(why, members.get(r0) || []); return null; }
    const setDom = (rep, d, tag) => { const old = getDom(rep); if(d === old) return true; if(d === 0n){ why = tag; markAt(why, members.get(rep) || []); return false; } dom.set(rep, d); changed = true; return true; };
    // ---- area-parity ----
    if(parityEdges.length > 0){
      const par = new Map();                                             // rep -> { root, flip } with path compression
      const findP = rep => {
        let p = par.get(rep); if(p === undefined){ p = { root: rep, flip: 0 }; par.set(rep, p); return p; }
        if(p.root === rep) return p;
        const q = findP(p.root); p.flip ^= q.flip; p.root = q.root; return p;
      };
      for(const re of parityEdges){
        const ra = find(re.a), rb = find(re.b); if(ra === rb) continue;
        const pa = findP(ra), pb = findP(rb), f = re.value & 1;
        if(pa.root === pb.root){ if((pa.flip ^ pb.flip) !== f){ why = 'area-parity'; return null; } continue; }
        // join the root of b under the root of a
        const rootA = pa.root, rootB = pb.root, g = pa.flip ^ pb.flip ^ f, eb = par.get(rootB);
        eb.root = rootA; eb.flip = g;
      }
      const classes = new Map();                                          // root -> allowed parity of the root (bit 0 = even, bit 1 = odd)
      for(const rep of [...par.keys()]){
        const p = findP(rep), d = getDom(rep);
        let allowed = 0;                                                  // parities this piece can still have
        if(d & bitsEven) allowed |= 1; if(d & bitsOdd) allowed |= 2;
        if(p.flip) allowed = ((allowed & 1) << 1) | ((allowed & 2) >> 1); // as seen from the root
        classes.set(p.root, (classes.has(p.root) ? classes.get(p.root) : 3) & allowed);
      }
      for(const v of classes.values()) if(v === 0){ why = 'area-parity'; return null; }
      for(const rep of [...par.keys()]){
        const p = findP(rep), a = classes.get(p.root); if(a === 3) continue;
        let want = p.flip ? ((a & 1) << 1) | ((a & 2) >> 1) : a;          // back to this piece
        const keep = (want & 1 ? bitsEven : 0n) | (want & 2 ? bitsOdd : 0n);
        if(!setDom(rep, getDom(rep) & keep, 'area-parity')) return null;
      }
    }
    // ---- area-chain: the tiles of the region ----
    if(!inProbe && (chainOn || parityEdges.length > 0)){
      const { comp, size } = regionLabels();
      const regOf = rep => comp[members.get(rep)[0]];
      const succ = new Map(), preds = new Map(), nodes = new Set();
      for(const re of relEdges){
        const ra = find(re.a), rb = find(re.b); if(ra === rb) continue;
        if(re.kind === 'diff'){                                           // pair budget: a different piece on the other side of the wall
          const R = size[regOf(ra)];
          if(regOf(ra) !== regOf(rb)) continue;
          const top = Math.floor((R + re.value) / 2);                     // bigger side m + N with 2m + N <= R
          for(const rep of [ra, rb]){ const d = getDom(rep); if(bitHi(d) > top && !setDom(rep, d & lowMask(top), 'area-chain')) return null; }
          continue;
        }
        const [lo, hi] = re.kind === 'lt' ? [ra, rb] : [rb, ra];          // lo < hi
        if(regOf(lo) !== regOf(hi)) continue;
        if(!succ.has(lo)) succ.set(lo, []); succ.get(lo).push(hi);
        if(!preds.has(hi)) preds.set(hi, []); preds.get(hi).push(lo);
        nodes.add(lo); nodes.add(hi);
      }
      if(nodes.size > 0){
        // topological order (a loop of < walls is impossible)
        const state = new Map(), order = [];
        const visit = v => {                                              // iterative DFS: 1 = on the stack, 2 = done
          const stack = [[v, 0]]; state.set(v, 1);
          while(stack.length){
            const top = stack[stack.length - 1], nx = succ.get(top[0]) || [];
            if(top[1] < nx.length){ const w = nx[top[1]++]; const s = state.get(w); if(s === 1) return false; if(s === undefined){ state.set(w, 1); stack.push([w, 0]); } }
            else { state.set(top[0], 2); order.push(top[0]); stack.pop(); }
          }
          return true;
        };
        for(const v of nodes) if(state.get(v) === undefined && !visit(v)){ why = 'area-chain'; return null; }
        order.reverse();                                                  // smallest first
        const lo = new Map(); for(const v of nodes) lo.set(v, bitLo(getDom(v)));
        const F = new Map(), B = new Map();
        for(const v of order){ let m = 0; for(const u of preds.get(v) || []) m = Math.max(m, F.get(u)); F.set(v, lo.get(v) + m); }
        for(let i = order.length - 1; i >= 0; i--){ const v = order[i]; let m = 0; for(const w of succ.get(v) || []) m = Math.max(m, B.get(w)); B.set(v, lo.get(v) + m); }
        for(const v of nodes){
          const R = size[regOf(v)], others = F.get(v) + B.get(v) - 2 * lo.get(v);   // the smallest sizes of the other pieces on its chain
          if(F.get(v) + B.get(v) - lo.get(v) > R){ why = 'area-chain'; return null; }
          const d = getDom(v), top = R - others;
          if(bitHi(d) > top && !setDom(v, d & lowMask(top), 'area-chain')) return null;
        }
      }
    }
    if(!inProbe && relEdges.length >= 2){ const hs = hallStep(getDom, setDom, dmap); if(hs === null) return null; if(hs) changed = true; }      // v30: pigeonhole / Hall
    return changed;
  }
  // ============================================================================================================
  // v30: PIGEONHOLE (the "not done" idea of v28 / v29). Everything here holds in EVERY valid tiling.
  // What is known about pieces inside ONE region closed in by walls (they share its tiles):
  //   - two sides of a wall that compares sizes are two different pieces; so are two groups with a decided wall / forbidden pair between them (dmap)
  //   - smaller / bigger (also through chains) and differ-by-N (N >= 1) say the SIZES differ, so those pieces are different pieces anyway
  //   - same size / same shape (differ-by-0) walls chain: A = B and B = C means A, B, C have ONE size (an "equal class")
  // From that:
  //   equal class    m of its pieces are known to be pairwise different pieces (a clique of walls): m * size <= the tiles of the region,
  //                  so the size is at most floor(region / m)
  //   all-different  a set of classes whose sizes are pairwise different (a clique of smaller / bigger / differ walls) takes pairwise different
  //                  sizes. Hall: k classes whose sizes together can only come from fewer than k values = impossible; exactly k values =
  //                  those values belong to them and are taken away from the others
  //   budget         the cheapest way to give the clique distinct sizes (class weight = its m pieces) must fit into the region: more than
  //                  the region has = impossible, and every class gets at most (region - the cheapest sizes of the others) / m
  //   conflict       a smaller / bigger / differ-by-N (N >= 1) wall between two pieces of ONE equal class
  // Tag: area-hall (RULE_TAGS / WHY_TEXT). Only top-level passes (`!inProbe`), like area-chain.
  // ============================================================================================================
  const HALL_MAX_K = 8;                                                    // classes per clique that get the exact subset table (2^8 = 256)
  const popBits = m => { let n = 0; while(m){ m &= m - 1n; n++; } return n; };
  function hallStep(getDom, setDom, dmap){
    const { comp, size } = regionLabels();
    const regOf = rep => comp[members.get(rep)[0]];
    // 1. equal classes (union-find over same-size walls inside one region)
    const par = new Map();
    const fnd = r => { let p = par.get(r); if(p === undefined || p === r) return r; p = fnd(p); par.set(r, p); return p; };
    const nodes = new Set(), edges = [];
    for(const re of relEdges){
      const ra = find(re.a), rb = find(re.b); if(ra === rb || regOf(ra) !== regOf(rb)) continue;
      nodes.add(ra); nodes.add(rb); edges.push({ ra, rb, kind: re.kind, value: re.value });
      if(re.kind === 'diff' && re.value === 0){ const x = fnd(ra), y = fnd(rb); if(x !== y) par.set(x, y); }
    }
    if(edges.length < 2) return false;
    const classes = new Map();                                              // class root -> reps
    for(const r of nodes){ const c = fnd(r); if(!classes.has(c)) classes.set(c, []); classes.get(c).push(r); }
    // 2. which classes differ in size (direct walls, and the closure of < walls); a differ wall inside one class is a conflict
    const cl = [...classes.keys()], idx = new Map(cl.map((c, i) => [c, i])), K = cl.length;
    const differ = Array.from({ length: K }, () => new Uint8Array(K)), less = Array.from({ length: K }, () => new Uint8Array(K));
    for(const { ra, rb, kind, value } of edges){
      const i = idx.get(fnd(ra)), j = idx.get(fnd(rb));
      if(kind === 'diff' && value === 0) continue;
      if(i === j){ why = 'area-hall'; return null; }
      differ[i][j] = differ[j][i] = 1;
      if(kind === 'lt') less[i][j] = 1; else if(kind === 'gt') less[j][i] = 1;
    }
    for(let k = 0; k < K; k++) for(let i = 0; i < K; i++) if(less[i][k]) for(let j = 0; j < K; j++) if(less[k][j]) less[i][j] = 1;
    for(let i = 0; i < K; i++){ if(less[i][i]){ why = 'area-hall'; return null; } for(let j = 0; j < K; j++) if(less[i][j]) differ[i][j] = differ[j][i] = 1; }
    // 3. weight of a class = the most of its pieces that are known pairwise different (greedy cliques), domain = what every piece of it can be
    const weight = new Array(K).fill(1), domOf = new Array(K);
    for(let i = 0; i < K; i++){
      const reps = classes.get(cl[i]); let d = -1n;
      for(const r of reps){ const x = getDom(r); d = d === -1n ? x : (d & x); }
      domOf[i] = d;
      const g = reps.length; if(g < 2) continue;
      let best = 1;
      for(let st = 0; st < Math.min(g, 8); st++){
        const cq = [reps[st]];
        for(let j = 0; j < g; j++){ if(j === st) continue; const r = reps[j]; if(cq.every(c => { const dm = dmap && dmap.get(c); return dm && dm.has(r); })) cq.push(r); }
        if(cq.length > best) best = cq.length;
      }
      weight[i] = best;
    }
    // 4. maximal cliques of "sizes differ" per region (Bron-Kerbosch, small graphs only)
    const byReg = new Map();
    for(let i = 0; i < K; i++){ const rg = regOf(classes.get(cl[i])[0]); if(!byReg.has(rg)) byReg.set(rg, []); byReg.get(rg).push(i); }
    let changed = false;
    const apply = (i, d, tag) => {                                          // narrow every piece of class i to d
      for(const r of classes.get(cl[i])){ const old = getDom(r), nd = old & d; if(nd !== old && !setDom(r, nd, tag)) return false; if(nd !== old) changed = true; }
      return true;
    };
    for(const [rg, list] of byReg){
      if(list.length > 40) continue;
      const R = size[rg], cliques = [];
      const bk = (Rr, P, X) => {
        if(cliques.length > 200) return;
        if(P.length === 0 && X.length === 0){ cliques.push(Rr); return; }
        for(const v of P.slice()){
          bk(Rr.concat(v), P.filter(u => differ[v][u]), X.filter(u => differ[v][u]));
          P.splice(P.indexOf(v), 1); X.push(v);
        }
      };
      bk([], list.slice(), []);
      for(const C of cliques){
        let wsum = 0; for(const i of C) wsum += weight[i];
        if(wsum <= 2 && C.length <= 2) continue;                           // pairs: the pair budget of area-chain already does this
        // equal-class cap: weight w of one class
        for(const i of C){
          const d = domOf[i], top = Math.floor(R / weight[i]);
          if(d === 0n){ why = 'area-hall'; return null; }
          if(bitHi(d) > top){ if(!apply(i, lowMask(top), 'area-hall')) return null; domOf[i] = domOf[i] & lowMask(top); if(domOf[i] === 0n){ why = 'area-hall'; return null; } }
        }
        if(C.length < 2) continue;
        if(C.length > HALL_MAX_K){                                          // too many for the subset table: the sum of the smallest sizes still bounds the region
          // (sizes of a clique are pairwise different: sort the lows and lift them to distinct values)
          const lows = C.map(i => ({ lo: bitLo(domOf[i]), w: weight[i] })).sort((a, b) => a.lo - b.lo); let prev = 0, tot = 0;
          for(const x of lows){ const v = Math.max(x.lo, prev + 1); tot += v * x.w; prev = v; }
          if(tot > R){ why = 'area-hall'; return null; }
          continue;
        }
        // Hall: subsets of the clique
        const k = C.length, D = C.map(i => domOf[i]);
        for(let T = 1; T < (1 << k); T++){
          let U = 0n, n = 0; for(let b = 0; b < k; b++) if(T & (1 << b)){ U |= D[b]; n++; }
          if(n < 2) continue;
          const pc = popBits(U);
          if(pc < n){ why = 'area-hall'; return null; }
          if(pc === n) for(let b = 0; b < k; b++) if(!(T & (1 << b)) && (D[b] & U) !== 0n){
            if(!apply(C[b], ~U, 'area-hall')) return null; D[b] &= ~U; if(D[b] === 0n){ why = 'area-hall'; return null; }
          }
        }
        for(let b = 0; b < k; b++) domOf[C[b]] = D[b];
        // budget: cheapest weighted assignment of distinct sizes (value-by-value table over subsets)
        let U = 0n; for(const d of D) U |= d;
        const top = Math.min(bitHi(U), R), FULL = (1 << k) - 1, INF = 1e9;
        let g = new Array(1 << k).fill(INF); g[0] = 0;
        for(let u = 1; u <= top; u++){
          const bu = 1n << BigInt(u); let any = false; for(let b = 0; b < k; b++) if(D[b] & bu){ any = true; break; }
          if(!any) continue;
          const ng = g.slice();
          for(let mask = 0; mask <= FULL; mask++){
            const gv = g[mask]; if(gv >= INF) continue;
            for(let b = 0; b < k; b++){
              if((mask & (1 << b)) || !(D[b] & bu)) continue;
              const c = gv + weight[C[b]] * u, nm = mask | (1 << b);
              if(c < ng[nm]) ng[nm] = c;
            }
          }
          g = ng;
        }
        if(g[FULL] > R){ why = 'area-hall'; return null; }
        for(let b = 0; b < k; b++){
          const rest = g[FULL & ~(1 << b)];
          if(rest >= INF){ why = 'area-hall'; return null; }
          const cap = Math.floor((R - rest) / weight[C[b]]);
          if(bitHi(D[b]) > cap){ if(!apply(C[b], lowMask(cap), 'area-hall')) return null; D[b] &= lowMask(cap); if(D[b] === 0n){ why = 'area-hall'; return null; } domOf[C[b]] = D[b]; }
        }
      }
    }
    return changed;
  }
  // ---- v62: sizes used up under Mismatch (see build/patch_core62.py) ----
  let scRegion = null;
  function sizeCountStep(dom, getDom, need, capOf, dmap){
    if(!scRegion){ const { comp } = regionLabels(); scRegion = comp; }
    const reg = scRegion;
    const known = rep => {                                                     // the one size the group can have, or 0
      const d = dom.get(rep);
      if(d !== undefined){ return d !== 0n && (d & (d - 1n)) === 0n ? bitLo(d) : 0; }
      const lo = need.get(rep), hi = capOf.get(rep); return lo === hi ? lo : 0;
    };
    const apart = (a, b, k) => {
      const dm = dmap.get(a); if(dm && dm.has(b)) return true;
      const ma = members.get(a), mb = members.get(b);
      if(ma.length + mb.length > k) return true;
      if(reg[ma[0]] !== reg[mb[0]]) return true;
      let gap = Infinity;                                                      // a piece holding both needs |a| + |b| + (gap - 1) tiles
      for(const p of ma){ const px = p % w, py = (p - px) / w; for(const q of mb){ const qx = q % w, d = Math.abs(px - qx) + Math.abs(py - (q - qx) / w); if(d < gap) gap = d; } }
      return ma.length + mb.length + gap - 1 > k;
    };
    let changed = false;
    const reps = [...members.keys()];
    const kn = new Int32Array(reps.length); for(let i = 0; i < reps.length; i++) kn[i] = known(reps[i]);   // v126: once per group (updated below)
    for(let k = 1; k < mmQ.length; k++){
      if(!mmQ[k] && mmQ[k] !== 0) continue;
      const pinned = []; for(let i = 0; i < reps.length; i++) if(kn[i] === k) pinned.push(reps[i]);
      if(pinned.length < mmQ[k]) continue;
      // the largest set of pairwise different pieces (exact for up to 24 pinned groups, else greedy)
      let set = [];
      if(pinned.length <= 24){
        const P = pinned.length, ap = Array.from({ length: P }, () => new Uint8Array(P));
        for(let i = 0; i < P; i++) for(let j = i + 1; j < P; j++) if(apart(pinned[i], pinned[j], k)) ap[i][j] = ap[j][i] = 1;
        const cur = []; let best = [];
        const rec = t => { if(cur.length > best.length) best = cur.slice(); if(best.length > mmQ[k]) return;
          for(let i = t; i < P; i++){ if(cur.length + (P - i) <= best.length) return; let ok = true; for(const c of cur) if(!ap[c][i]){ ok = false; break; } if(ok){ cur.push(i); rec(i + 1); cur.pop(); } } };
        rec(0); set = best.map(i => pinned[i]);
      } else for(const r of pinned){ let ok = true; for(const s of set) if(!apart(r, s, k)){ ok = false; break; } if(ok) set.push(r); }
      if(set.length > mmQ[k]){ why = mmWhy; return null; }
      if(set.length < mmQ[k]) continue;
      const inSet = new Set(set), bit = 1n << BigInt(k);
      for(let ri = 0; ri < reps.length; ri++){
        const r = reps[ri];
        if(inSet.has(r)) continue;
        let free = true; for(const s of set) if(!apart(r, s, k)){ free = false; break; }
        if(!free) continue;                                                    // could still be one of those pieces
        const d = getDom(r);
        if(d & bit){ const nd = d & ~bit; if(nd === 0n){ why = mmWhy; return null; } dom.set(r, nd); kn[ri] = known(r); changed = true; }
      }
    }
    return changed;
  }
  // v174: rel-place (see build/patch_core174.py): with Boxy, the rectangles on both sides of a wall that compares sizes
  const rpOn = opts.relPlace !== false && !!ctx.boxyRule;
  const RP_MAX = 16, RP_PAIRS = 6000;
  let rpRel = null;                                      // tile pair (a * N + b, both ways) -> the relation edges between them
  function relPlaceStep(need, capOf, dmap){
    if(!rpRel){ rpRel = new Map(); for(const re of relEdges){ for(const k of [re.a * N + re.b, re.b * N + re.a]){ if(!rpRel.has(k)) rpRel.set(k, []); rpRel.get(k).push(re); } } }
    const relAt = new Map(); for(const re of relEdges){ for(const t of [re.a, re.b]){ if(!relAt.has(t)) relAt.set(t, []); relAt.get(t).push(re); } }
    const domOf = rep => { const d = relPassDom && relPassDom.get(rep); if(d !== undefined) return d; return ((1n << BigInt(capOf.get(rep) + 1)) - 1n) & ~((1n << BigInt(need.get(rep))) - 1n); };
    const none = new Set(), cache = new Map();
    const isWall = e => e.state === 1, isLink = e => e.state === 2;
    function places(rep){                                 // every rectangle that can be this group's piece, or null (too many to list)
      if(cache.has(rep)) return cache.get(rep);
      const d = domOf(rep); let res = null;
      if(d !== 0n && bitHi(d) <= RP_MAX){
        res = [];
        const mem = members.get(rep), apart = dmap.get(rep) || none;
        let x0 = w, x1 = -1, y0 = h, y1 = -1;
        for(const id of mem){ const x = id % w, y = (id - x) / w; if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
        for(let rw = x1 - x0 + 1; rw <= w; rw++) for(let rh = y1 - y0 + 1; rh <= h; rh++){
          const s = rw * rh; if(s > RP_MAX) break; if(!((d >> BigInt(s)) & 1n)) continue;
          for(let x = Math.max(0, x1 - rw + 1); x <= x0 && x + rw <= w; x++) for(let y = Math.max(0, y1 - rh + 1); y <= y0 && y + rh <= h; y++){
            let ok = true; const gs = new Set();
            for(let yy = y; yy < y + rh && ok; yy++) for(let xx = x; xx < x + rw && ok; xx++){
              if(!ctx.isActive(xx, yy)){ ok = false; break; }
              const t = cid(xx, yy), g = find(t);
              if(g !== rep && !gs.has(g)){
                gs.add(g);
                if(apart.has(g) || s < need.get(g) || s > capOf.get(g)) { ok = false; break; }
                const dg = relPassDom && relPassDom.get(g); if(dg !== undefined && !((dg >> BigInt(s)) & 1n)){ ok = false; break; }
                for(const m of members.get(g)){ const mx = m % w, my = (m - mx) / w; if(mx < x || mx >= x + rw || my < y || my >= y + rh){ ok = false; break; } }
                if(!ok) break;
                for(const g2 of gs) if(g2 !== g && (dmap.get(g2) || none).has(g)){ ok = false; break; }
              }
              for(const { e, o } of adjE[t]){
                const ox = o % w, oy = (o - ox) / w, inside = ox >= x && ox < x + rw && oy >= y && oy < y + rh;
                if(inside ? isWall(e) : isLink(e)){ ok = false; break; }
              }
            }
            if(ok) res.push({ x, y, w: rw, h: rh, s, rep });
          }
        }
      }
      cache.set(rep, res); return res;
    }
    const inR = (R, t) => { const x = t % w, y = (t - x) / w; return x >= R.x && x < R.x + R.w && y >= R.y && y < R.y + R.h; };
    const over = (A, B) => A.x < B.x + B.w && B.x < A.x + A.w && A.y < B.y + B.h && B.y < A.y + A.h;
    const sameDims = (A, B) => (A.w === B.w && A.h === B.h) || (A.w === B.h && A.h === B.w);
    const relHolds = (re, sa, sb) => re.kind === 'lt' ? sa < sb : re.kind === 'gt' ? sa > sb : Math.abs(sa - sb) === re.value;   // sa: the piece of re.a
    function fits(A, B){                                  // two different pieces, placed: may they stand like that?
      if(over(A, B)) return false;
      if(ctx.heteroRule && A.s === B.s) return false;
      if(ctx.mismatchRule && sameDims(A, B)) return false;
      let touch = false;
      for(let yy = A.y; yy < A.y + A.h; yy++) for(let xx = A.x; xx < A.x + A.w; xx++){
        const t = cid(xx, yy);
        for(const { o } of adjE[t]){
          if(!inR(B, o)) continue;
          touch = true;
          const rs = rpRel.get(t * N + o);
          if(rs) for(const re of rs){ const sa = re.a === t ? A.s : B.s, sb = re.a === t ? B.s : A.s; if(!relHolds(re, sa, sb)) return false; }
        }
      }
      if(touch && ctx.mingleAreaRule && A.s === B.s) return false;
      if(touch && ctx.mingleShapeRule && sameDims(A, B)) return false;
      return true;
    }
    function supported(placed, depth){                    // every wall that compares sizes on an outline has a rectangle across it
      for(const P of placed){
        for(let yy = P.y; yy < P.y + P.h; yy++) for(let xx = P.x; xx < P.x + P.w; xx++){
          const t = cid(xx, yy), rs = relAt.get(t); if(!rs) continue;
          for(const re of rs){
            const o = re.a === t ? re.b : re.a;
            if(inR(P, o) || placed.some(Q => inR(Q, o))) continue;
            const C = places(find(o)); if(C === null) continue;
            let any = false;
            for(const R of C){
              if(inR(R, t) || !placed.every(Q => fits(Q, R))) continue;
              if(depth > 0 && !supported(placed.concat([R]), depth - 1)) continue;
              any = true; break;
            }
            if(!any) return false;
          }
        }
      }
      return true;
    }
    const out = [], doneRel = new Set();
    for(const re of relEdges){
      const ra = find(re.a), rb = find(re.b);
      if(ra === rb) continue;
      const pk = ra < rb ? ra * N + rb : rb * N + ra; if(doneRel.has(pk)) continue; doneRel.add(pk);
      const A = places(ra), B = places(rb);
      if(A === null || B === null || A.length * B.length > RP_PAIRS) continue;
      const vote = new Map(); let n = 0;
      for(const PA of A) for(const PB of B){
        if(!fits(PA, PB) || !supported([PA, PB], 1)) continue;
        n++;
        const mine = new Map();
        for(const R of [PA, PB]) for(let yy = R.y; yy < R.y + R.h; yy++) for(let xx = R.x; xx < R.x + R.w; xx++){
          for(const { e, o } of adjE[cid(xx, yy)]) if(e.state === 0) mine.set(e, inR(R, o) ? 2 : 1);
        }
        if(n === 1) for(const [e, v] of mine) vote.set(e, v);
        else for(const [e, v] of vote) if(mine.get(e) !== v) vote.delete(e);
      }
      if(n === 0){ why = 'rel-place'; markAt(why, members.get(ra).concat(members.get(rb))); return null; }
      for(const [e, v] of vote){
        if(e.state !== 0) continue;
        if(v === 2){ if(find(e.a) === find(e.b)) continue; e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'rel-place' }); }
        else { e.state = 1; out.push({ e, value: 'wall', rule: 'rel-place' }); }
      }
      if(out.length > 0) return out;
    }
    return out;
  }
  // v175: rel-shape (see build/patch_core175.py): rel-place without Boxy, any shape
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
    if(part === 'walls' && relPassDom === null) part = undefined;
    const out = [];
    const dom = part === 'walls' ? relPassDom : new Map();
    if(part !== 'walls'){
    scRegion = null;
    derived = new Map(); relRaised = new Set();
    const getDom = rep => {
      let d = dom.get(rep);
      if(d === undefined){
        d = ((1n << BigInt(capOf.get(rep) + 1)) - 1n) & ~((1n << BigInt(need.get(rep))) - 1n);
        if(relUsable !== null) d &= relUsable;
        if(tsOn){ const sm = setOfIds(members.get(rep)); if(sm !== -1) d &= tsToBig(sm); }   // v106
        dom.set(rep, d);
      }
      return d;
    };
    let extraDone = false;
    for(let outer = 0; outer < 8; outer++){                                    // v62: the sweeps, then the size count, again
    for(let sweep = 0; sweep < 60; sweep++){
      let changed = false;
      for(const re of relEdges){
        const ra = find(re.a), rb = find(re.b);
        if(ra === rb) continue;
        const A = getDom(ra), B = getDom(rb);
        const A2 = relPrune(A, B, re.kind, re.value, false); if(A2 !== A){ dom.set(ra, A2); changed = true; }
        const B2 = relPrune(B, dom.get(ra), re.kind, re.value, true); if(B2 !== B){ dom.set(rb, B2); changed = true; }
      }
      if(!changed){
        if(extraOn && !extraDone){ extraDone = true; const x = relExtra(dom, getDom, dmap); if(x === null) return null; if(x) changed = true; }
        if(!changed) break;
      }
    }
      if(!mmQ || opts.sizeCount === false) break;
      const sc = sizeCountStep(dom, getDom, need, capOf, dmap);
      if(sc === null) return null;
      if(!sc) break;
    }
    for(const [rep, d] of dom){
      if(d === 0n){ why = 'area-rel'; markAt(why, members.get(rep)); return null; }
      const lo = bitLo(d), hi = bitHi(d);
      if(lo > need.get(rep)){ need.set(rep, lo); relRaised.add(rep); }
      if(hi < capOf.get(rep)) capOf.set(rep, hi);
      if(lo === hi) derived.set(rep, lo);
      keepOnly(rep, tsFromBig(d));                                             // v106
    }
    }                                                                            // v134: end of the bounds
    if(part === 'bounds'){ relPassDom = dom; return out; }
    // two groups that have no size in common can not be one piece
    for(const [rep, da] of dom){
      const na = members.get(rep).length;
      for(const id of members.get(rep)) for(const { e, o } of adjE[id]){
        if(e.state !== 0) continue;
        const rb = find(o); if(rb === rep) continue;
        let db = dom.get(rb);
        if(db === undefined) db = ((1n << BigInt(capOf.get(rb) + 1)) - 1n) & ~((1n << BigInt(need.get(rb))) - 1n);
        const m = na + members.get(rb).length;
        if((da & db & ~((1n << BigInt(m)) - 1n)) === 0n){ e.state = 1; out.push({ e, value: 'wall', rule: 'area-rel' }); }
      }
    }
    if(out.length === 0 && opts.regionMerge !== false && !searchLite && !inProbe){   // v66: region-merge (see build/patch_core66.py)
      const { comp, size } = regionLabels();
      const byReg = new Map();
      for(const [r, mem] of members){
        const g = comp[mem[0]]; let one = true; for(const id of mem) if(comp[id] !== g){ one = false; break; }
        if(!one || need.get(r) < 2) continue;
        if(!byReg.has(g)) byReg.set(g, []); byReg.get(g).push(r);
      }
      const isDiff = (a, b) => { const d = dmap.get(a); return !!(d && d.has(b)); };
      for(const [g, list0] of byReg){
        const C = list0.sort((x, y) => need.get(y) - need.get(x)).slice(0, 9), R = size[g], n = C.length;
        if(n < 2) continue;
        let tot = 0; for(const r of C) tot += need.get(r); if(tot <= R) continue;              // all apart fits: nothing to learn
        const idx = new Map(C.map((r, i) => [r, i]));
        const diff = Array.from({ length: n }, (_, i) => C.map((r, j) => i !== j && isDiff(C[i], r)));
        const lt = [];                                                                          // [i, j]: piece of i smaller than piece of j
        for(const re of relEdges){
          const i = idx.get(find(re.a)), j = idx.get(find(re.b)); if(i === undefined || j === undefined || i === j) continue;
          if(re.kind === 'lt') lt.push([i, j]); else if(re.kind === 'gt') lt.push([j, i]);
          diff[i][j] = diff[j][i] = true;
        }
        const apartOk = Array.from({ length: n }, () => new Uint8Array(n));
        const lab = new Int8Array(n); let feasible = 0;
        const check = k => {
          const lo = new Array(k).fill(0);
          for(let i = 0; i < n; i++) lo[lab[i]] = Math.max(lo[lab[i]], need.get(C[i]));
          for(let it = 0; it <= k; it++){
            let ch = false;
            for(const [i, j] of lt){ const u = lab[i], v = lab[j]; if(u === v) return false; if(lo[v] < lo[u] + 1){ lo[v] = lo[u] + 1; ch = true; } }
            if(!ch) break;
            if(it === k) return false;                                                          // a cycle of "smaller than"
          }
          let s = 0; for(const x of lo) s += x;
          return s <= R;
        };
        const rec = (i, k) => {
          if(i === n){
            if(!check(k)) return;
            feasible++;
            for(let x = 0; x < n; x++) for(let y = x + 1; y < n; y++) if(lab[x] !== lab[y]) apartOk[x][y] = 1;
            return;
          }
          for(let c = 0; c <= k; c++){
            let ok = true; for(let j = 0; j < i; j++) if(lab[j] === c && diff[i][j]){ ok = false; break; }
            if(!ok) continue;
            lab[i] = c; rec(i + 1, Math.max(k, c + 1));
          }
        };
        rec(0, 0);
        if(feasible === 0){ why = 'region-merge'; return null; }
        for(let x = 0; x < n; x++) for(let y = x + 1; y < n; y++){
          if(apartOk[x][y] || diff[x][y]) continue;
          union(C[x], C[y]);
          for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'region-merge' }); }
          out.again = true;
          return out;
        }
      }
    }
    return out;
  }

  // ---- inference without search ----
  // an open spot inside one group is 'same'; an open spot between two groups that are already known to be
  // different (some wall runs between them) is 'wall'. Returns the list of spots it decided (each { e, value, rule? }), or null
  // when no tiling exists (a wall inside a group, a rose type twice in a piece, a stamp with nowhere to go ...).
  // ============================================================================================================
  // v32: BOXY and NON-BOXY. Everything here holds in EVERY valid tiling (never a guess), so it can only decide edges, never lose a
  // solution. Before v32 the two rules were only filters on whole pieces (size >= 3 for Non-boxy, "is it a rectangle?" in the search).
  //   Boxy (every piece is a rectangle)
  //     boxy-fill    a group of tiles known to be one piece lies in ONE rectangle, so its bounding rectangle is all one piece: every tile
  //                  and every edge inside it is linked. A hole, an inactive tile or a decided wall inside it = impossible (boxy-fit)
  //     boxy-corner  at every inner corner of the grid the walls run STRAIGHT: no wall ends in the open (1 wall), none turns a corner
  //                  (2 walls at a right angle); allowed are 0 walls, a straight line, a T (3) and a cross (4). Local arc consistency
  //                  over the 4 edges meeting there; an inactive tile counts as a wall on its two sides
  //     boxy-place   where can the rectangle of a group still go? Every rectangle that contains the group, has an allowed size and breaks
  //                  no decided fact is a candidate; what all candidates share is decided (like stamp-place). No candidate = impossible
  //     boxy-line    the same, when every size the piece may have is PRIME (or 1): a rectangle of a prime number of tiles is a 1 x n strip.
  //                  Also on the whole board: when every allowed piece size is prime / 1 no piece holds a 2 x 2 block, so the four
  //                  tiles round an inner corner are never all linked
  //   Non-boxy (no piece is a rectangle)
  //     (size >= 3 is in buildSolverContext: pieces of 1 or 2 tiles are rectangles)
  //     nonbox-grow  a group that is a rectangle so far (1 x n, or a block) is not a whole piece yet: with ONE way out left that edge can
  //                  not be a wall; with none the group is a finished rectangle = impossible. A rectangle that is already as big as the
  //                  piece may be = impossible (nonbox-fit)
  //     nonbox-region a region closed in by walls that is a straight line (every piece is a strip), or a rectangle too small to hold two
  //                  pieces (one piece = a rectangle) = impossible
  //   box-both     Boxy and Non-boxy together = impossible
  // Tags are in RULE_TAGS / WHY_TEXT; the page footer lists the two rules (build/improved_rules.json).
  // ============================================================================================================
  const boxOn = !!ctx.boxyRule, nbOn = !!ctx.nonBoxyRule;
  const primeOr1 = s => { if(s < 1) return false; if(s < 4) return true; if(s % 2 === 0) return false; for(let d = 3; d * d <= s; d += 2) if(s % d === 0) return false; return true; };
  const BOX_MAX_CAND = 240;                              // rectangles tried per group and pass (more = the group is skipped: always sound)
  const BOX_LEGAL = [];                                  // wall sets round an inner corner (bits N E S W) that a tiling by rectangles can have
  for(let m = 0; m < 16; m++){ let pc = 0; for(let i = 0; i < 4; i++) pc += (m >> i) & 1; BOX_LEGAL[m] = pc === 0 || pc >= 3 || m === 5 || m === 10; }
  const boxVerts = [];                                   // { seg: [N, E, S, W] edge or null (= a wall that is there anyway), full: all 4 tiles active }
  if(boxOn){
    const act = (c, r) => c >= 0 && r >= 0 && c < w && r < h && ctx.isActive(c, r);
    for(let y = 1; y < h; y++) for(let x = 1; x < w; x++){
      const tl = act(x - 1, y - 1), tr = act(x, y - 1), bl = act(x - 1, y), br = act(x, y);
      const seg = [tl && tr ? edgeByKey.get(`v:${x - 1},${y - 1}`) : null, tr && br ? edgeByKey.get(`h:${x},${y - 1}`) : null,
                   bl && br ? edgeByKey.get(`v:${x - 1},${y}`) : null, tl && bl ? edgeByKey.get(`h:${x - 1},${y - 1}`) : null];
      if(seg.every(e => !e)) continue;                    // four walls that are there anyway: a cross, always legal
      boxVerts.push({ seg: seg.map(e => e || null), full: tl && tr && bl && br });
    }
  }
  // every size a piece may have is prime (or 1): no piece is a 2 x 2 block
  function allSizesStrips(){
    const lo = ctx.sizeLo, hi = Math.min(ctx.sizeHi, ctx.totalActive);
    for(let s = lo; s <= hi; s++){
      if(rangeSet && !rangeSet.includes(s)) continue;
      if(sizeSet && !sizeSet.includes(s)) continue;
      if(!primeOr1(s)) return false;
    }
    return true;
  }
  function groupBox(mem){
    let x0 = w, x1 = -1, y0 = h, y1 = -1;
    for(let i = 0; i < mem.length; i++){ const x = mem[i] % w, y = (mem[i] - x) / w; if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
    return { x0, x1, y0, y1, bw: x1 - x0 + 1, bh: y1 - y0 + 1 };
  }
  // boxy-corner (and boxy-line when it is the prime / strip fact that rules the all-open corner out)
  function cornerSets(v, noOpenCorner){
    const sg = v.seg;
    let anyWall = 0, anyOpen = 0, ok = false;
    for(let m = 0; m < 16; m++){
      if(!BOX_LEGAL[m] || (noOpenCorner && m === 0)) continue;
      let fit = true;
      for(let i = 0; i < 4; i++){
        const wall = (m >> i) & 1, e = sg[i];
        if(e === null){ if(!wall){ fit = false; break; } }
        else if(wall ? e.state === 2 : e.state === 1){ fit = false; break; }
      }
      if(!fit) continue;
      ok = true; anyWall |= m; anyOpen |= (~m) & 15;
    }
    return { ok, anyWall, anyOpen };
  }
  function boxCornerStep(strips){
    const out = [];
    for(const v of boxVerts){
      const sg = v.seg, st = strips && v.full;
      const A = cornerSets(v, st), B = st ? cornerSets(v, false) : A;
      if(!A.ok){ why = B.ok ? 'boxy-line' : 'boxy-corner'; return null; }
      for(let i = 0; i < 4; i++){
        const e = sg[i]; if(e === null || e.state !== 0) continue;
        const cw = (A.anyWall >> i) & 1, co = (A.anyOpen >> i) & 1;
        if(cw === co) continue;
        const sameAsBase = ((B.anyWall >> i) & 1) === cw && ((B.anyOpen >> i) & 1) === co;       // would the plain corner rule have decided it too?
        const tag = (st && !sameAsBase) ? 'boxy-line' : 'boxy-corner';
        if(cw){ e.state = 1; out.push({ e, value: 'wall', rule: tag }); }
        else { e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: tag }); }
      }
    }
    return out;
  }
  // boxy-fill: the bounding rectangle of every group is one piece
  function boxFillStep(){
    const out = [], link = [];
    for(const [rep, mem] of members){
      if(mem.length < 2) continue;
      const b = groupBox(mem);
      if(b.bw * b.bh === mem.length) continue;
      for(let y = b.y0; y <= b.y1; y++) for(let x = b.x0; x <= b.x1; x++) if(!ctx.isActive(x, y)){ why = 'boxy-fit'; return null; }
      for(let y = b.y0; y <= b.y1; y++) for(let x = b.x0; x <= b.x1; x++){
        for(const e of [x < b.x1 ? edgeByKey.get(`v:${x},${y}`) : null, y < b.y1 ? edgeByKey.get(`h:${x},${y}`) : null]){
          if(!e) continue;
          if(e.state === 1){ why = 'boxy-fit'; return null; }
          if(e.state === 0){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: 'boxy-fill' }); }
        }
      }
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // does the rectangle P (tile ids) still qualify as the whole piece of group `rep`? (like placementOk, plus the size)
  function boxPlacementOk(P, rep, dmap){
    markGen++;
    for(const id of P) markBuf[id] = markGen;
    const tally = new Map();
    for(const id of P){ const r = find(id); tally.set(r, (tally.get(r) || 0) + 1); }
    if(!tally.has(rep)) return false;
    const dm = dmap.get(rep);
    for(const [r, c] of tally){
      if(c !== members.get(r).length) return false;
      if(r !== rep && dm && dm.has(r)) return false;
    }
    for(const id of P) for(const { e, o } of adjE[id]){
      if(markBuf[o] === markGen){ if(e.state === 1) return false; }
      else if(e.state === 2) return false;
    }
    if(palOn && !palPlaceOk(P)) return false;                    // v35
    if(briOn && !cornerPlaceOk(P, BRI_BAD)) return false;                    // v36
    if(looOn && !cornerPlaceOk(P, LOO_BAD)) return false;                    // v37
    if(K > 0 && !roseUnbalanced && opts.boxFull !== false){       // v85b: a whole piece holds one of each rose type (Solitude: one symbol)
      let m = 0; for(const id of P) m |= roseMask[id];
      if(m !== FULL) return false;
    }
    const r = pieceInfo(P);
    return r !== null && r.need <= P.length && P.length <= r.cap;
  }
  // boxy-place / boxy-line: the rectangles that can still be the piece of each group
  function boxPlaceStep(need, capOf, dmap){
    const out = [], link = [];
    for(const [rep, mem] of members){
      const len = mem.length, b = groupBox(mem);
      if(b.bw * b.bh !== len) continue;                                        // (boxy-fill has just made every group a rectangle)
      const nd = Math.max(need.get(rep), len), cp = capOf.get(rep);
      if(cp < nd) continue;
      // v85a: a side of the box with a wall / empty tile / the board edge beyond some tile of it is a side of the rectangle
      let lockL = false, lockR = false, lockT = false, lockB = false;
      if(opts.boxLock !== false){
        const shut = (x, y, X, Y) => { if(X < 0 || Y < 0 || X >= w || Y >= h || !ctx.isActive(X, Y)) return true;
          const e = edgeByKey.get(x === X ? `h:${x},${Math.min(y, Y)}` : `v:${Math.min(x, X)},${y}`); return !e || e.state === 1; };
        for(let y = b.y0; y <= b.y1; y++){ if(!lockL && shut(b.x0, y, b.x0 - 1, y)) lockL = true; if(!lockR && shut(b.x1, y, b.x1 + 1, y)) lockR = true; }
        for(let x = b.x0; x <= b.x1; x++){ if(!lockT && shut(x, b.y0, x, b.y0 - 1)) lockT = true; if(!lockB && shut(x, b.y1, x, b.y1 + 1)) lockB = true; }
      }
      const dims = []; let total = 0, tooMany = false, primeAll = true;
      for(let s = nd; s <= cp && !tooMany; s++){
        if(sizeSet && !sizeSet.includes(s)) continue;
        if(rangeSet && !rangeSet.includes(s)) continue;
        if(!primeOr1(s)) primeAll = false;
        for(let W = Math.max(1, b.bw); W <= w && W <= s; W++){
          if(s % W !== 0) continue;
          const H = s / W; if(H < b.bh || H > h) continue;
          let lox = Math.max(0, b.x1 - W + 1), hix = Math.min(b.x0, w - W), loy = Math.max(0, b.y1 - H + 1), hiy = Math.min(b.y0, h - H);
          if(lockL) lox = Math.max(lox, b.x0);                                      // v85a
          if(lockR){ lox = Math.max(lox, b.x1 - W + 1); hix = Math.min(hix, b.x1 - W + 1); }
          if(lockT) loy = Math.max(loy, b.y0);
          if(lockB){ loy = Math.max(loy, b.y1 - H + 1); hiy = Math.min(hiy, b.y1 - H + 1); }
          if(hix < lox || hiy < loy) continue;
          total += (hix - lox + 1) * (hiy - loy + 1);
          if(total > BOX_MAX_CAND){ tooMany = true; break; }
          dims.push([W, H, lox, hix, loy, hiy]);
        }
      }
      if(tooMany) continue;
      const tag = primeAll ? 'boxy-line' : 'boxy-place';
      const V = [];
      for(const [W, H, lox, hix, loy, hiy] of dims) for(let ox = lox; ox <= hix; ox++) for(let oy = loy; oy <= hiy; oy++){
        const P = []; let ok = true;
        for(let yy = oy; yy < oy + H && ok; yy++) for(let xx = ox; xx < ox + W; xx++){ if(!ctx.isActive(xx, yy)){ ok = false; break; } P.push(cid(xx, yy)); }
        if(ok && boxPlacementOk(P, rep, dmap)) V.push(P);
      }
      if(V.length === 0){ why = tag; markAt(why, members.get(rep)); return null; }
      // tiles every candidate covers are in this piece
      placeDecide(V, tag, out, -1, link);      // v109
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // ---- v69c: size cut (see build/patch_core69.py) ----
  const scTin = new Int32Array(N), scLow = new Int32Array(N), scSub = new Int32Array(N), scPar = new Int32Array(N);
  function sizeCutStep(){
    if(opts.sizeCut === false) return [];
    const s = ctx.sizeLo === ctx.sizeHi ? ctx.sizeLo : (matchRestrict && matchRestrict.length === 1 ? matchRestrict[0] : 0);
    if(!s || s < 2) return [];
    scTin.fill(-1); let t = 0; const out = [];
    for(const root of activeIds){
      if(scTin[root] >= 0) continue;
      // iterative DFS: tin, low, subtree size
      const stack = [[root, -1, 0]]; scTin[root] = scLow[root] = t++; scSub[root] = 1; scPar[root] = -1;
      while(stack.length){
        const top = stack[stack.length - 1], [v, pe] = top; const nb = adjE[v];
        if(top[2] < nb.length){
          const { e, o } = nb[top[2]++];
          if(e.state === 1 || e === pe) continue;
          if(scTin[o] < 0){ scTin[o] = scLow[o] = t++; scSub[o] = 1; scPar[o] = v; stack.push([o, e, 0]); }
          else if(scTin[o] < scLow[v]) scLow[v] = scTin[o];
        } else {
          stack.pop();
          const p = scPar[v];
          if(p >= 0){
            scSub[p] += scSub[v];
            if(scLow[v] < scLow[p]) scLow[p] = scLow[v];
            if(scLow[v] >= scTin[p]){                                         // v's subtree is cut off by p
              const P0 = scTin[v], P1 = scTin[v] + scSub[v], size = scSub[v], r = size % s;
              const into = []; let linked = false;
              for(const { e, o } of adjE[p]) if(scTin[o] >= P0 && scTin[o] < P1){ if(e.state === 2) linked = true; else if(e.state === 0) into.push(e); }
              if(r === 0){
                if(linked){ why = 'size-cut'; return null; }
                for(const e of into){ e.state = 1; out.push({ e, value: 'wall', rule: 'size-cut' }); }
              } else if(!linked){
                if(into.length === 0){ why = 'size-cut'; return null; }
                if(into.length === 1){ const e = into[0]; e.state = 2; union(e.a, e.b); out.push({ e, value: 'same', rule: 'size-cut' }); }
              }
              if(out.length) return out;
            }
          }
        }
      }
    }
    return out;
  }
  // ---- v64: gemini-place (see build/patch_core64.py) ----
  const gpOn = opts.gemPlace !== false && gdAll.length > 0;
  // every connected set of whole groups holding `rep`, size nd..cp (Redelmeier over groups); null = over budget
  function gpEnum(rep, mem, nd, cp, dmap){
    if(cp - mem.length > (opts.gemPlaceGrow || 8)) return null;
    const budget = opts.gemPlaceNodes || 20000; let nodes = 0, over = false;
    const dm = dmap.get(rep) || new Set();
    const nbrs = u => { const out = new Set(); for(const id of members.get(u)) for(const { e, o } of adjE[id]){ if(e.state === 1) continue; const r = find(o); if(r !== u) out.add(r); } return out; };
    const res = [];
    const report = units => {
      const P = []; for(const u of units) for(const id of members.get(u)) P.push(id);
      if(P.length < nd) return;
      if(sizeSet && !sizeSet.includes(P.length)) return;
      if(rangeSet && !rangeSet.includes(P.length)) return;
      if(!boxPlacementOk(P, rep, dmap)) return;
      res.push({ P, key: canonicalShapeKey(P.map(id => [id % w, (id - id % w) / w])) });
    };
    const rec = (units, size, untried, seen) => {
      if(over) return; if(++nodes > budget){ over = true; return; }
      report(units);
      for(let i = 0; i < untried.length; i++){
        const u = untried[i], su = members.get(u).length;
        if(size + su > cp) continue;
        const nSeen = new Set(seen), nU = untried.slice(i + 1);
        for(const v of nbrs(u)) if(!nSeen.has(v) && !dm.has(v)){ nSeen.add(v); nU.push(v); }
        units.push(u); rec(units, size + su, nU, nSeen); units.pop();
        if(over) return;
      }
    };
    const n0 = [...nbrs(rep)].filter(v => !dm.has(v));
    rec([rep], mem.length, n0, new Set([rep, ...n0]));
    return over ? null : res;
  }
  function gemPlaceStep(need, capOf, dmap){
    const lists = new Map();
    const listOf = r => {
      if(lists.has(r)) return lists.get(r);
      const mem = members.get(r), L = gpEnum(r, mem, Math.max(need.get(r), mem.length), capOf.get(r), dmap);
      lists.set(r, L); return L;
    };
    let changed = true, rounds = 0;
    const shrunk = new Set(), byGem = new Set();                 // v145: byGem = groups a Gemini wall narrowed (the others: Delta only)
    while(changed && rounds++ < 6){
      changed = false;
      for(const g of gdAll){
        const ra = find(g.a), rb = find(g.b); if(ra === rb) continue;
        const LA = listOf(ra), LB = listOf(rb); if(!LA || !LB) continue;
        if(!LA.length || !LB.length){ why = g.gem ? 'gemini-place' : 'delta-place'; return null; }
        const SA = new Set(LA.map(v => v.key)), SB = new Set(LB.map(v => v.key));
        let NA = LA, NB = LB;
        if(g.gem){ NA = LA.filter(v => SB.has(v.key)); NB = LB.filter(v => SA.has(v.key)); }
        else { if(SA.size === 1){ const k = [...SA][0]; NB = LB.filter(v => v.key !== k); } if(SB.size === 1){ const k = [...SB][0]; NA = LA.filter(v => v.key !== k); } }
        if(!NA.length || !NB.length){ why = g.gem ? 'gemini-place' : 'delta-place'; return null; }
        if(NA.length !== LA.length){ lists.set(ra, NA); shrunk.add(ra); if(g.gem) byGem.add(ra); changed = true; }
        if(NB.length !== LB.length){ lists.set(rb, NB); shrunk.add(rb); if(g.gem) byGem.add(rb); changed = true; }
      }
    }
    const out = [], link = [];
    for(const r of shrunk){
      const V = lists.get(r).map(v => v.P);
      placeDecide(V, byGem.has(r) ? 'gemini-place' : 'delta-place', out, -1, link);      // v109; v145: named for the wall
      if(out.length) break;
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // ---- v61: cmp-box (see build/patch_core61.py) ----
  const cbxOn = boxOn && hasCompass && opts.cmpBox !== false;
  function cmpBoxStep(dmap){
    const out = [], link = [];
    for(const [rep, mem] of members){
      const comps = [];
      for(const id of mem){ const x = id % w, y = (id - x) / w, cp = ctx.compasses.get(`${x},${y}`); if(cp) comps.push({ x, y, cp }); }
      if(!comps.length) continue;
      const c0 = comps[0], cp = c0.cp;
      if(cp.n == null && cp.s == null && cp.e == null && cp.w == null) continue;
      const b = groupBox(mem);
      const V = [];
      for(let W = Math.max(1, b.bw); W <= w; W++){
        let a = null, bb = null;
        if(cp.n != null){ if(cp.n % W) continue; a = cp.n / W; }
        if(cp.s != null){ if(cp.s % W) continue; bb = cp.s / W; }
        for(let H = Math.max(1, b.bh); H <= h; H++){
          let l = null, r = null;
          if(cp.w != null){ if(cp.w % H) continue; l = cp.w / H; }
          if(cp.e != null){ if(cp.e % H) continue; r = cp.e / H; }
          if(a !== null && bb !== null && a + bb + 1 !== H) continue;
          if(l !== null && r !== null && l + r + 1 !== W) continue;
          const aLo = a !== null ? a : (bb !== null ? H - 1 - bb : 0), aHi = a !== null ? a : (bb !== null ? H - 1 - bb : H - 1);
          const lLo = l !== null ? l : (r !== null ? W - 1 - r : 0), lHi = l !== null ? l : (r !== null ? W - 1 - r : W - 1);
          for(let aa = aLo; aa <= aHi; aa++) for(let ll = lLo; ll <= lHi; ll++){
            if(aa < 0 || ll < 0 || aa > H - 1 || ll > W - 1) continue;
            const ox = c0.x - ll, oy = c0.y - aa;
            if(ox < 0 || oy < 0 || ox + W > w || oy + H > h) continue;
            if(b.x0 < ox || b.x1 >= ox + W || b.y0 < oy || b.y1 >= oy + H) continue;
            // every other compass in the rectangle must fit too (with Solitude there is only one)
            let ok = true;
            for(const c of comps.slice(1)){
              const q = c.cp, A = c.y - oy, B = oy + H - 1 - c.y, Lq = c.x - ox, R = ox + W - 1 - c.x;
              if((q.n != null && q.n !== A * W) || (q.s != null && q.s !== B * W) || (q.w != null && q.w !== Lq * H) || (q.e != null && q.e !== R * H)){ ok = false; break; }
            }
            if(!ok) continue;
            const P = [];
            for(let yy = oy; yy < oy + H && ok; yy++) for(let xx = ox; xx < ox + W; xx++){ if(!ctx.isActive(xx, yy)){ ok = false; break; } P.push(cid(xx, yy)); }
            if(!ok) continue;
            // no other compass inside that its numbers rule out
            for(const id of P){ const x = id % w, y = (id - x) / w, q = ctx.compasses.get(`${x},${y}`); if(!q || find(id) === rep) continue;
              const A = y - oy, B = oy + H - 1 - y, Lq = x - ox, R = ox + W - 1 - x;
              if((q.n != null && q.n !== A * W) || (q.s != null && q.s !== B * W) || (q.w != null && q.w !== Lq * H) || (q.e != null && q.e !== R * H)){ ok = false; break; } }
            if(ok && boxPlacementOk(P, rep, dmap)) V.push(P);
            if(V.length > 2000) break;
          }
        }
      }
      if(V.length === 0){ why = 'cmp-box'; return null; }
      if(V.length > 2000) continue;
      placeDecide(V, 'cmp-box', out, -1, link);      // v109
      if(out.length) break;
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // ---- v59: box-hall (see build/patch_core59.py) ----
  function boxCands(rep, mem, need, capOf, dmap){
    const len = mem.length, b = groupBox(mem);
    if(b.bw * b.bh !== len) return null;
    const nd = Math.max(need.get(rep), len), cp = capOf.get(rep);
    if(cp < nd) return [];
    const V = []; let total = 0;
    for(let s = nd; s <= cp; s++){
      if(sizeSet && !sizeSet.includes(s)) continue;
      if(rangeSet && !rangeSet.includes(s)) continue;
      for(let W = Math.max(1, b.bw); W <= w && W <= s; W++){
        if(s % W !== 0) continue;
        const H = s / W; if(H < b.bh || H > h) continue;
        const lox = Math.max(0, b.x1 - W + 1), hix = Math.min(b.x0, w - W), loy = Math.max(0, b.y1 - H + 1), hiy = Math.min(b.y0, h - H);
        if(hix < lox || hiy < loy) continue;
        total += (hix - lox + 1) * (hiy - loy + 1);
        if(total > (opts.boxHallCand || 4000)) return null;
        for(let ox = lox; ox <= hix; ox++) for(let oy = loy; oy <= hiy; oy++){
          const P = []; let ok = true;
          for(let yy = oy; yy < oy + H && ok; yy++) for(let xx = ox; xx < ox + W; xx++){ if(!ctx.isActive(xx, yy)){ ok = false; break; } P.push(cid(xx, yy)); }
          if(ok && boxPlacementOk(P, rep, dmap)) V.push({ P, key: Math.min(W, H) * 1000 + Math.max(W, H) });
        }
      }
    }
    return V;
  }
  // ---- v60: mismatch-hall (see build/patch_core60.py): every free polyomino of the allowed sizes ----
  const mhLo = Math.max(1, ctx.sizeLo), mhHi = ctx.sizeHi;
  const mhOn = !!ctx.mismatchRule && !boxOn && opts.mismatchHall !== false && mhHi <= (opts.mismatchHallMaxSize || 7) && (() => {
    let c = 0; for(let k = mhLo; k <= mhHi; k++) c += k < FREE_POLY_COUNT.length ? FREE_POLY_COUNT[k] : Infinity;
    return c <= (opts.mismatchHallShapes || 170); })();
  let mhShapes = null;                                   // [{ key: index, size, ors: [[ [x, y] ]] }]
  function mhPrepare(){
    const fixedBy = new Map();                           // canonical (free) key -> Map(normalised fixed key -> cells)
    let level = [[[0, 0]]];
    const norm = cells => { const mx = Math.min(...cells.map(q => q[0])), my = Math.min(...cells.map(q => q[1])); return cells.map(([x, y]) => [x - mx, y - my]).sort((p, q) => p[1] - q[1] || p[0] - q[0]); };
    for(let n = 1; n <= mhHi; n++){
      const next = new Map();
      for(const cells of level){
        if(n >= mhLo){ const k = canonicalShapeKey(cells); if(!fixedBy.has(k)) fixedBy.set(k, new Map()); fixedBy.get(k).set(JSON.stringify(cells), cells); }
        if(n === mhHi) continue;
        for(const [x, y] of cells) for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){
          const q = [x + dx, y + dy]; if(cells.some(c => c[0] === q[0] && c[1] === q[1])) continue;
          const nc = norm(cells.concat([q])), nk = JSON.stringify(nc); if(!next.has(nk)) next.set(nk, nc);
        }
      }
      level = [...next.values()];
    }
    mhShapes = [...fixedBy.values()].map((m, i) => { const ors = [...m.values()]; return { key: i, size: ors[0].length, ors }; });
  }
  function polyCands(rep, mem, need, capOf, dmap){
    if(mhShapes === null) mhPrepare();
    const nd = Math.max(need.get(rep), mem.length), cp = capOf.get(rep);
    const V = [], seen = new Set(), x0 = mem[0] % w, y0 = (mem[0] - x0) / w;
    let tried = 0;
    for(const S of mhShapes){
      if(S.size < nd || S.size > cp) continue;
      if(sizeSet && !sizeSet.includes(S.size)) continue;
      if(rangeSet && !rangeSet.includes(S.size)) continue;
      for(const o of S.ors) for(const [ax, ay] of o){                 // put cell (ax, ay) of the shape on the group's first tile
        if(++tried > (opts.boxHallCand || 4000)) return null;
        const P = []; let ok = true;
        for(const [x, y] of o){ const X = x - ax + x0, Y = y - ay + y0; if(X < 0 || Y < 0 || X >= w || Y >= h || !ctx.isActive(X, Y)){ ok = false; break; } P.push(cid(X, Y)); }
        if(!ok) continue;
        markGen++; for(const id of P) markBuf[id] = markGen;
        for(const id of mem) if(markBuf[id] !== markGen){ ok = false; break; }
        if(!ok) continue;
        const sk = P.slice().sort((a, b) => a - b).join(','); if(seen.has(sk)) continue; seen.add(sk);
        if(boxPlacementOk(P, rep, dmap)) V.push({ P, key: S.key });
      }
    }
    return V;
  }
  // v63: per-tile cache of placement lists (see build/patch_core63.py)
  let hallCache = new Map(), hallCacheGen = 0;                        // tag -> Map(tile id -> list)
  function hallCands(candFn, tag, rep, mem, need, capOf, dmap){
    if(opts.hallCache === false) return candFn(rep, mem, need, capOf, dmap);
    let C = hallCache.get(tag); if(!C){ C = new Map(); hallCache.set(tag, C); }
    let best = null;
    for(const id of mem){ const L = C.get(id); if(L && (best === null || L.length < best.length)) best = L; }
    let V;
    if(best){
      const nd = Math.max(need.get(rep), mem.length), cp = capOf.get(rep);
      V = [];
      for(const v of best){
        const n = v.P.length;
        if(n < nd || n > cp) continue;
        if(sizeSet && !sizeSet.includes(n)) continue;
        if(rangeSet && !rangeSet.includes(n)) continue;
        markGen++; for(const id of v.P) markBuf[id] = markGen;
        let all = true; for(const id of mem) if(markBuf[id] !== markGen){ all = false; break; }
        if(all && boxPlacementOk(v.P, rep, dmap)) V.push(v);
      }
    } else {
      V = candFn(rep, mem, need, capOf, dmap);
      if(V === null) return null;
    }
    for(const id of mem) C.set(id, V);
    hallCacheGen++;
    return V;
  }
  function hallStore(tag, g){
    const C = hallCache.get(tag); if(!C || opts.hallCache === false) return;
    for(const id of g.mem) C.set(id, g.V);
    hallCacheGen++;
  }
  function boxHallStep(need, capOf, dmap, candFn, tag){
    candFn = candFn || boxCands; tag = tag || 'box-hall';
    const G = [], gOf = new Map();
    for(const [rep, mem] of members){
      const V = hallCands(candFn, tag, rep, mem, need, capOf, dmap);
      if(V === null) continue;
      if(V.length === 0){ why = tag; markAt(why, mem); return null; }
      const g = { rep, mem, V, n0: V.length }; G.push(g); gOf.set(rep, g);
    }
    const acMax = opts.boxHallAC || 300;
    for(let round = 0; round < 8; round++){
      let changed = false;
      // (1) a rectangle that leaves a neighbouring group no rectangle outside it is impossible
      for(const g of G){
        if(g.V.length > acMax) continue;
        const keep = [];
        for(const v of g.V){
          markGen++; for(const id of v.P) markBuf[id] = markGen;
          let ok = true; const seen = new Set();
          for(const id of v.P){ for(const { o } of adjE[id]){
            if(markBuf[o] === markGen) continue;
            const r = find(o); if(seen.has(r)) continue; seen.add(r);
            const hg = gOf.get(r); if(!hg || hg.V.length > acMax) continue;
            let any = false; for(const q of hg.V){ if(q.key === v.key) continue; let hit = false; for(const t of q.P) if(markBuf[t] === markGen){ hit = true; break; } if(!hit){ any = true; break; } }
            if(!any){ ok = false; break; } } if(!ok) break; }
          if(ok) keep.push(v);
        }
        if(keep.length !== g.V.length){ if(keep.length === 0){ why = tag; return null; } g.V = keep; changed = true; }
      }
      // (2) Hall: k groups that can never be one piece and only k shapes between them take those shapes
      for(const g of G) g.shapes = new Set(g.V.map(v => v.key));
      const small = G.filter(g => g.shapes.size <= 4).slice(0, 40), S = small.length;
      const canShare = (g1, g2) => {
        const dm = dmap.get(g1.rep); if(dm && dm.has(g2.rep)) return false;
        for(const v of g1.V) for(const id of v.P) if(find(id) === g2.rep) return true;
        return false;
      };
      const apart = Array.from({ length: S }, () => new Uint8Array(S));
      for(let i = 0; i < S; i++) for(let j = i + 1; j < S; j++) if(!canShare(small[i], small[j]) && !canShare(small[j], small[i])) apart[i][j] = apart[j][i] = 1;
      const unions = new Map();
      for(let i = 0; i < S; i++){ const k = [...small[i].shapes].sort((a, b) => a - b).join(','); if(!unions.has(k)) unions.set(k, small[i].shapes); }
      const us = [...unions.values()];
      for(let i = 0; i < us.length; i++) for(let j = i + 1; j < us.length; j++){
        const u = new Set([...us[i], ...us[j]]); if(u.size > 6) continue;
        const k = [...u].sort((a, b) => a - b).join(','); if(!unions.has(k)) unions.set(k, u);
      }
      for(const U of unions.values()){
        const inside = [];
        for(let i = 0; i < S; i++){ let ok = true; for(const x of small[i].shapes) if(!U.has(x)){ ok = false; break; } if(ok) inside.push(i); }
        if(inside.length < U.size) continue;
        const cand = inside.slice(0, 12); let best = [];
        const rec = (k, cur) => {
          if(cur.length > best.length) best = cur.slice();
          if(best.length > U.size) return;
          for(let t = k; t < cand.length; t++){ let ok = true; for(const c of cur) if(!apart[c][cand[t]]){ ok = false; break; } if(ok){ cur.push(cand[t]); rec(t + 1, cur); cur.pop(); } }
        };
        rec(0, []);
        if(best.length > U.size){ why = tag; return null; }
        if(best.length !== U.size) continue;
        const famReps = new Set(best.map(i => small[i].rep));
        for(const g of G){
          if(famReps.has(g.rep)) continue;
          const keep = g.V.filter(v => !U.has(v.key) || v.P.some(id => famReps.has(find(id))));
          if(keep.length === g.V.length) continue;
          if(keep.length === 0){ why = tag; return null; }
          g.V = keep; changed = true;
        }
      }
      if(!changed) break;
    }
    const out = [], link = [];
    for(const g of G) if(g.V.length !== g.n0) hallStore(tag, g);              // v63: the rounds' removals are facts of this state
    for(const g of G){
      if(g.V.length === g.n0) continue;
      const V = g.V.map(v => v.P);
      placeDecide(V, tag, out, -1, link);      // v109
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // v73b: box-all. Every rectangle of boxAll is used exactly once: each needs a place (see patch_core73.py)
  function boxAnyOk(P, dmap){
    markGen++;
    for(const id of P) markBuf[id] = markGen;
    const tally = new Map();
    for(const id of P){ const r = find(id); tally.set(r, (tally.get(r) || 0) + 1); }
    for(const [r, c] of tally){
      if(c !== members.get(r).length) return false;
      const dm = dmap.get(r); if(dm) for(const r2 of tally.keys()) if(r2 !== r && dm.has(r2)) return false;
    }
    for(const id of P) for(const { e, o } of adjE[id]){
      if(markBuf[o] === markGen){ if(e.state === 1) return false; }
      else if(e.state === 2) return false;
    }
    if(palOn && !palPlaceOk(P)) return false;
    if(briOn && !cornerPlaceOk(P, BRI_BAD)) return false;
    if(looOn && !cornerPlaceOk(P, LOO_BAD)) return false;
    const r = pieceInfo(P);
    return r !== null && r.need <= P.length && P.length <= r.cap;
  }
  function boxAllStep(dmap){
    const L = [];
    for(const R of boxAll){
      const list = [];
      for(const [W, H] of R.a === R.b ? [[R.a, R.b]] : [[R.a, R.b], [R.b, R.a]]){
        if(W > w || H > h) continue;
        for(let y0 = 0; y0 + H <= h; y0++) for(let x0 = 0; x0 + W <= w; x0++){
          const P = []; let ok = true;
          for(let y = y0; y < y0 + H && ok; y++) for(let x = x0; x < x0 + W; x++){ if(!ctx.isActive(x, y)){ ok = false; break; } P.push(cid(x, y)); }
          if(ok && boxAnyOk(P, dmap)) list.push(P);
        }
      }
      if(list.length === 0){ why = 'box-all'; return null; }
      L.push(list);
    }
    const S = L.length, owner = new Int32Array(N), core = new Array(S);
    for(let round = 0; round < 30; round++){
      let changed = false;
      // tiles every placement of a shape covers (that shape's core)
      for(let s = 0; s < S; s++){
        for(const P of L[s]) for(const id of P) cntBuf[id]++;
        core[s] = L[s][0].filter(id => cntBuf[id] === L[s].length);
        for(const P of L[s]) for(const id of P) cntBuf[id] = 0;
      }
      // a placement over another shape's core goes
      owner.fill(-1);
      for(let s = 0; s < S; s++) for(const id of core[s]){ if(owner[id] >= 0 && owner[id] !== s){ why = 'box-all'; return null; } owner[id] = s; }
      for(let s = 0; s < S; s++){
        const keep = L[s].filter(P => P.every(id => owner[id] < 0 || owner[id] === s));
        if(keep.length !== L[s].length){ if(keep.length === 0){ why = 'box-all'; return null; } L[s] = keep; changed = true; }
      }
      // a tile only one shape can cover takes that shape
      const only = new Int32Array(N).fill(-1), many = new Uint8Array(N);
      for(let s = 0; s < S; s++){ markGen++; for(const P of L[s]) for(const id of P){ if(markBuf[id] === markGen) continue; markBuf[id] = markGen; if(only[id] === -1) only[id] = s; else if(only[id] !== s) many[id] = 1; } }
      for(const id of activeIds){
        if(only[id] === -1){ why = 'box-all'; return null; }
        if(many[id]) continue;
        const s = only[id], keep = L[s].filter(P => P.includes(id));
        if(keep.length !== L[s].length){ if(keep.length === 0){ why = 'box-all'; return null; } L[s] = keep; changed = true; }
      }
      if(!changed) break;
    }
    // edges: count the placements holding each tile, and both tiles of each edge
    const tileCnt = new Int32Array(N), both = new Int32Array(edges.length);
    for(let s = 0; s < S; s++) for(const P of L[s]){
      markGen++; for(const id of P) markBuf[id] = markGen;
      for(const id of P){ tileCnt[id]++; for(const { e, o } of adjE[id]) if(o > id && markBuf[o] === markGen) both[e.idx]++; }
    }
    const out = [], link = [];
    for(const e of spots){
      if(e.state !== 0) continue;
      const n = both[e.idx];
      if(n === 0){ e.state = 1; out.push({ e, value: 'wall', rule: 'box-all' }); }
      else if(n === tileCnt[e.a] || n === tileCnt[e.b]){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: 'box-all' }); }
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // Non-boxy: nonbox-grow (groups) and nonbox-region (regions closed in by walls)
  function nonBoxStep(need, capOf){
    const out = [];
    for(const [rep, mem] of members){
      const len = mem.length;
      if(len < need.get(rep)) continue;                                        // still smaller than the size rules ask: min-grow / reach deal with it
      const b = groupBox(mem);
      if(b.bw * b.bh !== len) continue;                                        // not a rectangle any more: nothing to say
      if(capOf.get(rep) <= len){ why = 'nonbox-fit'; markAt(why, mem); return null; }
      let cnt = 0, only = null;
      for(const id of mem) for(const { e, o } of adjE[id]) if(e.state === 0 && find(o) !== rep){ cnt++; only = e; }
      if(cnt === 0){ why = 'nonbox-grow'; return null; }                       // v111: one way out is the shared forced-growth step
    }
    if(!inProbe){
      for(const tiles of openRegions()){
        const b = groupBox(tiles);
        if(b.bw === 1 || b.bh === 1 || (b.bw * b.bh === tiles.length && tiles.length < 2 * ctx.sizeLo)){ why = 'nonbox-region'; return null; }
      }
    }
    return out;
  }
  function boxStep(need, capOf, dmap){
    if(boxOn){
      const strips = allSizesStrips();
      const c1 = boxCornerStep(strips);
      if(c1 === null) return null;
      if(c1.length > 0) return c1;
      const f = boxFillStep();
      if(f === null) return null;
      if(f.length > 0) return f;
      if(cbxOn && !searchLite){ const cb = cmpBoxStep(dmap); if(cb === null) return null; if(cb.length > 0) return cb; }    // v61
      const p = searchLite ? [] : boxPlaceStep(need, capOf, dmap);
      if(p === null) return null;
      if(p.length > 0) return p;
      if(boxAll && !searchLite && !inProbe){ const ba = boxAllStep(dmap); if(ba === null) return null; if(ba.length > 0) return ba; }   // v73b
      if(ctx.mismatchRule && opts.boxHall !== false && !inProbe && !searchLite){ const bh = boxHallStep(need, capOf, dmap); if(bh === null) return null; if(bh.length > 0) return bh; }   // v59
    }
    if(nbOn) return nonBoxStep(need, capOf);
    return [];
  }

  // ============================================================================================================
  // v33: WATCHTOWERS and the SHAPE BANK. Everything here holds in EVERY valid tiling (never a guess), so it can only decide edges,
  // never lose a solution. Before v33 a watchtower was only checked by the search (vertexOk) and the bank only through `pieceInfo`
  // (a group must still fit inside some shape) -- the propagation had nothing to say about either.
  //   Watchtower N at a grid corner: exactly N different pieces among the ACTIVE tiles round it (1..4 tiles; 2 on the outline, 1 at an
  //   outer corner, 3 at a notch). The tiles are looked at as a partition: which of them share a piece. Every partition that has N
  //   classes, does not cross itself (planar: {TL,BR} and {TR,BL} can not both be pieces), agrees with every decided edge / group /
  //   known-different pair and is not a "wrap" that no piece can make, is kept. What all kept partitions agree on is decided:
  //     tower-count  no partition is left (N bigger than the number of active tiles, or the decided walls / links rule every one out)
  //     tower-link   the two tiles are in the same piece in every partition: the edge between them is a link
  //     tower-wall   they are in different pieces in every partition: the edge is a wall. (N = number of active tiles: all of them differ,
  //                  also the two that touch only at the corner: a static `forbidden` pair, tag tower-wall)
  //     tower-wrap   the decision needs the wrap rule: two tiles that touch only at the corner (or only through a missing tile) can be
  //                  one piece only if that piece goes ROUND the corner, round a whole other tile: at least 7 tiles, and only through open
  //                  edges. When no piece can be that big (size limits, area numbers, bank) or there is no way round, they are not.
  //   Shape bank (the shapes are the only shapes a piece may have; stamps add their own shape):
  //     bank-count   (static, in buildSolverContext) the sizes of the bank's shapes are the only sizes a piece may have: the board must be
  //                  covered by pieces of those sizes (like Minimum / Maximum / Precision, but with holes); a size that occurs in no cover is
  //                  removed. bank-region is the same for a region closed in by walls (tag of the range-region steps when the bank is what
  //                  narrowed the sizes)
  //     bank-place   where can the piece of a group still go? Every placement of a bank shape (every turn / flip) that holds the group,
  //                  fits the grid and breaks no decided fact is a candidate; what all share is decided (tiles linked, edge on the boundary
  //                  of every candidate = wall). None left = impossible. Skipped when there are too many candidates (BANK_MAX_CAND), and inside probes
  //     bank-block   every shape of the bank holds a 2x2 block, so every piece does: a tile with no open 2x2 block near enough (a piece is
  //                  4 + the steps to the block tiles big) is impossible
  //     bank-bend    every shape of the bank has a bend (no straight strip, no single tile): the same with 3 tiles of an L
  // Tags are in RULE_TAGS / WHY_TEXT; the page footer lists the two rules (build/improved_rules.json).
  // ============================================================================================================
  const towerList = [];
  if(ctx.watchtowers && ctx.watchtowers.size > 0){
    for(const [key, T] of ctx.watchtowers){
      const [vx, vy] = key.split(',').map(Number);
      const pos = [[vx - 1, vy - 1], [vx, vy - 1], [vx, vy], [vx - 1, vy]];            // TL TR BR BL (clockwise)
      const ids = pos.map(([c, r]) => (c >= 0 && r >= 0 && c < w && r < h && ctx.isActive(c, r)) ? cid(c, r) : -1);
      const keys = [`v:${vx - 1},${vy - 1}`, `h:${vx},${vy - 1}`, `v:${vx - 1},${vy}`, `h:${vx - 1},${vy - 1}`];   // edge i joins corner i and corner i+1
      const seg = keys.map((k, i) => (ids[i] >= 0 && ids[(i + 1) % 4] >= 0) ? (edgeByKey.get(k) || null) : null);
      const act = []; for(let i = 0; i < 4; i++) if(ids[i] >= 0) act.push(i);
      towerList.push({ T, ids, seg, act });
    }
  }
  const towerOn = towerList.length > 0;
  // all set partitions of k tiles (restricted growth strings): PARTS[k] = [{ lab, n }]
  const PARTS = [[], [], [], [], []];
  for(let k = 1; k <= 4; k++){
    const rec = (lab, mx) => {
      if(lab.length === k){ PARTS[k].push({ lab: lab.slice(), n: mx + 1 }); return; }
      for(let c = 0; c <= mx + 1; c++){ lab.push(c); rec(lab, Math.max(mx, c)); lab.pop(); }
    };
    rec([0], 0);
  }
  // tiles on the shortest way from one of `from` to one of `to` through open edges, not through `blocked` tiles / groups; Infinity = no way
  function towerWay(from, to, blockedTiles, blockedReps){
    const dist = new Map(); const q = [];
    for(const id of from){ dist.set(id, 1); q.push(id); }
    const goal = new Set(to);
    for(let qi = 0; qi < q.length; qi++){
      const id = q[qi];
      if(goal.has(id) && !from.includes(id)) return dist.get(id);
      for(const { e, o } of adjE[id]){
        if(e.state === 1 || dist.has(o) || blockedTiles.has(o)) continue;
        if(!goal.has(o) && blockedReps.has(find(o))) continue;
        dist.set(o, dist.get(id) + 1); q.push(o);
      }
    }
    return Infinity;
  }
  function towerStep(capOf, dmap){
    const out = [], link = [];
    for(const tw of towerList){
      const { T, ids, seg, act } = tw, k = act.length;
      if(T > k || T < 1){ why = 'tower-count'; markAt(why, act.map(q => ids[q])); return null; }
      const reps = act.map(p => find(ids[p]));
      const cycE = [];                                                                // decided / open edges between corners that are both active
      for(let i = 0; i < 4; i++) if(seg[i]) cycE.push({ e: seg[i], i: act.indexOf(i), j: act.indexOf((i + 1) % 4) });
      const A = [], B = [];                                                           // A: kept with the wrap rule, B: kept ignoring it
      for(const pt of PARTS[k]){
        if(pt.n !== T) continue;
        const lab = pt.lab;
        if(k === 4 && lab[0] === lab[2] && lab[1] === lab[3] && lab[0] !== lab[1]) continue;     // crossing: planar pieces can not do that
        let ok = true;
        for(let i = 0; i < k && ok; i++) for(let j = i + 1; j < k; j++){
          if(reps[i] === reps[j]){ if(lab[i] !== lab[j]){ ok = false; break; } }
          else if(lab[i] === lab[j]){ const d = dmap.get(reps[i]); if(d && d.has(reps[j])){ ok = false; break; } }
        }
        if(!ok) continue;
        for(const { e, i, j } of cycE){
          if(e.state === 1 ? lab[i] === lab[j] : (e.state === 2 && lab[i] !== lab[j])){ ok = false; break; }
        }
        if(!ok) continue;
        B.push(pt);
        // wrap: a class whose tiles are not all joined by the edges between neighbouring corners has to be connected the long way round
        let wrapOk = true;
        for(let c = 0; c < pt.n && wrapOk; c++){
          const mem = []; for(let i = 0; i < k; i++) if(lab[i] === c) mem.push(i);
          if(mem.length < 2) continue;
          const compOf = new Map(); const comps = [];
          for(const i of mem){
            if(compOf.has(i)) continue;
            const comp = [i]; compOf.set(i, comps.length);
            for(let qi = 0; qi < comp.length; qi++){
              for(const { i: a, j: b } of cycE){ const o = a === comp[qi] ? b : b === comp[qi] ? a : -1; if(o >= 0 && lab[o] === c && !compOf.has(o)){ compOf.set(o, comps.length); comp.push(o); } }
            }
            comps.push(comp);
          }
          if(comps.length < 2) continue;
          let cap = Infinity; for(const i of mem) cap = Math.min(cap, capOf.get(reps[i]));
          const blockedTiles = new Set(), blockedReps = new Set();
          for(let i = 0; i < k; i++) if(lab[i] !== c){ blockedTiles.add(ids[act[i]]); blockedReps.add(reps[i]); }
          for(const i of mem){ const d = dmap.get(reps[i]); if(d) for(const r of d) blockedReps.add(r); }
          for(let x = 0; x < comps.length && wrapOk; x++) for(let y = x + 1; y < comps.length; y++){
            const way = towerWay(comps[x].map(i => ids[act[i]]), comps[y].map(i => ids[act[i]]), blockedTiles, blockedReps);
            if(way > cap){ wrapOk = false; break; }
          }
        }
        if(wrapOk) A.push(pt);
      }
      if(A.length === 0){ why = B.length > 0 ? 'tower-wrap' : 'tower-count'; return null; }
      for(const { e, i, j } of cycE){
        if(e.state !== 0) continue;
        const allSame = P => P.every(pt => pt.lab[i] === pt.lab[j]), allDiff = P => P.every(pt => pt.lab[i] !== pt.lab[j]);
        if(allSame(A)){ e.state = 2; link.push(e); out.push({ e, value: 'same', rule: allSame(B) ? 'tower-link' : 'tower-wrap' }); }
        else if(allDiff(A)){ e.state = 1; out.push({ e, value: 'wall', rule: allDiff(B) ? 'tower-wall' : 'tower-wrap' }); }
      }
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }

  // ============================================================================================================
  // v38: COMPASS. A compass on tile T with n / e / s / w says: its piece has EXACTLY that many tiles strictly above / right of /
  // below / left of T (anywhere in the piece). Everything here holds in every valid tiling; nothing is a guess.
  //   Key fact (extent): to hold a tile j columns east of T the piece needs a tile in each column T+1 .. T+j, so e >= j. A count is
  //   therefore also a LIMIT on how far the piece reaches. More exactly, any path of the piece from T to a tile X is made of piece
  //   tiles, so the tiles of the path on each side of T may not exceed the counts. A walk from the group of T over open edges that
  //   spends one unit of the n / e / s / w budget for every tile on that side (and one unit of the size budget per tile) is the
  //   REGION the piece can still use: groups are nodes, a group costs all its tiles at once, and every budget has to stay >= 0.
  //   A tile outside the region can never be in the piece, a route that has to go round (a wall in the way) pays for the detour.
  //   cmp-block  a tile the piece can not reach (outside every budget) is on the other side of an open edge of the group: wall
  //   cmp-reach  (impossible) the tiles the piece can still reach do not make up one of its counts, or its size
  //   cmp-wrap   a tile / edge the piece has to pass: without it the region has too few tiles on some side (or too few tiles): link
  //   cmp-place  every way the piece can still be (all connected sets of groups inside the region that give every compass inside
  //              its exact numbers, the area / size rules and every decided edge): what all of them share is decided
  // ============================================================================================================
  const cmpMask = (id, T) => {                           // bit 0 = tile is north of T, 1 = east, 2 = south, 3 = west
    const x = id % w, y = (id - x) / w, tx = T % w, ty = (T - tx) / w;
    let m = 0;
    if(y < ty) m |= 1; else if(y > ty) m |= 4;
    if(x > tx) m |= 2; else if(x < tx) m |= 8;
    return m;
  };
  // the compasses of a group: [{ T, cp, dims: [bit index of every known number], cnt: tiles of the group per side }]
  function cmpOf(mem){
    let list = null;
    for(const id of mem){
      const cp = ctx.compasses.get(`${id % w},${(id - id % w) / w}`);
      if(!cp) continue;
      const dims = [];
      for(let i = 0; i < 4; i++) if(cp[DIRS[i]] != null) dims.push(i);
      const cnt = [0, 0, 0, 0];
      for(const q of mem){ const m = cmpMask(q, id); for(let i = 0; i < 4; i++) if((m >> i) & 1) cnt[i]++; }
      if(!list) list = [];
      list.push({ T: id, cp, dims, cnt });
    }
    return list;
  }
  // nodes (groups) next to each other over OPEN edges
  function cmpNodeAdj(){
    const nadj = new Map();
    for(const e of spots){
      if(e.state !== 0) continue;
      const ra = find(e.a), rb = find(e.b);
      if(ra === rb) continue;
      if(!nadj.has(ra)) nadj.set(ra, new Map()); if(!nadj.has(rb)) nadj.set(rb, new Map());
      if(!nadj.get(ra).has(rb)) nadj.get(ra).set(rb, []); if(!nadj.get(rb).has(ra)) nadj.get(rb).set(ra, []);
      nadj.get(ra).get(rb).push(e); nadj.get(rb).get(ra).push(e);
    }
    return nadj;
  }
  // the region of one compass: Map node -> true for every group the piece of `rep` can still take in (rep included); null = already broken
  // (a count exceeded). `ban`: nodes that may not be used (for the "has to pass" tests).
  function cmpRegion(rep, C, cap, gmask, blocked, ban, nadj, nmask){
    const mem = members.get(rep);
    const D = C.dims.length + 1, bud = new Array(D);
    for(let k = 0; k < C.dims.length; k++){ bud[k] = C.cp[DIRS[C.dims[k]]] - C.cnt[C.dims[k]]; if(bud[k] < 0) return null; }
    bud[D - 1] = cap - mem.length; if(bud[D - 1] < 0) return null;
    const costs = new Map();
    const costOf = r => {
      let c = costs.get(r);
      if(!c){
        c = new Array(D).fill(0);
        for(const id of members.get(r)){ const m = cmpMask(id, C.T); for(let k = 0; k < C.dims.length; k++) if((m >> C.dims[k]) & 1) c[k]++; c[D - 1]++; }
        costs.set(r, c);
      }
      return c;
    };
    const labels = new Map(), zero = new Array(D).fill(0);
    labels.set(rep, [zero]);
    const queue = [[rep, zero]];
    for(let qi = 0; qi < queue.length; qi++){
      const [r, v] = queue[qi];
      const nb = nadj.get(r);
      if(!nb) continue;
      for(const nr of nb.keys()){
        if(globalThis.__DBG_REGION && mem.includes(69)) globalThis.__DBG_REGION({ from: members.get(r)[0], to: members.get(nr)[0], blocked: blocked.has(nr), ban: !!(ban && ban.has(nr)), mask: nmask.get(nr), gmask });
        if(nr === rep || blocked.has(nr) || (ban && ban.has(nr)) || (nmask.get(nr) & gmask)) continue;
        const c = costOf(nr), nv = new Array(D);
        let ok = true;
        for(let k = 0; k < D; k++){ nv[k] = v[k] + c[k]; if(nv[k] > bud[k]){ ok = false; break; } }
        if(!ok) continue;
        let list = labels.get(nr);
        if(!list){ list = []; labels.set(nr, list); }
        let dom = false;
        for(const u of list){ let le = true; for(let k = 0; k < D; k++) if(u[k] > nv[k]){ le = false; break; } if(le){ dom = true; break; } }
        if(dom) continue;
        for(let i = list.length - 1; i >= 0; i--){ const u = list[i]; let ge = true; for(let k = 0; k < D; k++) if(nv[k] > u[k]){ ge = false; break; } if(ge) list.splice(i, 1); }
        list.push(nv);
        queue.push([nr, nv]);
      }
    }
    return { nodes: new Set(labels.keys()), costOf };
  }
  // can the piece still reach every count / its size with these nodes available? (the nodes are an over-estimate: sound)
  function cmpEnough(rep, comps, nodes, needSz){
    const mem = members.get(rep);
    let tiles = mem.length;
    for(const r of nodes) if(r !== rep) tiles += members.get(r).length;
    if(tiles < needSz) return 'size';
    for(const C of comps){
      for(const i of C.dims){
        let have = C.cnt[i];
        for(const r of nodes){ if(r === rep) continue; for(const id of members.get(r)) if((cmpMask(id, C.T) >> i) & 1) have++; }
        if(have < C.cp[DIRS[i]]) return 'count';
      }
    }
    return null;
  }
  // nodes that can be reached from rep inside `allowed` (connected through open edges)
  function cmpComponent(rep, allowed, nadj){
    const seen = new Set([rep]), q = [rep];
    for(let qi = 0; qi < q.length; qi++){
      const nb = nadj.get(q[qi]);
      if(!nb) continue;
      for(const nr of nb.keys()) if(allowed.has(nr) && !seen.has(nr)){ seen.add(nr); q.push(nr); }
    }
    return seen;
  }
  // the region of a group (all its compasses together); null = broken. { nodes, comps }
  function cmpGroupRegion(rep, mem, comps, cap, maskOf, blocked, ban, nadj, nmask){
    const gmask = maskOf.get(rep) || 0;
    let F = null;
    for(const C of comps){
      if(C.dims.length === 0 && cap >= N) continue;           // an empty compass says nothing
      const R = cmpRegion(rep, C, cap, gmask, blocked, ban, nadj, nmask);
      if(R === null) return null;
      if(F === null) F = R.nodes;
      else { const G2 = new Set(); for(const r of F) if(R.nodes.has(r)) G2.add(r); F = G2; }
    }
    if(F === null) return { nodes: null, comps };
    return { nodes: cmpComponent(rep, F, nadj), comps };
  }
  function compassStep(need, capOf, maskOf, dmap){
    const out = [];
    const nadj = cmpNodeAdj(), nmask = new Map();
    for(const [r, mem] of members){ let m = 0; for(const id of mem) m |= roseMask[id]; nmask.set(r, m); }
    for(const [rep, mem] of members){
      const comps = cmpOf(mem);
      if(!comps) continue;
      const cap = capOf.get(rep), nd = need.get(rep), blocked = dmap.get(rep) || new Set();
      const G = cmpGroupRegion(rep, mem, comps, cap, maskOf, blocked, null, nadj, nmask);
      if(G === null){ why = 'cmp-reach'; return null; }
      if(G.nodes === null) continue;
      const F = G.nodes;
      const bad = cmpEnough(rep, comps, F, nd);
      if(bad){ why = 'cmp-reach'; return null; }
      // cmp-block: an open edge of the group that leads outside the region
      const nb = nadj.get(rep);
      if(nb) for(const [nr, es] of nb) if(!F.has(nr)) for(const e of es) if(e.state === 0){ e.state = 1; out.push({ e, value: 'wall', rule: 'cmp-block' }); }
      if(out.length > 0) return out;
      // cmp-wrap: a node the piece can not do without
      if(F.size <= 80){
        const forced = [];
        for(const X of F){
          if(X === rep) continue;
          const without = new Set(F); without.delete(X);
          const comp = cmpComponent(rep, without, nadj);
          let miss = cmpEnough(rep, comps, comp, nd) !== null;
          if(!miss && F.size <= 40){
            const G2 = cmpGroupRegion(rep, mem, comps, cap, maskOf, blocked, new Set([X]), nadj, nmask);
            miss = G2 === null || (G2.nodes !== null && cmpEnough(rep, comps, G2.nodes, nd) !== null);
          }
          if(miss) forced.push(X);
        }
        if(forced.length > 0){
          let again = false;
          for(const X of forced){
            if(find(X) === find(rep)) continue;
            const d = dmap.get(find(rep));
            if(d && d.has(find(X))){ why = 'cmp-reach'; return null; }
            union(rep, X); again = true;
          }
          if(again){
            for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'cmp-wrap' }); }
            if(out.length === 0) out.again = true;
            return out;
          }
        }
      }
    }
    return out;
  }
  // cmp-place: what do ALL the pieces the compass group can still be agree on? Instead of listing the pieces (hopeless when the
  // sizes are free), ask for WITNESSES: a pruned search for one valid piece that holds tile X / that avoids tile X.
  //   no valid piece holds X          => X is excluded from the piece (walls where it touches the piece)
  //   every valid piece holds X        => X is a CHOKE POINT the piece can not do without: it joins the group (a link)
  // Every piece found is a witness for all the tiles in it / outside it, so far fewer searches than tiles are needed. A search that
  // runs out of its budget proves nothing (the tile stays undecided): always sound.
  const CMP_QUERY_MAX = 1500, CMP_STEP_MAX = 40000;
  function compassPlaceStep(need, capOf, maskOf, dmap){
    const out = [], link = [];
    if(inProbe && !globalThis.__CMP_PROBE) return out;
    const nadj = cmpNodeAdj(), nmask = new Map();
    for(const [r, mem] of members){ let m = 0; for(const id of mem) m |= roseMask[id]; nmask.set(r, m); }
    let spent = 0;
    const tPlace = nowMs();
    for(const [rep, mem] of members){
      if(nowMs() - tPlace > CMP_STEP_MS) break;
      const comps = cmpOf(mem);
      if(!comps || !comps.some(C => C.dims.length > 0)) continue;
      const cap = capOf.get(rep), nd = need.get(rep), blocked = dmap.get(rep) || new Set();
      const G = cmpGroupRegion(rep, mem, comps, cap, maskOf, blocked, null, nadj, nmask);
      if(G === null){ why = 'cmp-place'; return null; }
      if(G.nodes === null) continue;
      const nodes = [rep]; for(const r of G.nodes) if(r !== rep) nodes.push(r);
      const n = nodes.length, idx = new Map(nodes.map((r, i) => [r, i]));
      const adj = nodes.map(r => { const o = [], m = nadj.get(r); if(m) for(const q of m.keys()) if(idx.has(q)) o.push(idx.get(q)); return o; });
      const tiles = nodes.map(r => members.get(r));
      const cost = nodes.map((r, i) => i === 0 ? null : comps.map(C => { const c = new Array(C.dims.length + 1).fill(0); for(const id of tiles[i]){ const m = cmpMask(id, C.T); for(let k = 0; k < C.dims.length; k++) if((m >> C.dims[k]) & 1) c[k]++; c[C.dims.length]++; } return c; }));
      const bud = comps.map(C => { const b = C.dims.map(i => C.cp[DIRS[i]] - C.cnt[i]); b.push(cap - mem.length); return b; });
      const exactDims = comps.map(C => C.dims.length);          // the last entry (size) is only an upper bound
      const hasCmp = nodes.map((r, i) => i > 0 && tiles[i].some(id => ctx.compasses.has(`${id % w},${(id - id % w) / w}`)));
      const sums = comps.map(C => new Array(C.dims.length + 1).fill(0));
      const inS = new Uint8Array(n), ex = new Uint8Array(n); inS[0] = 1;
      const S = [];
      let sizeNow = mem.length, aborted = false, calls = 0;
      const valid = () => {
        if(sizeNow < nd || sizeNow > cap) return false;
        for(let i = 0; i < comps.length; i++) for(let k = 0; k < exactDims[i]; k++) if(sums[i][k] !== bud[i][k]) return false;
        const P = mem.slice();
        for(const j of S) for(const id of tiles[j]) P.push(id);
        if(!boxPlacementOk(P, rep, dmap)) return false;
        if(mem.length > 1){                                     // a group made of tiles that do not touch (merged by counting) has to be connected by the piece
          markGen++;
          for(const id of P) markBuf[id] = markGen;
          const q = [P[0]], got = new Set([P[0]]);
          for(let qi = 0; qi < q.length; qi++) for(const { e, o } of adjE[q[qi]]) if(e.state !== 1 && markBuf[o] === markGen && !got.has(o)){ got.add(o); q.push(o); }
          if(got.size !== P.length) return false;
        }
        const cells = P.map(id => { const x = id % w; return [x, (id - x) / w]; });
        return passesMarkers(cells, canonicalShapeKey(cells), ctx);
      };
      const fits = j => { for(let i = 0; i < comps.length; i++) for(let k = 0; k < sums[i].length; k++) if(sums[i][k] + cost[j][i][k] > bud[i][k]) return false; return true; };
      const partialOk = () => {
        const cells = mem.map(id => [id % w, (id - id % w) / w]);
        for(const j of S) for(const id of tiles[j]) cells.push([id % w, (id - id % w) / w]);
        return compassPartialOk(ctx, cells, cap, null, null);
      };
      // one search: a valid piece with `want` in it (-1 = any); `ex` holds the nodes it may not use. Returns the node list, null (none) or undefined (gave up)
      const search = want => {
        calls = 0; aborted = false;
        const rec = () => {
          if(++calls > CMP_QUERY_MAX || ++spent > CMP_STEP_MAX){ aborted = true; return undefined; }
          // everything the piece could still use
          const seen = new Uint8Array(n), q = [0]; seen[0] = 1;
          for(let qi = 0; qi < q.length; qi++) for(const o of adj[q[qi]]) if(!seen[o] && !ex[o]){ seen[o] = 1; q.push(o); }
          if(want >= 0 && !seen[want]) return null;
          for(let i = 0; i < comps.length; i++) for(let k = 0; k < exactDims[i]; k++){
            let avail = 0; for(const j of q) if(j > 0 && !inS[j]) avail += cost[j][i][k];
            if(sums[i][k] + avail < bud[i][k]) return null;
          }
          let tot = sizeNow; for(const j of q) if(j > 0 && !inS[j]) tot += tiles[j].length;
          if(tot < nd) return null;
          if((want < 0 || inS[want]) && valid()) return S.slice();
          // next node: towards `want`, else any node touching the piece
          let b = -1;
          if(want >= 0 && !inS[want]){
            const par = new Int32Array(n).fill(-1), qq = [];
            for(let j = 0; j < n; j++) if(inS[j]){ par[j] = j; qq.push(j); }
            for(let qi = 0; qi < qq.length && par[want] < 0; qi++) for(const o of adj[qq[qi]]) if(par[o] < 0 && !ex[o]){ par[o] = qq[qi]; qq.push(o); }
            if(par[want] < 0) return null;
            let x = want; while(!inS[par[x]]) x = par[x];
            b = x;
          } else {
            for(const j of q) if(!inS[j] && !ex[j] && adj[j].some(o => inS[o])){ b = j; break; }
          }
          if(b < 0) return null;
          if(fits(b)){
            inS[b] = 1; S.push(b); sizeNow += tiles[b].length;
            for(let i = 0; i < comps.length; i++) for(let k = 0; k < sums[i].length; k++) sums[i][k] += cost[b][i][k];
            let r = (hasCmp[b] && !partialOk()) ? null : rec();
            for(let i = 0; i < comps.length; i++) for(let k = 0; k < sums[i].length; k++) sums[i][k] -= cost[b][i][k];
            sizeNow -= tiles[b].length; S.pop(); inS[b] = 0;
            if(r !== null) return r;
          }
          ex[b] = 1;
          const r2 = rec();
          ex[b] = 0;
          return r2;
        };
        return rec();
      };
      const anyIn = new Uint8Array(n), anyOut = new Uint8Array(n);
      const note = W => { const inW = new Uint8Array(n); inW[0] = 1; for(const j of W) inW[j] = 1; for(let j = 0; j < n; j++){ if(inW[j]) anyIn[j] = 1; else anyOut[j] = 1; } };
      const W0 = search(-1);
      if(W0 === null){ why = 'cmp-place'; return null; }
      if(W0 === undefined) continue;
      note(W0);
      const excluded = [], forced = [];
      for(let x = 1; x < n && !aborted; x++){
        if(!anyIn[x]){ const W = search(x); if(W === null) excluded.push(x); else if(W) note(W); }
        if(!anyOut[x]){ ex[x] = 1; const W = search(-1); ex[x] = 0; if(W === null) forced.push(x); else if(W) note(W); }
      }
      // excluded tiles: a wall wherever they touch the piece (group)
      const nb = nadj.get(rep);
      for(const x of excluded) if(nb && nb.has(nodes[x])) for(const e of nb.get(nodes[x])) if(e.state === 0){ e.state = 1; out.push({ e, value: 'wall', rule: 'cmp-place' }); }
      if(out.length > 0) return out;
      let unioned = false;
      for(const x of forced){
        if(find(nodes[x]) === find(rep)) continue;
        const d = dmap.get(find(rep));
        if(d && d.has(find(nodes[x]))){ why = 'cmp-place'; return null; }
        union(rep, nodes[x]); unioned = true;
      }
      if(unioned){
        for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'cmp-place' }); }
        if(out.length === 0) out.again = true;
        return out;
      }
    }
    return out;
  }
  // ============================================================================================================
  // cmp-crowd: TOO MANY COMPASSES FOR THE TILES THEY SHARE. Two compass groups are either one piece or two; for each way the compass
  // groups can be split into pieces (a "partition", pruned by every pairwise fact) the counts are checked against the tiles that exist:
  // the board is cut into ATOMS (tiles that lie on the same side of every compass line); a piece takes y tiles of an atom beyond the ones it
  // already owns, every compass count is a sum of such y (and of what the piece owns) that has to be exact, the pieces together can take no more
  // tiles of an atom than it has free tiles, and a piece has its size limits. Bounds are tightened to a fixpoint (no search): a partition whose
  // bounds cross is impossible. What all the partitions that are left agree on is decided:
  //   two groups in one piece in all of them        -> they are one group (a link that need not touch)
  //   a free tile that one piece must take in all   -> it joins that piece
  //   two touching groups in two pieces in all      -> wall
  // Example: W10 for tile (2,5) wants 10 of the 15 tiles of the two left columns, and two W2 compasses of column 1 each want their own tile
  // and 2 tiles of column 0 in there as well: 10 + 3 + 3 > 15, so they can not be three pieces.
  // ============================================================================================================
  const CMP_STEP_MS = 1500;
  const CMP_CROWD_MAX_GROUPS = 12, CMP_CROWD_SUB = (globalThis.__CMP_SUB || 4);
  const caseBudget = { left: 0 };
  function compassCrowdStep(need, capOf, maskOf, dmap){
    const out = [];
    if(inProbe && !globalThis.__CMP_PROBE) return out;
    const all = [];
    for(const [rep, mem] of members){
      const comps = cmpOf(mem);
      if(comps && comps.some(C => C.dims.length > 0)) all.push({ rep, mem: mem.slice(), comps });      // a copy: the case analysis joins and rolls back groups, which changes the live arrays
    }
    if(all.length < 2 || all.length > CMP_CROWD_MAX_GROUPS) return out;
    const tCrowd = nowMs();
    const nadj = cmpNodeAdj(), nmask = new Map();
    for(const [r, mm] of members){ let x = 0; for(const id of mm) x |= roseMask[id]; nmask.set(r, x); }
    // regions per group (tile level)
    for(const g of all){
      const R = cmpGroupRegion(g.rep, g.mem, g.comps, capOf.get(g.rep), maskOf, dmap.get(g.rep) || new Set(), null, nadj, nmask);
      if(R === null){ why = 'cmp-crowd'; return null; }
      g.F = new Set();
      if(R.nodes === null) { for(const id of activeIds) g.F.add(id); }
      else for(const r of R.nodes) for(const id of members.get(r)) g.F.add(id);
    }
    // every small set of groups: the other groups are ignored (their tiles count as free), which only loosens the test
    caseBudget.left = globalThis.__CMP_CASES == null ? 60 : globalThis.__CMP_CASES;
    const idx = all.map((g, i) => i), subs = [];
    const pick = (start, cur, size) => {
      if(cur.length === size){ subs.push(cur.slice()); return; }
      for(let i = start; i < all.length; i++){ cur.push(i); pick(i + 1, cur, size); cur.pop(); }
    };
    for(let size = 2; size <= Math.min(CMP_CROWD_SUB, all.length); size++) pick(0, [], size);
    for(const sub of subs){
      if(nowMs() - tCrowd > CMP_STEP_MS) break;                  // a time guard: what is skipped is only not deduced, never wrong
      const r = crowdCore(sub.map(i => all[i]), need, capOf, dmap, nadj);
      if(r === null) return null;
      if(r.length > 0 || r.again) return r;
    }
    return out;
  }
  function crowdCore(gs, need, capOf, dmap, nadj){
    const out = [], m = gs.length;
    // demands and atoms
    const dem = [];                                            // { gi, T, d, k }
    gs.forEach((g, gi) => { for(const C of g.comps) for(const d of C.dims) dem.push({ gi, T: C.T, d, k: C.cp[DIRS[d]] }); });
    const sigOf = new Map(), atoms = [], atomOf = new Int32Array(N).fill(-1);
    for(const id of activeIds){
      let s = '';
      for(const q of dem) s += (cmpMask(id, q.T) >> q.d) & 1;
      let a = sigOf.get(s);
      if(a === undefined){ a = atoms.length; sigOf.set(s, a); atoms.push({ tiles: [], sig: s }); }
      atoms[a].tiles.push(id); atomOf[id] = a;
    }
    const A = atoms.length;
    const ownerG = new Int32Array(N).fill(-1);
    gs.forEach((g, gi) => { for(const id of g.mem) ownerG[id] = gi; });
    const free = atoms.map(at => at.tiles.filter(id => ownerG[id] < 0).length);
    const ownedBy = gs.map(g => { const o = new Array(A).fill(0); for(const id of g.mem) o[atomOf[id]]++; return o; });
    // which pairs may be one piece
    const sameOk = Array.from({ length: m }, () => new Array(m).fill(true));
    for(let i = 0; i < m; i++) for(let j = i + 1; j < m; j++){
      let ok = true;
      const d = dmap.get(gs[i].rep);
      if(d && d.has(gs[j].rep)) ok = false;
      if(ok) for(const Ci of gs[i].comps) for(const Cj of gs[j].comps) if(compassPairConflict(Ci.T % w, (Ci.T - Ci.T % w) / w, Ci.cp, Cj.T % w, (Cj.T - Cj.T % w) / w, Cj.cp)){ ok = false; break; }
      if(ok && pieceInfo(gs[i].mem.concat(gs[j].mem)) === null) ok = false;
      if(globalThis.__CMP_SAME) globalThis.__CMP_SAME({ a: gs[i].mem.map(id => [id % w, (id - id % w) / w]), b: gs[j].mem.map(id => [id % w, (id - id % w) / w]), ok, dm: !!(dmap.get(gs[i].rep) && dmap.get(gs[i].rep).has(gs[j].rep)), pi: pieceInfo(gs[i].mem.concat(gs[j].mem)) === null });
      sameOk[i][j] = sameOk[j][i] = ok;
    }
    // feasibility of one partition (array of blocks, each an array of group indices) by bound propagation; returns the per-block forced tiles or null
    const blockCache = new Map();
    function blockInfo(b){
      const key = b.join(',');
      let bi = blockCache.get(key);
      if(bi) return bi;
      const mem = []; for(const gi of b) for(const id of gs[gi].mem) mem.push(id);
      const info = b.length === 1 ? { need: need.get(gs[b[0]].rep), cap: capOf.get(gs[b[0]].rep) } : pieceInfo(mem);
      const avail = new Array(A).fill(0), availTiles = atoms.map(() => []);
      if(info){
        for(let a = 0; a < A; a++) for(const id of atoms[a].tiles){
          if(ownerG[id] >= 0) continue;
          let ok = true; for(const gi of b) if(!gs[gi].F.has(id)){ ok = false; break; }
          if(ok){ avail[a]++; availTiles[a].push(id); }
        }
      }
      bi = { mem, info, avail, availTiles, owned: new Array(A).fill(0) };
      for(const gi of b) for(let a = 0; a < A; a++) bi.owned[a] += ownedBy[gi][a];
      blockCache.set(key, bi);
      return bi;
    }
    function feasible(blocks){
      const nb = blocks.length, bis = blocks.map(blockInfo);
      for(const bi of bis) if(!bi.info) return null;
      const lo = bis.map(() => new Array(A).fill(0)), hi = bis.map((bi) => bi.avail.slice());
      const blockOf = new Array(m); blocks.forEach((b, i) => { for(const gi of b) blockOf[gi] = i; });
      // equalities: demand (block, region) ; atoms inside the region are those whose signature bit is 1
      const eqs = [];
      dem.forEach((q, qi) => {
        const bi = blockOf[q.gi], inH = [];
        let owned = 0;
        for(let a = 0; a < A; a++) if(atoms[a].sig[qi] === '1'){ inH.push(a); owned += bis[bi].owned[a]; }
        eqs.push({ bi, atoms: inH, r: q.k - owned });
      });
      for(const e of eqs) if(e.r < 0) return null;
      const sizeLo = bis.map(bi => Math.max(0, bi.info.need - bi.mem.length)), sizeHi = bis.map(bi => bi.info.cap - bi.mem.length);
      // a piece that has to leave a region spends tiles of the region on its way out: the fewest tiles of the region on a path from one of
      // its own tiles in the region to any tile it could own outside the region (an open path, no tile of another piece)
      const exitMemo = new Map();
      const exitCost = (b, qi) => {
        const key = b + ':' + qi;
        if(exitMemo.has(key)) return exitMemo.get(key);
        const q = dem[qi], inR = id => (cmpMask(id, q.T) >> q.d) & 1;
        const mine = new Set(blocks[b]);
        const okTile = id => { const o = ownerG[id]; if(o >= 0) return mine.has(o); for(const gi of blocks[b]) if(!gs[gi].F.has(id)) return false; return true; };
        const dist = new Map(), dq = [[], []];
        let cur = 0, best = Infinity;
        for(const gi of blocks[b]) for(const id of gs[gi].mem) if(inR(id)){ dist.set(id, 1); dq[0].push(id); }
        if(dist.size === 0){ exitMemo.set(key, 0); return 0; }
        for(let d = 1; d < 80 && best === Infinity; d++){
          const layer = [];
          for(const id of dq[0]) if(dist.get(id) === d) layer.push(id);
          if(layer.length === 0 && dq[0].length === 0) break;
          const next = [];
          const stack = layer.slice();
          while(stack.length){
            const id = stack.pop();
            for(const { e, o } of adjE[id]){
              if(e.state === 1 || !okTile(o)) continue;
              if(!inR(o)){ best = Math.min(best, d); continue; }
              if(!dist.has(o)){ dist.set(o, d + 1); next.push(o); }
            }
          }
          dq[0] = dq[0].filter(id => dist.get(id) > d).concat(next);
          if(dq[0].length === 0) break;
        }
        exitMemo.set(key, best);
        return best;
      };
      for(let it = 0; it < 60; it++){
        let changed = false;
        for(let b = 0; b < nb; b++) for(let qi = 0; qi < dem.length; qi++){
          let ownedR = 0, hiR = 0, outLo = 0, outOwned = 0;
          for(let a = 0; a < A; a++){
            if(atoms[a].sig[qi] === '1'){ ownedR += bis[b].owned[a]; hiR += hi[b][a]; }
            else { outLo += lo[b][a]; outOwned += bis[b].owned[a]; }
          }
          if(ownedR === 0) continue;
          let sumLo = 0; for(let a = 0; a < A; a++) sumLo += lo[b][a];
          const mustExit = outLo + outOwned > 0 || bis[b].mem.length + sumLo > ownedR + hiR || bis[b].info.need > ownedR + hiR;
          if(!mustExit) continue;
          const c = exitCost(b, qi);
          if(globalThis.__CMP_X) globalThis.__CMP_X({ blocks: JSON.stringify(blocks), b, qi, ownedR, hiR, outLo, c });
          if(c === Infinity) return null;
          const needY = c - ownedR;
          if(needY <= 0) continue;
          let sh = 0; for(let a = 0; a < A; a++) if(atoms[a].sig[qi] === '1') sh += hi[b][a];
          if(sh < needY) return null;
          for(let a = 0; a < A; a++) if(atoms[a].sig[qi] === '1'){
            const nl = needY - (sh - hi[b][a]);
            if(nl > lo[b][a]){ lo[b][a] = nl; changed = true; if(lo[b][a] > hi[b][a]) return null; }
          }
        }
        // region capacity: in each half-plane the pieces together can not take more free tiles than it has
        for(let qi = 0; qi < dem.length; qi++){
          let freeR = 0; const inR = [];
          for(let a = 0; a < A; a++) if(atoms[a].sig[qi] === '1'){ freeR += free[a]; inR.push(a); }
          const lb = new Array(nb).fill(0);
          for(let b = 0; b < nb; b++){
            let sl = 0; for(const a of inR) sl += lo[b][a];
            lb[b] = sl;
            for(const e of eqs) if(e.bi === b && e.atoms.every(a => atoms[a].sig[qi] === '1')) lb[b] = Math.max(lb[b], e.r);
            let ownedR = 0; for(const a of inR) ownedR += bis[b].owned[a];
            if(ownedR > 0){
              let outAny = 0; for(let a = 0; a < A; a++) if(atoms[a].sig[qi] !== '1') outAny += lo[b][a] + bis[b].owned[a];
              let hiR = 0; for(const a of inR) hiR += hi[b][a];
              let sumLo = 0; for(let a = 0; a < A; a++) sumLo += lo[b][a];
              if(outAny > 0 || bis[b].mem.length + sumLo > ownedR + hiR || bis[b].info.need > ownedR + hiR){
                const c = exitCost(b, qi);
                if(c === Infinity) return null;
                lb[b] = Math.max(lb[b], c - ownedR);
              }
            }
          }
          let tot = 0; for(let b = 0; b < nb; b++) tot += lb[b];
          if(tot > freeR) return null;
          for(let b = 0; b < nb; b++){
            const room = freeR - (tot - lb[b]);
            let sl = 0, sh = 0; for(const a of inR){ sl += lo[b][a]; sh += hi[b][a]; }
            if(sh > room) for(const a of inR){
              const nh = room - (sl - lo[b][a]);
              if(nh < hi[b][a]){ hi[b][a] = nh; changed = true; if(lo[b][a] > hi[b][a]) return null; }
            }
          }
        }
        for(const e of eqs){
          let sl = 0, sh = 0;
          for(const a of e.atoms){ sl += lo[e.bi][a]; sh += hi[e.bi][a]; }
          if(sl > e.r || sh < e.r) return null;
          for(const a of e.atoms){
            const nl = e.r - (sh - hi[e.bi][a]), nh = e.r - (sl - lo[e.bi][a]);
            if(nl > lo[e.bi][a]){ lo[e.bi][a] = nl; changed = true; }
            if(nh < hi[e.bi][a]){ hi[e.bi][a] = nh; changed = true; }
            if(lo[e.bi][a] > hi[e.bi][a]) return null;
          }
        }
        for(let b = 0; b < nb; b++){
          let sl = 0, sh = 0;
          for(let a = 0; a < A; a++){ sl += lo[b][a]; sh += hi[b][a]; }
          if(sl > sizeHi[b] || sh < sizeLo[b]) return null;
          for(let a = 0; a < A; a++){
            const nl = sizeLo[b] - (sh - hi[b][a]), nh = sizeHi[b] - (sl - lo[b][a]);
            if(nl > lo[b][a]){ lo[b][a] = nl; changed = true; }
            if(nh < hi[b][a]){ hi[b][a] = nh; changed = true; }
            if(lo[b][a] > hi[b][a]) return null;
          }
        }
        for(let a = 0; a < A; a++){
          let sl = 0; for(let b = 0; b < nb; b++) sl += lo[b][a];
          if(sl > free[a]) return null;
          for(let b = 0; b < nb; b++){
            const nh = free[a] - (sl - lo[b][a]);
            if(nh < hi[b][a]){ hi[b][a] = nh; changed = true; if(lo[b][a] > hi[b][a]) return null; }
          }
        }
        if(!changed) break;
      }
      // tiles a piece must take: all of its available tiles of an atom
      return blocks.map((b, i) => { const t = []; for(let a = 0; a < A; a++) if(bis[i].avail[a] > 0 && lo[i][a] === bis[i].avail[a]) for(const id of bis[i].availTiles[a]) t.push(id); return t; });
    }
    // all partitions
    const survivors = [];
    let tried = 0, over = false;
    const assign = [], blocks = [];
    const rec = i => {
      if(over) return;
      if(i === m){
        if(++tried > 6000){ over = true; return; }
        const f = feasible(blocks.map(b => b.slice()));
        if(f) survivors.push({ blocks: blocks.map(b => b.slice()), forced: f });
        return;
      }
      for(let b = 0; b < blocks.length; b++){
        if(!blocks[b].every(j => sameOk[i][j])) continue;
        blocks[b].push(i); assign[i] = b;
        rec(i + 1);
        blocks[b].pop();
      }
      blocks.push([i]); assign[i] = blocks.length - 1;
      rec(i + 1);
      blocks.pop();
    };
    rec(0);
    // case analysis: merge the groups of each surviving split, propagate everything, drop the splits that break
    if(survivors.length > 1 && !over && caseBudget.left > 0){
      const sn = snapshot(), keep = [];
      for(const sv of survivors){
        if(caseBudget.left <= 0){ keep.push(sv); continue; }
        let ok = true, merged = false;
        for(const b of sv.blocks) for(let k = 1; k < b.length && ok; k++){
          const ra = find(gs[b[0]].rep), rb = find(gs[b[k]].rep);
          if(ra !== rb){ const d = dmap.get(ra); if(d && d.has(rb)){ ok = false; break; } union(ra, rb); merged = true; }
        }
        if(ok && merged){
          caseBudget.left--;
          const was = inProbe; inProbe = true;
          const r = propagate();
          inProbe = was;
          if(r === null){ ok = false; if(globalThis.__CMP_CASEFAIL) globalThis.__CMP_CASEFAIL({ why: failWhy, blocks: JSON.stringify(sv.blocks), groups: gs.map(g => g.mem.map(id => [id % w, (id - id % w) / w])) }); }
        }
        restore(sn);
        if(ok) keep.push(sv);
      }
      survivors.length = 0; for(const sv of keep) survivors.push(sv);
    }
    if(globalThis.__CMP_DEBUG) globalThis.__CMP_DEBUG({ crowd: true, groups: gs.map(g => g.mem.map(id => [id % w, (id - id % w) / w])), tried, over, survivors: survivors.length, atoms: A, sample: survivors.slice(0, 6).map(s => JSON.stringify(s.blocks)) });
    if(over) return out;
    if(survivors.length === 0){ why = 'cmp-crowd'; return null; }
    // what every surviving partition agrees on
    const same = (s, i, j) => s.blocks.some(b => b.includes(i) && b.includes(j));
    let unioned = false;
    for(let i = 0; i < m; i++) for(let j = i + 1; j < m; j++){
      if(find(gs[i].rep) === find(gs[j].rep)) continue;
      if(survivors.every(s => same(s, i, j))){
        const d = dmap.get(find(gs[i].rep));
        if(d && d.has(find(gs[j].rep))){ why = 'cmp-crowd'; return null; }
        union(gs[i].rep, gs[j].rep); unioned = true;
      } else if(survivors.every(s => !same(s, i, j))){
        const nb = nadj.get(find(gs[i].rep));
        const es = nb && nb.get(find(gs[j].rep));
        if(es) for(const e of es) if(e.state === 0){ e.state = 1; out.push({ e, value: 'wall', rule: 'cmp-crowd' }); }
      }
    }
    if(out.length > 0 && !unioned) return out;
    for(let i = 0; i < m; i++){
      const cand = survivors.map(s => { const b = s.blocks.findIndex(bl => bl.includes(i)); return new Set(s.forced[b]); });
      for(const id of cand[0]) if(cand.every(c => c.has(id)) && find(id) !== find(gs[i].rep)){
        const d = dmap.get(find(gs[i].rep));
        if(d && d.has(find(id))){ why = 'cmp-crowd'; return null; }
        union(gs[i].rep, id); unioned = true;
      }
    }
    if(unioned){
      for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; out.push({ e, value: 'same', rule: 'cmp-crowd' }); }
      if(out.length === 0) out.again = true;
    }
    return out;
  }
  // ============================================================================================================
  // cmp-excl (tile probes): "if tile X were in the piece of compass T, would everything still work?" Join X to the group of T (they need not
  // touch), propagate everything, and look for a contradiction. A contradiction is a FACT, even though no edge is decided by it:
  // X and T can not share a piece. Facts are kept as forbidden pairs (rolled back with the probes), so every other rule sees them.
  // ============================================================================================================
  const cmpProbeCursor = { i: 0 };
  let tpLeft = opts.tileProbeTotalMs != null ? +opts.tileProbeTotalMs : 400;          // v127: the time the tile probes may still take in this solve
  function compassTileProbeStep(need, capOf, maskOf, dmap){
    const out = [];
    if(inProbe) return out;
    const t00 = Date.now();
    try {
    const t0 = t00, limitMs = Math.min(tpLeft, globalThis.__CMP_TILEPROBE_MS != null ? globalThis.__CMP_TILEPROBE_MS : (activeIds.length <= 36 ? 400 : 0));
    if(limitMs <= 0) return out;
    const nadj = cmpNodeAdj(), nmask = new Map();
    for(const [r, mem] of members){ let m = 0; for(const id of mem) m |= roseMask[id]; nmask.set(r, m); }
    const list = [];
    for(const [rep, mem] of members){ const comps = cmpOf(mem); if(comps && comps.some(C => C.dims.length > 0)) list.push({ rep, mem: mem.slice(), comps }); }
    if(list.length === 0) return out;
    const sig = spots.map(e => e.state).join('') + '|' + parent.join(',') + '|' + forbidden.length;
    if(sig === cmpProbeCursor.doneSig) return out;
    const sn = snapshot();
    let found = 0, complete = true;
    const newFacts = [];
    for(let k = 0; k < list.length; k++){
      const g = list[(cmpProbeCursor.i + k) % list.length];
      const rep = g.rep;
      const R = cmpGroupRegion(rep, g.mem, g.comps, capOf.get(rep), maskOf, dmap.get(rep) || new Set(), null, nadj, nmask);
      if(R === null || R.nodes === null) continue;
      const T = g.comps[0].T;
      for(const X of R.nodes){
        if(X === rep) continue;
        if(Date.now() - t0 > limitMs){ cmpProbeCursor.i = (cmpProbeCursor.i + k) % list.length; complete = false; break; }
        const d = dmap.get(rep);
        if(d && d.has(X)) continue;
        union(rep, X);
        const was = inProbe; inProbe = true;
        const r = propagate();
        inProbe = was;
        restore(sn);
        if(r === null){
          for(const comp of g.comps) newFacts.push([comp.T, members.get(X)[0]]);
          found++;
          if(globalThis.__CMP_EXCL) globalThis.__CMP_EXCL(T, members.get(X)[0]);
        }
      }
      if(found > 0){ cmpProbeCursor.i = (cmpProbeCursor.i + k) % list.length; break; }
      if(!complete) break;
    }
    for(const [a, b] of newFacts) forbidden.push([a, b, 'cmp-excl']);
    if(found > 0){ out.again = true; }
    else if(complete) cmpProbeCursor.doneSig = sig;
    return out;
    } finally { tpLeft -= Date.now() - t00; }                                     // v127
  }
  // ---- shape bank ----
  const BANK_MAX_CAND = 700;                              // placements tried per group and pass (more = the group is skipped: always sound)
  const bankOn = !!ctx.useBank && !!loose && loose.length > 0;
  // every shape (bank + stamps, inside the size limits) holds a 2x2 block / a bend (3 tiles of a 2x2 window)
  let bankAllBlock = false, bankAllBend = false;
  if(bankOn){
    const holds = (sh, need) => {
      const cs = sh.orients[0].cells, set = new Set(cs.map(([x, y]) => x + ',' + y));
      for(const [x, y] of cs){
        const sq = [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]].filter(([a, b]) => set.has(a + ',' + b)).length;
        if(sq >= need) return true;
      }
      return false;
    };
    bankAllBlock = loose.every(sh => holds(sh, 4));
    bankAllBend = loose.every(sh => holds(sh, 3));
  }
  // bank-place: the placements of the bank's shapes that can still be the piece of group `rep`
  function bankPlaceStep(need, capOf, dmap){
    const out = [], link = [];
    if(inProbe) return out;                                                         // placements are the expensive part: top level only (a probe made 6x slower solves)
    for(const [rep, mem] of members){
      const len = mem.length, nd = Math.max(need.get(rep), len), cp = capOf.get(rep);
      if(cp < nd) continue;
      const x0 = mem[0] % w, y0 = (mem[0] - x0) / w;
      const nkB = tsOn ? notOfIds(mem) : null;                                     // v109: not the shapes ruled out for this group
      let est = 0; for(const sh of loose) if(sh.size >= nd && sh.size <= cp && !(nkB && nkB.has(sh.key))) est += sh.orients.length * sh.size;
      if(est > BANK_MAX_CAND) continue;                                         // too many placements to be worth it (sound: nothing is decided)
      const V = [], seen = new Set(); let tries = 0, tooMany = false;
      for(const sh of loose){
        if(sh.size < nd || sh.size > cp || (nkB && nkB.has(sh.key))) continue;
        for(const ori of sh.orients){
          for(const [sx, sy] of ori.cells){
            if(++tries > BANK_MAX_CAND){ tooMany = true; break; }
            const ox = x0 - sx, oy = y0 - sy, P = []; let ok = true;
            for(const [cx, cy] of ori.cells){
              const X = cx + ox, Y = cy + oy;
              if(X < 0 || Y < 0 || X >= w || Y >= h || !ctx.isActive(X, Y)){ ok = false; break; }
              P.push(cid(X, Y));
            }
            if(!ok) continue;
            const key = P.slice().sort((a, b) => a - b).join(',');
            if(seen.has(key)) continue;
            seen.add(key);
            // the group must lie inside (markBuf is reused by boxPlacementOk, so test with a set)
            const ps = new Set(P); if(!mem.every(id => ps.has(id))) continue;
            if(boxPlacementOk(P, rep, dmap)) V.push(P);
          }
          if(tooMany) break;
        }
        if(tooMany) break;
      }
      if(tooMany) continue;
      if(V.length === 0){ why = 'bank-place'; return null; }
      placeDecide(V, 'bank-place', out, -1, link);      // v109
    }
    for(const e of link) union(e.a, e.b);
    return out;
  }
  // bank-block / bank-bend: every piece holds a 2x2 block (4 tiles) / a bend (3 tiles); a tile must be able to reach one
  function bankBlockStep(capOf, dmap){
    const need3 = bankAllBlock ? 4 : 3, tag = bankAllBlock ? 'bank-block' : 'bank-bend';
    const open = (a, b) => { const e = edgeBetween(a % w, (a - a % w) / w, b % w, (b - b % w) / w); return !!e && e.state !== 1; };
    const dist = new Int32Array(N).fill(-1), q = [];
    const mark = ids => { for(const id of ids){ if(dist[id] < 0){ dist[id] = 0; q.push(id); } } };
    const act = (x, y) => x >= 0 && y >= 0 && x < w && y < h && ctx.isActive(x, y);
    for(let y = 0; y + 1 < h; y++) for(let x = 0; x + 1 < w; x++){
      const t = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]];                    // clockwise; neighbours in the list are neighbours on the grid
      const on = t.map(([a, b]) => act(a, b));
      const id = t.map(([a, b], i) => on[i] ? cid(a, b) : -1), ok = [0, 1, 2, 3].map(i => on[i] && on[(i + 1) % 4] && open(id[i], id[(i + 1) % 4]));
      if(need3 === 4){
        if(on.every(Boolean) && ok.every(Boolean) && reps4ok(id, dmap)) mark(id);
      } else {
        for(let c = 0; c < 4; c++){                                                  // corner c with both its neighbours: tiles c-1, c, c+1 (the 4th tile of the window may be missing)
          const a = (c + 3) % 4;
          if(ok[a] && ok[c]) mark([id[a], id[c], id[(c + 1) % 4]]);
        }
      }
    }
    for(let qi = 0; qi < q.length; qi++){
      for(const { e, o } of adjE[q[qi]]){ if(e.state === 1 || dist[o] >= 0) continue; dist[o] = dist[q[qi]] + 1; q.push(o); }
    }
    for(const id of activeIds){
      const cp = capOf.get(find(id));
      if(dist[id] < 0 || need3 + dist[id] > cp){ why = tag; return null; }
    }
    return [];
  }
  // the four tiles of a window are not known to be different pieces
  function reps4ok(id, dmap){
    const r = id.map(find);
    for(let i = 0; i < 4; i++) for(let j = i + 1; j < 4; j++){ if(r[i] !== r[j]){ const d = dmap.get(r[i]); if(d && d.has(r[j])) return false; } }
    return true;
  }
  // ---- v84: match-hole (see patch_core84.py) ----
  const mhW = w + 2, mhH = h + 2, mhFill = new Int32Array(mhW * mhH); let mhFillN = 0, mhHoles = null;
  function matchHoleOk(){
    if(!mhHoles){                                                                // the board's holes: empty cells cut off from the outside
      mhHoles = new Map();
      const seen = new Uint8Array(mhW * mhH), off = (X, Y) => !(X >= 1 && Y >= 1 && X <= w && Y <= h && ctx.isActive(X - 1, Y - 1));
      for(let Y = 0; Y < mhH; Y++) for(let X = 0; X < mhW; X++){
        if(seen[Y * mhW + X] || !off(X, Y)) continue;
        const q = [[X, Y]]; seen[Y * mhW + X] = 1; let edge = false;
        for(let i = 0; i < q.length; i++){ const [x, y] = q[i]; if(x === 0 || y === 0 || x === mhW - 1 || y === mhH - 1) edge = true;
          for(const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const a = x + dx, b = y + dy;
            if(a < 0 || b < 0 || a >= mhW || b >= mhH || seen[b * mhW + a] || !off(a, b)) continue; seen[b * mhW + a] = 1; q.push([a, b]); } }
        if(!edge){ const k = canonicalShapeKey(normalizeCells(q)); mhHoles.set(k, (mhHoles.get(k) || 0) + 1); }
      }
    }
    const S0 = sizeSet || matchS0 || []; if(!S0.length) return true;
    let anyWall = false; for(const e of edges) if(e.state === 1 || e.fixed){ anyWall = true; break; }
    const S = S0.filter(z => !(anyWall && z >= ctx.totalActive)); if(!S.length) return true;
    for(const [, mem] of members){
      if(mem.length < 4) continue;
      let x0 = Infinity, x1 = -1, y0 = Infinity, y1 = -1;
      for(const id of mem){ const x = id % w, y = (id - x) / w; if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; }
      if(x1 - x0 < 2 || y1 - y0 < 2) continue;                                  // too thin to close around anything
      const inG = new Set(), first = mhFillN + 1;
      for(const id of mem){ const x = id % w; inG.add(((id - x) / w + 1) * mhW + x + 1); }
      // only cells inside the group's box can be closed in; start a fill from each of them. A fill that runs into an earlier fill of this
      // group is open (an earlier fill it can touch was cut short because it reached the outside).
      for(let y = y0 + 1; y <= y1 - 1; y++) for(let x = x0 + 1; x <= x1 - 1; x++){
        const st = (y + 1) * mhW + x + 1;
        if(mhFill[st] >= first || inG.has(st)) continue;
        const me = ++mhFillN, q = [st]; mhFill[st] = me; let edge = false, act = 0;
        for(let i = 0; i < q.length && !edge; i++){
          const c = q[i], cx = c % mhW, cy = (c - cx) / mhW;
          if(cx <= x0 || cy <= y0 || cx >= x1 + 2 || cy >= y1 + 2){ edge = true; break; }        // outside the box: open to the outside
          if(ctx.isActive(cx - 1, cy - 1)) act++;
          for(const n of [c + 1, c - 1, c + mhW, c - mhW]){
            if(inG.has(n) || mhFill[n] === me) continue;
            if(mhFill[n] >= first){ edge = true; break; }
            mhFill[n] = me; q.push(n); }
        }
        if(edge) continue;
        if(act > 0) continue;                                                     // active tiles inside may still join this very group
        const nh = mhHoles.get(canonicalShapeKey(normalizeCells(q.map(c => [c % mhW, (c - c % mhW) / mhW])))) || 0;
        if(S.every(z => nh < Math.floor(ctx.totalActive / z))){ why = 'match-hole'; return false; }
      }
    }
    return true;
  }
  let rootNeed = null, rootCap = null;                   // v88b: need / cap of the last root pass (after area-rel)
  // ---- v87a: cross (see patch_core87.py) ----
  const crSeen = new Int32Array(N); let crTick = 0;
  function crossOk(dmap){
    const split = [];
    for(const [rep, mem] of members){
      if(mem.length < 2) continue;
      const part = new Map(); let np = 0;
      for(const s0 of mem){ if(part.has(s0)) continue; const q = [s0]; part.set(s0, np);
        for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]) if(e.state === 2 && !part.has(o)){ part.set(o, np); q.push(o); }
        np++; }
      if(np >= 2) split.push({ rep, part });
    }
    if(split.length < 2) return true;
    for(let i = 0; i < split.length; i++) for(let j = i + 1; j < split.length; j++){
      const A = split[i], B = split[j], dA = dmap.get(A.rep);
      if(!dA || !dA.has(B.rep)) continue;                                   // only pieces known to differ
      const dB = dmap.get(B.rep) || new Set();
      const use = id => { const g = find(id); return g === A.rep || g === B.rep || !(dA.has(g) && dB.has(g)); };
      const tk = ++crTick, q = [A.part.keys().next().value]; crSeen[q[0]] = tk;
      for(let k = 0; k < q.length; k++) for(const { e, o } of adjE[q[k]]) if(e.state !== 1 && crSeen[o] !== tk && use(o)){ crSeen[o] = tk; q.push(o); }
      const inR = id => crSeen[id] === tk;
      let allIn = true; for(const P of [A, B]) for(const t of P.part.keys()) if(!inR(t)){ allIn = false; break; }
      if(!allIn) continue;
      const W1 = w + 1, segs = new Map(), list = [];
      const open = (id, dx, dy) => { const x = id % w, y = (id - x) / w, X = x + dx, Y = y + dy;
        if(X < 0 || Y < 0 || X >= w || Y >= h || !ctx.isActive(X, Y)) return false; const o = cid(X, Y); if(!inR(o)) return false;
        for(const { e, o: o2 } of adjE[id]) if(o2 === o) return e.state !== 1; return false; };
      for(const id of q){ const x = id % w, y = (id - x) / w;
        const add = (x0, y0, x1, y1) => { const sg = { id, a: y0 * W1 + x0, b: y1 * W1 + x1, dx: x1 - x0, dy: y1 - y0, used: false }; list.push(sg); let L = segs.get(sg.a); if(!L){ L = []; segs.set(sg.a, L); } L.push(sg); };
        if(!open(id, 0, -1)) add(x + 1, y, x, y);
        if(!open(id, 0, 1)) add(x, y + 1, x + 1, y + 1);
        if(!open(id, -1, 0)) add(x, y, x, y + 1);
        if(!open(id, 1, 0)) add(x + 1, y + 1, x + 1, y);
      }
      const lab = id => { const g = find(id); if(g === A.rep) return 'a' + A.part.get(id); if(g === B.rep) return 'b' + B.part.get(id); return null; };
      for(const s0 of list){
        if(s0.used) continue;
        const seq = []; let cur = s0;
        while(cur && !cur.used){
          cur.used = true; const L = lab(cur.id); if(L !== null && seq[seq.length - 1] !== L) seq.push(L);
          const outs = segs.get(cur.b) || []; let nxt = null;
          for(const [tx, ty] of [[cur.dy, -cur.dx], [cur.dx, cur.dy], [-cur.dy, cur.dx], [-cur.dx, -cur.dy]]){        // left, straight, right, back (the tip of a wall)
            nxt = outs.find(sg => !sg.used && sg.dx === tx && sg.dy === ty) || null; if(nxt) break; }
          cur = nxt;
        }
        while(seq.length > 1 && seq[0] === seq[seq.length - 1]) seq.pop();
        const ap = [...new Set(seq.filter(l => l[0] === 'a'))], bp = [...new Set(seq.filter(l => l[0] === 'b'))];
        for(let u = 0; u < ap.length; u++) for(let v = u + 1; v < ap.length; v++) for(let r = 0; r < bp.length; r++) for(let z = r + 1; z < bp.length; z++){
          const keep = new Set([ap[u], ap[v], bp[r], bp[z]]), c = [];
          for(const l of seq) if(keep.has(l) && c[c.length - 1] !== l) c.push(l);
          while(c.length > 1 && c[0] === c[c.length - 1]) c.pop();
          if(c.length === 4 && c[0][0] !== c[1][0] && c[1][0] !== c[2][0] && c[2][0] !== c[3][0] && c[0] !== c[2] && c[1] !== c[3]){ why = 'cross'; return false; }
        }
      }
    }
    return true;
  }
  function propagate(){
    const all = [], pos0 = propPos, held0 = farHeld; farHeld = [];          // v146: each call its own held far joins
    failAt = null; failAtTag = '';
    try {
      for(let pass = 0; pass < 1000; pass++){
        propPos = all.length;                                          // v99
        const fr = { n: null, c: null }; passFrames.push(fr);
        let part; const gate0 = farGate, pass0 = farPass;
        try {
          farGate = farPass = opts.farLast !== false && !inProbe && !searchLite;                    // v146: the blocks run without far joins
          const g1 = members.size;
          part = propagateOnce();
          // when that pass decided and joined nothing, the far joins it held back go in (the tag each was found with); counted by
          // groups, as a block can ask to go again for a join it was refused, and the probes inside a block join and undo
          if(farGate && farHeld.length && part !== null && part.length === 0 && members.size === g1){
            farGate = farPass = false; const held = farHeld; farHeld = [];
            for(const [a, b, tag] of held){ factTag = tag; try { union(a, b); } finally { factTag = ''; } }
            if(members.size !== g1){ part = []; part.again = true; }
          }
        } finally { passFrames.pop(); farGate = gate0; farPass = pass0; }
        if(part === null){ failTrace = all; return null; }               // v102: what was decided before the contradiction
        if(tsOn && fr.n) keepSizes(fr.n, fr.c);                          // v105
        if(opts.blockStats && !inProbe && !searchLite && part.length){ const bs = opts.blockStats, bn = lastBlock < 0 ? 'checks' : STEP_NAMES[lastBlock]; const o = bs[bn] || (bs[bn] = {}); for(const ch of part){ const t = tagOut(ch.rule) || 'basic'; o[t] = (o[t] || 0) + 1; } }   // v134
        if(part.length === 0 && !part.again && !tsDirty) break;
        for(const ch of part){ ch.pass = pass; all.push(ch); }          // v47: pass number, reported on the deduce events
      }
      return all;
    } finally { propPos = pos0; farHeld = held0; }
  }
  const passFrames = [];                                // v105: one frame per propagate() call: need / capOf of the pass that just ran
  function keepSizes(passNeed, passCap){
    const ndMin = minOn ? rLo : 0;                      // a lowest size that is only the Minimum stays the Minimum's (applied every pass)
    for(const [rep, lo] of passNeed){
      const hi = passCap.get(rep);
      if(lo > tLo[rep] && lo > ndMin) tLo[rep] = lo;
      if(hi < tHi[rep]) tHi[rep] = hi;
    }
  }
  const gskCache = new Map();                                                    // v126: sorted tile list -> canonical shape key
  function groupShapeKey(mem){
    const ids = mem.slice().sort((a, b) => a - b), t = ids.join(',');
    let k = gskCache.get(t);
    if(k === undefined){
      k = canonicalShapeKey(ids.map(id => [id % w, (id - id % w) / w]));
      if(gskCache.size >= 20000) gskCache.clear();
      gskCache.set(t, k);
    }
    return k;
  }
  // v134: the order of the propagation blocks (numbers = the cases of propagateOnce). STEP_ORDER_OLD is the order of v133.
  const STEP_NAMES = ["euler", "colour", "iso", "rosecut", "gdclash", "gemiso", "isok", "diffclash", "rosecover", "label", "diffsmall", "diffwall", "sizewall", "bricky", "sizecut", "areapair", "areacount", "loopy", "wallyends", "bridge", "tower", "mingle", "relbounds", "rel", "range", "area", "splitcut", "areasum", "stamp", "palisade", "bankblock", "mismatch", "grow", "reach", "matchplace", "box", "rosecutdyn", "gemplace", "mhall", "compass", "bankplace", "compassplace", "areaplace", "halfturn", "apartcover", "twosizes"];
  const STEP_ORDER = opts.ruleOrder === 'old' ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45] : [11, 7, 13, 8, 17, 18, 22, 15, 25, 26, 16, 20, 12, 32, 1, 2, 24, 39, 29, 43, 44, 45, 30, 33, 10, 31, 9, 38, 40, 14, 19, 35, 41, 21, 28, 34, 42, 37, 3, 5, 6, 36, 4, 23, 27, 0];
  let lastBlock = -1;                                   // v134: the block that ended the last pass (-1: the checks before them)
  function propagateOnce(){
    lastBlock = -1;
    tsDirty = false;
    derived = new Map(); relRaised = new Set(); relPassDom = null;    // v134: per pass (read only after relbounds of this pass)
    if(boxOn && nbOn && activeIds.length > 0){ failWhy = 'box-both'; return null; }                       // v32: Boxy and Non-boxy together
    if(solDouble){ failWhy = 'solitude-pair'; return null; }                          // v145: two symbols on one tile = two in one piece
    if(roseUnbalanced){
      let realBalanced = roseTypeList.length > 0 && roseCount[0] > 0;                      // the roses alone are fine, so it is the other symbols that break Solitude
      for(let i = 1; i < roseTypeList.length; i++) if(roseCount[i] !== roseCount[0]) realBalanced = false;
      failWhy = (solBit >= 0 && realBalanced) ? (roseCount[solBit] > roseCount[0] ? 'solitude-pair' : 'solitude-grow') : roseTag('count'); return null;   // v145
    }
    if(staticWhy){ failWhy = staticWhy; return null; }                                  // v25: the grid alone rules Match / Mismatch out
    if(opts.basicFirst !== false){                                                       // v122: groups with a wall between two of their tiles are different pieces
      const apart = new Set();
      for(const e of edges){ if(e.state !== 1) continue; const a = find(e.a), b = find(e.b); if(a !== b) apart.add(a < b ? a * N + b : b * N + a); }
      const bw = [];
      if(apart.size) for(const e of spots){ if(e.state !== 0) continue; const a = find(e.a), b = find(e.b); if(a !== b && apart.has(a < b ? a * N + b : b * N + a)){ e.state = 1; bw.push({ e, value: 'wall', rule: 'basic' }); } }
      if(bw.length) return bw;
    }
    if(heteroStatic){ failWhy = 'hetero-count'; return null; }                          // v90
    if(ctx.countInfeasible){ failWhy = 'piece-count'; return null; }                    // v104
    if(roseCutWhy){ failWhy = roseCutWhy; return null; }                                // v53: a cut needs more pieces than it has tiles
    if(opts.sameLinksEarly !== false && linkGen !== unionGen){                          // v99: neighbours already in one group are linked at once
      linkGen = unionGen;
      const same = [];
      for(const e of spots) if(e.state === 0 && find(e.a) === find(e.b)){ e.state = 2; same.push({ e, value: 'same' }); }
      if(same.length){ linkGen = unionGen; return same; }
    }
    if(dStamp && !derivePrepare()){ failWhy = why; return null; }                       // v29: shapes pinned across gemini / delta walls
    if(bothRules){ const bt = bothStep(); if(bt === null){ failWhy = why; return null; } if(bt.length > 0) return bt; }
    if(ruleMatch && !matchPrepare()){ failWhy = why; return null; }                     // v25: common size / shape list for this pass
    const diff = new Set(), dmap = new Map(), diffWhy = new Map();
    // v173: the edge e is a wall because the compass group on one side already has its number on the side of the other tile (cmp-full)
    const cmpFull = e => {
      if(opts.cmpFull === false || !ctx.compasses || ctx.compasses.size === 0) return false;
      for(const [g, t] of [[e.a, e.b], [e.b, e.a]]){
        const mem = members.get(find(g)); if(!mem) continue;
        const tx = t % w, ty = (t - tx) / w;
        for(const id of mem){
          const cx = id % w, cy = (id - cx) / w, cp = ctx.compasses.get(`${cx},${cy}`);
          if(!cp) continue;
          const sides = compassSides(cx, cy, tx, ty);
          if(!sides.some(d => cp[d] != null)) continue;
          let n = 0, ea = 0, so = 0, we = 0;
          for(const m of mem){ const x = m % w, y = (m - x) / w; if(y < cy) n++; else if(y > cy) so++; if(x > cx) ea++; else if(x < cx) we++; }
          const cnt = { n, e: ea, s: so, w: we };
          if(sides.some(d => cp[d] != null && cnt[d] >= cp[d])) return true;
        }
      }
      return false;
    };
    const addDiff = (ra, rb, tag) => {
      const k = ra < rb ? ra * N + rb : rb * N + ra;
      diff.add(k);
      if(tag && !diffWhy.has(k)) diffWhy.set(k, tag);
      if(!dmap.has(ra)) dmap.set(ra, new Set()); dmap.get(ra).add(rb);
      if(!dmap.has(rb)) dmap.set(rb, new Set()); dmap.get(rb).add(ra);
    };
    for(const e of edges){
      if(e.state !== 1) continue;
      const ra = find(e.a), rb = find(e.b);
      if(ra === rb){ failWhy = 'wall-inside'; markAt(failWhy, [e.a, e.b]); return null; }
      addDiff(ra, rb);
    }
    for(const [fa, fb, ft] of forbidden){
      const ra = find(fa), rb = find(fb);
      if(ra === rb){ failWhy = ft || 'forbidden'; markAt(failWhy, [fa, fb]); return null; }                // two tiles that cannot share a piece were forced together
      addDiff(ra, rb, ft);
    }
    if(opts.crossCheck !== false && !searchLite && !crossOk(dmap)){ failWhy = 'cross'; return null; }                        // v87a
    if(ruleMatch && opts.matchHole !== false && !staticWhy && !matchHoleOk()){ failWhy = 'match-hole'; return null; }        // v84
    const changes = [];
    let need = null, capOf = null, maskOf = null, needBase = null, needOk = 0, exits = null, needSrc = null;   // v134: worked out when a block first needs them
    const ensureNeed = () => {
      if(needOk !== 0) return needOk > 0;
      needOk = -1;
      // every group must still be able to be a piece
      need = new Map(); capOf = new Map(); maskOf = new Map(); needSrc = new Map();      // v141: needSrc = the clue that set a group's need
      if(passFrames.length){ const fr = passFrames[passFrames.length - 1]; fr.n = need; fr.c = capOf; }   // v105: this pass's bounds (its own frame: a step may run a nested propagate)
      for(const [rep, mem] of members){
        const nd = pieceInfo(mem);
        if(nd === null){ failWhy = why; markAt(failWhy, mem); return false; }       // v102: this group breaks a rule of its own (roses, polyomino, palisade size, compass, ...)
        need.set(rep, nd.need); capOf.set(rep, nd.cap); maskOf.set(rep, nd.mask); if(nd.src) needSrc.set(rep, nd.src);
        if((relOn || mingleModes.length > 0) && opts.closedSize !== false && mem.length >= nd.need && mem.length < nd.cap && groupComplete(rep, mem)){ need.set(rep, mem.length); capOf.set(rep, mem.length); }   // v55b, v72: + Size Separation / Mingle Shape
      }
      if(K > 0 && opts.roseDist !== false && !inProbe && !searchLite && !roseDistNeed(need, capOf, needSrc)){ failWhy = why; return false; }   // v139
      if(ruleMatch && !matchRefine(need, capOf)){ failWhy = why; return false; }          // v25: every group gets the common size range
      if(gdAll.length > 0 && opts.gdComplete !== false && !gdCompleteStep(need, capOf)){ failWhy = why; return false; }   // v52
      if(tsOn && gdAll.length > 0 && opts.deltaSmall !== false){                          // v106: Delta and the sizes with one shape
        for(const ge of gdAll){
          if(ge.gem) continue;
          const ra = find(ge.a), rb = find(ge.b); if(ra === rb) continue;
          for(const [x, y] of [[ra, rb], [rb, ra]]){
            const k = need.get(x); if(k !== capOf.get(x) || shapesOfSize(k) !== 1) continue;
            if(need.get(y) === k && capOf.get(y) === k){ failWhy = 'delta-shape'; markAt(failWhy, members.get(y)); return false; }
            if(k <= TS_CAP) keepOnly(y, ~(1 << k));
          }
        }
        for(const ge of gdAll){                                                        // v108: the known shape of one side is ruled out on the other
          if(ge.gem) continue;
          const ra = find(ge.a), rb = find(ge.b); if(ra === rb) continue;
          for(const [x, y] of [[ra, rb], [rb, ra]]){
            const mx = members.get(x); let kx = null;
            for(const id of mx) if(stampAt[id]){ kx = stampList[stampAt[id] - 1].key; break; }
            if(kx === null && mx.length >= need.get(x) && groupComplete(x, mx)) kx = groupShapeKey(mx);                 // v126: cached
            if(kx !== null) excludeShape(y, kx);
          }
        }
        for(const ge of gdAll){                                                        // v116: Gemini = the same shape: the two lists are shared
          if(!ge.gem) continue;
          const ra = find(ge.a), rb = find(ge.b); if(ra === rb) continue;
          const ma = members.get(ra), mb = members.get(rb);
          const na = notOfIds(ma), nb = notOfIds(mb);
          if(nb) for(const k of nb) excludeShape(ra, k);
          if(na) for(const k of na) excludeShape(rb, k);
          const sa = setOfIds(ma), sb = setOfIds(mb);
          if(sb !== -1) keepOnly(ra, sb);
          if(sa !== -1) keepOnly(rb, sa);
        }
      }
      if(heteroOn && !heteroStep(need, capOf)){ failWhy = why; return false; }            // v90
      if(tpsOn() && !twoPieceSizes(need, capOf, dmap)){ failWhy = why; return false; }      // v153
      if(psK != null && !pieceSum(need, capOf, dmap)){ failWhy = why; return false; }      // v155
      // v26: every piece has at least the Minimum (smallest size that occurs in a cover): forced growth and reachability use it
      needBase = null;
      if(minOn){
        needBase = new Map(need);                                                          // what the other rules alone ask for (for the rule names)
        if(rangeSet){ const sv = rangeSet; rangeSet = null; for(const [rep, mem] of members){ const r = pieceInfo(mem); if(r) needBase.set(rep, r.need); } rangeSet = sv; }
        for(const rep of members.keys()){
          if(need.get(rep) < rLo) need.set(rep, rLo);
          if(need.get(rep) > capOf.get(rep)){ failWhy = 'size'; markAt(failWhy, members.get(rep)); return false; }
        }
      }
      needOk = 1; return true;
    };
    const getExits = () => {                                     // v134: the open edges out of each group (forced growth, reach)
      if(exits) return exits;
      exits = new Map();
      for(const e of spots){
        if(e.state !== 0) continue;
        const ra = find(e.a), rb = find(e.b);
        if(!exits.has(ra)) exits.set(ra, []); exits.get(ra).push(e);
        if(!exits.has(rb)) exits.set(rb, []); exits.get(rb).push(e);
      }
      return exits;
    };
    for(let bi = 0; bi < STEP_ORDER.length; bi++){                     // v134: the steps in the author's order (see patch_core134.py)
      lastBlock = STEP_ORDER[bi]; farGate = farPass;                    // v146
      switch(lastBlock){
        case 0: {                                                // euler
        if(eulerBudget !== null){ const eu = eulerStep(); if(eu === null){ failWhy = why; return null; } if(eu.length > 0) return eu; }      // v42
        } break;
        case 1: {                                                // colour
        { const cl = colourStep(dmap); if(cl === null){ failWhy = why; return null; } if(cl.length > 0) return cl; }      // v44
        } break;
        case 2: {                                                // iso
        if(isoCase){ const io = isoStep(); if(io === null){ failWhy = why; return null; } if(io.length > 0) return io; }                      // v46
        } break;
        case 3: {                                                // rosecut
        if(rcOn){ const rc = roseCutStep(dmap); if(rc === null){ failWhy = why; return null; } if(rc.length > 0) return rc; }     // v53
        } break;
        case 4: {                                                // gdclash
        if(gdPairs.length > 0){ const gc = gdClashStep(dmap); if(gc === null){ failWhy = why; return null; } if(gc.again) return gc; }       // v53d
        } break;
        case 5: {                                                // gemiso
        if(gemIso){ const gi = gemIsoStep(dmap); if(gi === null){ failWhy = why; return null; } if(gi.length > 0 || gi.again) return gi; }      // v52
        if(forcedIso.length){ const sv = gemIso; try { for(const fi of forcedIso){ gemIso = fi; const gi = gemIsoStep(dmap); if(gi === null){ failWhy = why; return null; } if(gi.length > 0 || gi.again) return gi; } } finally { gemIso = sv; } }      // v155
        } break;
        case 6: {                                                // isok
        if(isoK){ const ik = isoKStep(dmap); if(ik === null){ failWhy = why; return null; } if(ik.length > 0 || ik.again) return ik; }          // v48
        } break;
        case 7: {                                                // diffclash
        if(dcPairs.length > 0){ const dc = diffClashStep(dmap); if(dc === null){ failWhy = why; return null; } if(dc.again) return dc; }       // v55
        } break;
        case 8: {                                                // rosecover
        if(rcvOn && !inProbe && !searchLite){ const cv = roseCoverStep(dmap); if(cv === null){ failWhy = why; return null; } if(cv.again) return cv; }     // v57
        } break;
        case 9: {                                                // label
        if(lbOn && (lbSized || (!inProbe && !searchLite)) && (!searchLite || opts.labelSearch !== false) && (!inProbe || opts.labelProbe !== false)){ const lb = labelStep(dmap); if(lb === null){ failWhy = why; return null; } if(lb.length > 0 || lb.again) return lb; }     // v58
        } break;
        case 10: {                                                // diffsmall
        if(dsOn && !inProbe && !searchLite){ const ds = diffSmallStep(dmap); if(ds === null){ failWhy = why; return null; } if(ds.length > 0) return ds; }     // v56
        } break;
        case 11: {                                                // diffwall
        for(const e of spots){                             // v134: links inside a group, walls between groups known to differ
          if(e.state !== 0) continue;
          const ra = find(e.a), rb = find(e.b);
          const dk = ra < rb ? ra * N + rb : rb * N + ra;
          if(ra === rb){ e.state = 2; changes.push({ e, value: 'same' }); }
          else if(diff.has(dk)){ e.state = 1; changes.push({ e, value: 'wall', rule: diffWhy.get(dk) || (cmpFull(e) ? 'cmp-full' : undefined) }); }   // v173
        }
        if(changes.length > 0) return changes;
        } break;
        case 12: {                                                // sizewall
          if(!ensureNeed()) return null;
        for(const e of spots){                             // v134: walls between groups that would break a rule together (size, ...)
          if(e.state !== 0) continue;
          const ra = find(e.a), rb = find(e.b);
          if(ra === rb || diff.has(ra < rb ? ra * N + rb : rb * N + ra)) continue;
          if(pieceInfo(members.get(ra).concat(members.get(rb))) === null && why !== 'shape-fit'){ e.state = 1; changes.push({ e, value: 'wall', rule: why === 'compass' && cmpFull(e) ? 'cmp-full' : why }); }   // v135: no shape-fit walls; v173: cmp-full
        }
        if(changes.length > 0) return changes;              // let the new walls spread before looking for forced growth
        } break;
        case 13: {                                                // bricky
          if(!ensureNeed()) return null;
        // v36: bricky
        if(briOn){
          const br = briVertexStep(dmap);
          if(br === null){ failWhy = why; return null; }
          if(br.length > 0) return br;
        }
        } break;
        case 14: {                                                // sizecut
          if(!ensureNeed()) return null;
        { const sc = sizeCutStep(); if(sc === null){ failWhy = why; return null; } if(sc.length > 0) return sc; }       // v69c
        } break;
        case 15: {                                                // areapair
          if(!ensureNeed()) return null;
        if(areaPairOn){ const ap = areaPairStep(dmap); if(ap === null){ failWhy = why; return null; } if(ap.again) return ap; }      // v122
        } break;
        case 16: {                                                // areacount
          if(!ensureNeed()) return null;
        // v110: how many pieces each area closed in by walls holds (roses / Solitude, Match, sizes, the board's count)
        if(K > 0 || ruleMatch || (pcOn && !inProbe) || rbOn || rcOnA || reOn){
          const ac = areaCountStep(!(K > 0 || ruleMatch || (pcOn && !inProbe)), dmap);      // v168: else the area wall budget alone
          if(ac === null){ failWhy = why; return null; }
          if(ac.length > 0 || ac.again) return ac;
        }
        } break;
        case 17: {                                                // loopy
          if(!ensureNeed()) return null;
        // v37: loopy
        if(looOn){
          const lp = loopyStep(dmap);
          if(lp === null){ failWhy = why; return null; }
          if(lp.length > 0) return lp;
        }
        } break;
        case 18: {                                                // wallyends
          if(!ensureNeed()) return null;
        // v96: wally-ends (a Wally piece is a path with two ends, a ring or a single tile)
        if(weOn){ const we = wallyEndsStep(); if(we === null){ failWhy = why; return null; } if(we.length > 0) return we; }
        } break;
        case 19: {                                                // bridge
          if(!ensureNeed()) return null;
        { const br = bridgeStep();
          if(br === null){ failWhy = why; return null; }
          if(br.length > 0) return br; }
        } break;
        case 20: {                                                // tower
          if(!ensureNeed()) return null;
        // v33: watchtowers, shape bank
        if(towerOn){
          const tw = towerStep(capOf, dmap);
          if(tw === null){ failWhy = why; return null; }
          if(tw.length > 0) return tw;
        }
        } break;
        case 21: {                                                // mingle
          if(!ensureNeed()) return null;
        // Size Separation / Mingle Shape: neighbouring pieces differ (tightens need / capOf, may decide edges)
        if(mingleModes.length > 0){
          const mg = mingleStep(need, capOf);
          if(mg === null){ failWhy = why; return null; }
          if(mg.length > 0) return mg;
        }
        } break;
        case 22: {                                                // relbounds
          if(!ensureNeed()) return null;
        // v27: walls that compare sizes (lt / gt / diffN / gemini): the sizes each piece can still have
        if(capAllOn && !inProbe && !searchLite){                 // v140: the reach cap for every group of 2+ tiles (Match / Heterogeneous / Mingle read maximums)
          const none = new Set();
          for(const [rep, mem] of members){
            if(mem.length < 2) continue;
            const cap = capOf.get(rep), lim = Math.min(cap, 24) + 1;
            const n = reachCount(rep, mem, dmap.get(rep) || none, null, lim, cap);
            if(n >= lim) continue;
            if(n < need.get(rep)){ failWhy = 'reach'; markAt(failWhy, mem); return null; }
            capOf.set(rep, n);
          }
        }
        if(relOn){
          if(opts.reachCap !== false && (!searchLite || opts.reachCapSearch === true)){   // v101: a piece stays inside the tiles its group can still reach (v126: not in the final search)
            const seen = new Set(), none = new Set();
            for(const re of relEdges) for(const t of [re.a, re.b]){
              const rep = find(t); if(seen.has(rep)) continue; seen.add(rep);
              const cap = capOf.get(rep), lim = Math.min(cap, 24) + 1;
              const n = reachCount(rep, members.get(rep), dmap.get(rep) || none, null, lim, cap);      // v132: with the cap
              if(n >= lim) continue;                                               // it reaches as many tiles as it may have (or too many to matter)
              if(n < need.get(rep)){ failWhy = 'reach'; markAt(failWhy, members.get(rep)); return null; }
              capOf.set(rep, n);
            }
          }
          if(relStep(need, capOf, dmap, 'bounds') === null){ failWhy = why; return null; }   // v134: the bounds only
        }
        if(!inProbe && !searchLite){ rootNeed = need; rootCap = capOf; }                                                  // v88b
        } break;
        case 23: {                                                // rel
          if(!ensureNeed()) return null;
        if(relOn){                                                  // v134: the walls of relStep, from the bounds of relbounds in this pass
          const rl = relStep(need, capOf, dmap, 'walls');
          if(rl === null){ failWhy = why; return null; }
          if(rl.length > 0) return rl;
          if(rpOn && !inProbe && !searchLite){ const rp = relPlaceStep(need, capOf, dmap); if(rp === null){ failWhy = why; return null; } if(rp.length > 0) return rp; }   // v174
          if(rsOn && !inProbe && !searchLite){ const rp = relShapeStep(need, capOf, dmap); if(rp === null){ failWhy = why; return null; } if(rp.length > 0) return rp; }   // v175
        }
        } break;
        case 24: {                                                // range
          if(!ensureNeed()) return null;
        // v26: regions closed in by walls must be coverable by pieces of the allowed sizes
        if(RI){
          const rg = rangeStep(need, capOf);
          if(rg === null){ failWhy = why; return null; }
          if(rg.length > 0 || rg.again) return rg;
        }
        } break;
        case 25: {                                                // area
          if(!ensureNeed()) return null;
        // v27: area numbers (and stamps): how many pieces do the numbers need in each region closed in by walls?
        if((areaOn || relOn) && !inProbe){
          const ar = areaStep(dmap, addDiff);
          if(ar === null){ failWhy = why; return null; }
          if(ar.length > 0 || ar.again) return ar;
        }
        } break;
        case 26: {                                                // splitcut
          if(!ensureNeed()) return null;
        // v92c: split-cut. The parts of a split group must meet through tiles that may still join it (not across walls, not through groups known
        // to be other pieces or holding a rose type it already has). A group that every such connection passes through belongs to its piece.
        if(opts.splitCut !== false && (!searchLite || opts.splitCutSearch !== false)) for(const [rep, mem] of members){
          if(mem.length < 2) continue;
          const part = new Map(); let np = 0;
          for(const s0 of mem){
            if(part.has(s0)) continue;
            const q = [s0]; part.set(s0, np);
            for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]) if(e.state === 2 && !part.has(o)){ part.set(o, np); q.push(o); }
            np++;
          }
          if(np < 2) continue;
          const blocked = dmap.get(rep), mask = K > 0 ? maskOf.get(rep) : 0;
          const nodeOf = new Map(), gOf = [];                                  // other groups -> node np + k
          const node = t => { const g = find(t); if(g === rep) return part.get(t);
            let n = nodeOf.get(g);
            if(n === undefined){ n = ((blocked && blocked.has(g)) || (mask && (maskOf.get(g) & mask))) ? -1 : np + gOf.length; if(n >= 0) gOf.push(g); nodeOf.set(g, n); }
            return n; };
          const adj = [];
          const link = (a, b) => { (adj[a] || (adj[a] = new Set())).add(b); (adj[b] || (adj[b] = new Set())).add(a); };
          for(const e of edges){ if(e.state === 1) continue; const a = node(e.a), b = node(e.b); if(a >= 0 && b >= 0 && a !== b) link(a, b); }
          const nn = np + gOf.length, disc = new Int32Array(nn).fill(-1), low = new Int32Array(nn), term = new Int32Array(nn), must = [];
          let clock = 0;
          const dfs = (v, par) => {
            disc[v] = low[v] = clock++; term[v] = v < np ? 1 : 0;
            if(adj[v]) for(const c of adj[v]){
              if(c === par) continue;
              if(disc[c] >= 0){ if(disc[c] < low[v]) low[v] = disc[c]; continue; }
              dfs(c, v);
              if(low[c] < low[v]) low[v] = low[c];
              term[v] += term[c];
              if(v >= np && low[c] >= disc[v] && term[c] > 0 && must.indexOf(v) < 0) must.push(v);
            }
          };
          dfs(0, -1);
          if(term[0] < np){ failWhy = 'grow'; markAt(failWhy, mem); return null; }                   // a part can not be reached at all
          if(must.length){
            for(const v of must){ const y = members.get(gOf[v - np])[0];
              if(farGate && !inProbe && !searchLite && !groupsTouch(find(rep), find(y))){ farHeld.push([mem[0], y, 'split-cut']); continue; }   // v146: held back too
              const fr = factRec; if(fr) factLog.push([mem[0], y, 'split-cut', propPos]); factRec = false; union(rep, gOf[v - np]); factRec = fr; }
            bump('split-cut'); changes.again = true; return changes;
          }
        }
        } break;
        case 27: {                                                // areasum
          if(!ensureNeed()) return null;
        // v40: area numbers that exactly fill a region (no piece without a number can exist)
        if(areaOn){
          const as = areaSumStep(dmap);
          if(as === null){ failWhy = why; return null; }
          if(as.length > 0 || as.again) return as;                                     // v77: .again after area-join
        }
        } break;
        case 28: {                                                // stamp
          if(!ensureNeed()) return null;
        // stamps: where can each one still go?
        if(stampTiles.length > 0){
          const st = stampStep(dmap);
          if(st === null){ failWhy = why; return null; }
          if(st.length > 0 || st.again) return st;
        }
        } break;
        case 29: {                                                // palisade
          if(!ensureNeed()) return null;
        // v35: palisades
        if(palOn){
          const pl = palisadeStep(dmap);
          if(pl === null){ failWhy = why; return null; }
          if(pl.length > 0) return pl;
        }
        } break;
        case 43: {                                                // halfturn (v149)
        if(htOn()){ const ht = halfTurnStep(dmap); if(ht === null){ failWhy = why; return null; } if(ht.length > 0) return ht; }
        } break;
        case 44: {                                                // apartcover (v151)
          if(!ensureNeed()) return null;
        if(opts.apartCover !== false && !searchLite){ const wc = apartCoverStep(need, dmap); if(wc === null){ failWhy = why; return null; } if(wc.length > 0 || wc.again) return wc; }
        } break;
        case 45: {                                                // twosizes (v152)
        if(twoSizesOn()){ const tz = twoSizesStep(dmap); if(tz === null){ failWhy = why; return null; } if(tz.length > 0 || tz.again) return tz; }
        } break;
        case 30: {                                                // bankblock
          if(!ensureNeed()) return null;
        if(bankOn && (bankAllBlock || bankAllBend)){ if(bankBlockStep(capOf, dmap) === null){ failWhy = why; return null; } }      // v95: own step
        } break;
        case 31: {                                                // mismatch
          if(!ensureNeed()) return null;
        // Mismatch: all pieces differ (same-shape stamps / pinned shapes are one piece; pinned shapes leave the others), Match: closed regions
        if(ruleMismatch){
          const mm = mismatchStep(need, capOf, dmap);
          if(mm === null){ failWhy = why; return null; }
          if(mm.length > 0 || mm.again) return mm;
        }
        } break;
        case 32: {                                                // grow
          if(!ensureNeed()) return null;
        // forced growth: a group smaller than the piece it must become -- or lacking a rose type -- that has exactly one open edge out has to use it
        getExits();
        // v111: what a group still lacks before it can be a finished piece (null = nothing): one answer per rule
        const growNeed = (rep, mem) => {
          if(K > 0 && maskOf.get(rep) !== FULL) return roseTag('grow');                       // roses / Solitude: a type is missing
          if(mem.length < need.get(rep)){
            if(needBase !== null && mem.length >= needBase.get(rep)) return relRaised.has(rep) ? 'area-rel' : 'min-grow';   // v26: it is the Minimum that asks for more tiles
            return relRaised.has(rep) ? 'area-rel' : needSrc.get(rep) === 'compass' ? 'cmp-wrap' : 'grow';      // v141
          }
          if(nbOn && capOf.get(rep) > mem.length){ const b = groupBox(mem); if(b.bw * b.bh === mem.length) return 'nonbox-grow'; }   // Non-boxy: a rectangle must grow
          return null;
        };
        for(const [rep, mem] of members){
          const tag = growNeed(rep, mem);
          if(tag === null) continue;
          const ex = exits.get(rep) || [];
          if(ex.length === 0){ failWhy = (tag === 'grow' || tag === 'area-rel' || tag === 'min-grow') ? ((needBase !== null && mem.length >= needBase.get(rep)) ? 'min-reach' : 'no-exit') : tag; markAt(failWhy, mem); return null; }   // nowhere to grow
          if(ex.length === 1){ const e = ex[0]; e.state = 2; union(e.a, e.b); changes.push({ e, value: 'same', rule: tag }); return changes; }
        }
        } break;
        case 33: {                                                // reach
          if(!ensureNeed()) return null;
        // reachability look-ahead (groups that still have to grow, lack a rose, or carry a compass)
        for(const [rep, mem] of members){
          const compassIn = hasCompass && mem.some(id => { const x = id % w; return ctx.compasses.has(`${x},${(id - x) / w}`); });
          const lacks = K > 0 && maskOf.get(rep) !== FULL;
          if(mem.length >= need.get(rep) && !compassIn && !lacks) continue;
          const blocked = dmap.get(rep) || new Set(), nd = need.get(rep), cp = capOf.get(rep);
          const fast = K === 0 && !compassIn;                  // v26: without roses / compasses only the NUMBER of reachable tiles matters: count with early exit
          const baseNd = needBase !== null ? needBase.get(rep) : nd;
          let reachCnt = 0;
          boxOf(rep, mem, cp);                                 // v112
          const reachFails = closed => {
            if(fast){ reachCnt = reachCount(rep, mem, blocked, closed, nd, cp); reachWhy = 'reach'; return reachCnt < nd; }
            return !reachOk(rep, mem, blocked, closed, nd, cp);
          };
          const reachTag = closed => {                         // the Minimum alone made it fail: the group could still reach what its other rules need
            if(reachWhy === 'reach' && needSrc.has(rep) && !relRaised.has(rep)){ const s = needSrc.get(rep); return s === 'compass' ? 'cmp-reach' : s; }   // v141
            if(reachWhy !== 'reach' || nd === baseNd) return reachWhy;
            return (fast ? reachCnt >= baseNd : reachOk(rep, mem, blocked, closed, baseNd, cp)) ? (relRaised.has(rep) ? 'area-rel' : 'min-reach') : reachWhy;   // v101
          };
          if(reachFails(null)){ failWhy = reachTag(null); markAt(failWhy, mem); return null; }
          for(const e of (getExits().get(rep) || [])){
            if(reachFails(e)){ e.state = 2; union(e.a, e.b); changes.push({ e, value: 'same', rule: reachTag(e) }); return changes; }
          }
        }
        } break;
        case 34: {                                                // matchplace
          if(!ensureNeed()) return null;
        // Match with one shape left: where can it still go, for every group?
        if(ruleMatch && matchList && matchList.length === 1){
          const mp = matchPlaceStep(dmap);
          if(mp === null){ failWhy = why; return null; }
          if(mp.length > 0 || mp.again) return mp;
        }
        } break;
        case 35: {                                                // box
          if(!ensureNeed()) return null;
        // v32: Boxy / Non-boxy
        if(boxOn || nbOn){
          const bx = boxStep(need, capOf, dmap);
          if(bx === null){ failWhy = why; return null; }
          if(bx.length > 0 || bx.again) return bx;
        }
        } break;
        case 36: {                                                // rosecutdyn
          if(!ensureNeed()) return null;
        if(rcDyn && (!inProbe || opts.roseCutProbe !== false) && (!searchLite || opts.roseCutSearch === true)){      // v53: rose-cut again, with the walls decided so far (not inside the final search: too slow there)
          const rd = roseCutDynStep(dmap);
          if(rd === null){ failWhy = why; return null; }
          if(rd.length > 0 || rd.again) return rd;
        }
        } break;
        case 37: {                                                // gemplace
          if(!ensureNeed()) return null;
        if(gpOn && !inProbe && !searchLite){ const gp = gemPlaceStep(need, capOf, dmap); if(gp === null){ failWhy = why; return null; } if(gp.length > 0) return gp; }     // v64 (after relStep: gemini sizes shared)
        } break;
        case 38: {                                                // mhall
          if(!ensureNeed()) return null;
        if(mhOn && !inProbe && !searchLite){ const mh = boxHallStep(need, capOf, dmap, polyCands, 'mismatch-hall'); if(mh === null){ failWhy = why; return null; } if(mh.length > 0) return mh; }     // v60 (needs need / capOf of this pass)
        } break;
        case 39: {                                                // compass
          if(!ensureNeed()) return null;
        // v38: compass
        if(hasCompass){
          const cm = compassStep(need, capOf, maskOf, dmap);
          if(cm === null){ failWhy = why; return null; }
          if(cm.length > 0 || cm.again) return cm;
        }
        } break;
        case 40: {                                                // bankplace
          if(!ensureNeed()) return null;
        if(bankOn){
          const bp = bankPlaceStep(need, capOf, dmap);
          if(bp === null){ failWhy = why; return null; }
          if(bp.length > 0) return bp;
        }
        } break;
        case 41: {                                                // compassplace
          if(!ensureNeed()) return null;
        if(hasCompass && (!inProbe || globalThis.__CMP_PROBE)){                          // v38: where can each compass piece still go?
          const cpl = compassPlaceStep(need, capOf, maskOf, dmap);
          if(cpl === null){ failWhy = why; return null; }
          if(cpl.length > 0 || cpl.again) return cpl;
          const crd = compassCrowdStep(need, capOf, maskOf, dmap);
          if(crd === null){ failWhy = why; return null; }
          if(crd.length > 0 || crd.again) return crd;
          const tpr = compassTileProbeStep(need, capOf, maskOf, dmap);
          if(tpr.length > 0 || tpr.again) return tpr;
        }
        } break;
        case 42: {                                                // areaplace
          if(!ensureNeed()) return null;
        if(areaOn && apSmallK && !searchLite){                                 // v53b: where can each area-number piece go? (few pieces only)
          const ap = areaPlaceStep(dmap);
          if(ap === null){ failWhy = why; return null; }
          if(ap.length > 0 || ap.again) return ap;
        }
        } break;
      }
    }
    return changes;
  }

  // ---- pieces that are finished: every boundary of the group is a decided wall ----
  const announced = new Set();
  function completeShapes(rootsToCheck){
    const out = [];
    for(const root0 of rootsToCheck){
      const root = find(root0);
      if(announced.has(root)) continue;
      const cells = members.get(root);
      let complete = true;
      scan:
      for(const id of cells){
        const c = id % w, r = (id - c) / w;
        for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const nc = c+dc, nr = r+dr;
          if(nc < 0 || nr < 0 || nc >= w || nr >= h || !ctx.isActive(nc,nr)) continue;
          if(find(cid(nc,nr)) === root) continue;
          const e = edgeBetween(c, r, nc, nr);
          if(!e || e.state !== 1){ complete = false; break scan; }
        }
      }
      if(complete){
        announced.add(root);
        out.push(cells.map(id => { const c = id % w; return [c, (id - c) / w]; }));
      }
    }
    return out;
  }

  // ---- the order spots are examined in ----
  let spotOrder = spots.slice();
  if(order === 'clues'){
    const dist = new Map(), queue = [];
    const seed = (c,r) => { const k = cid(c,r); if(ctx.isActive(c,r) && !dist.has(k)){ dist.set(k, 0); queue.push(k); } };
    for(const id of activeIds){ const c = id % w, r = (id - c) / w; if(symbolCountAt(c, r, ctx) > 0) seed(c, r); }
    for(const se of (specialEdges || [])){ seed(se.c1, se.r1); seed(se.c2, se.r2); }
    if(ctx.watchtowers) for(const k of ctx.watchtowers.keys()){ const [vx,vy] = k.split(',').map(Number); seed(vx-1,vy-1); seed(vx,vy-1); seed(vx-1,vy); seed(vx,vy); }
    for(let qi=0; qi<queue.length; qi++){
      const id = queue[qi], c = id % w, r = (id - c) / w, d = dist.get(id);
      for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nc = c+dc, nr = r+dr;
        if(nc < 0 || nr < 0 || nc >= w || nr >= h || !ctx.isActive(nc,nr)) continue;
        const k = cid(nc,nr);
        if(!dist.has(k)){ dist.set(k, d+1); queue.push(k); }
      }
    }
    const pri = e => Math.min(dist.has(e.a) ? dist.get(e.a) : 1e9, dist.has(e.b) ? dist.get(e.b) : 1e9);
    spotOrder = spots.map((e, i) => ({ e, i, p: pri(e) })).sort((x, y) => x.p - y.p || x.i - y.i).map(x => x.e);
  }

  // ---- bookkeeping ----
  const stats = { spots: spots.length, tests: 0, contradictions: 0, timeouts: 0, solutionsSeen: 0,
                  bySearch: 0, byInference: 0, scanMs: 0, scans: 0, byRule: {} };
  const bump = rule => { const r = rule || 'basic'; stats.byRule[r] = (stats.byRule[r] || 0) + 1; };
  const openCount = () => { let n = 0; for(const e of spots) if(e.state === 0) n++; return n; };
  const counts = () => { let walls = 0, same = 0, open = 0; for(const e of spots){ if(e.state === 1) walls++; else if(e.state === 2) same++; else open++; } return { walls, links: same, open }; };

  // ---- witness: a complete tiling known to satisfy everything decided so far ----
  let witness = null;                           // { pieces, pieceOf: Int32Array }
  function setWitness(pieces){
    const pieceOf = new Int32Array(N).fill(-1);
    pieces.forEach((p, idx) => p.cells.forEach(([c,r]) => { pieceOf[cid(c,r)] = idx; }));
    witness = { pieces, pieceOf };
  }
  const witnessValue = e => witness.pieceOf[e.a] === witness.pieceOf[e.b] ? 'same' : 'wall';

  // ---- one narrow search ----
  // The time of one narrow search is split between orderings that are good at different things: 'near' grows outward
  // from the edge (finds contradictions that come from the edge's neighbourhood), 'first' covers the edge's two tiles
  // and then uses the normal ordering (finds tilings quickly). Either one running dry is a proof.
  // portfolio: list of [focusMode, share of the time]; a single mode can be forced with opts.focusMode.
  const nearShare = opts.nearShare != null ? Math.min(1, Math.max(0, opts.nearShare)) : 0.4;
  const portfolio = focusMode === 'mix'
    ? [['near', nearShare], ['first', 1 - nearShare]].filter(p => p[1] > 0)
    : [[focusMode, 1]];
  function narrow(e, assume, ms){                // v159: ms = a time for this test (edge steps)
    const extra = new Set(), links = [];
    for(const x of spots){
      if(x.state === 1) extra.add(x.key);
      else if(x.state === 2) links.push([x.c1, x.r1, x.c2, x.r2]);
    }
    if(assume === 'wall') extra.add(e.key); else links.push([e.c1, e.r1, e.c2, e.r2]);
    const t0 = nowMs();
    let outcome = 'timeout', pieces = null;
    for(const [mode, share] of portfolio){
      const o = { extraWalls: extra, links, focus: [[e.c1, e.r1], [e.c2, e.r2]], focusMode: mode,
                  deadline: ms != null ? nowMs() + ms * share : testNodes ? null : nowMs() + testMs * share };
      let result = 'contradiction';
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, (testNodes && ms == null) ? Math.max(1, Math.round(testNodes * share)) : 0, o)){
        if(ev.type === 'solution'){ result = 'solution'; pieces = ev.pieces; break; }
        if(ev.type === 'timeout' || ev.type === 'budget-exceeded'){ result = 'timeout'; break; }
      }
      outcome = result;
      if(result !== 'timeout') break;           // proved or found a tiling: no need for the other ordering
    }
    return { outcome, pieces, ms: nowMs() - t0 };
  }

  // applies a proven value, then lets inference spread it. Yields deduce / shape events.
  // Returns false when the puzzle turned out to be contradictory.
  let causeN = 0;                                  // v47: number of the current apply() call (see the header of patch_core47.py)
  function* apply(e, value, source, rule, rawWhy){
    const cause = ++causeN;
    e.state = value === 'wall' ? 1 : 2;
    if(value === 'same') union(e.a, e.b);
    if(source === 'search'){ stats.bySearch++; bump('search'); } else { stats.byInference++; bump(rule); }
    const touched = [e.a, e.b];
    let c = counts();
    yield { type: 'deduce', spot: spotView(e), value, source, rule: source === 'search' ? 'search' : (tagOut(rule) || 'basic'), via: source === 'search' ? 'search' : 'probe', why: rawWhy || '', cause, pass: -1, open: c.open, walls: c.walls, links: c.links };
    factLog.length = 0; factRec = true;
    let changes; try { changes = propagate(); } finally { factRec = false; }
    if(changes === null) return false;
    for(let ci = 0; ci < changes.length; ci++){
      const ch = changes[ci];
      yield* drainFacts(cause, ci);                                     // v99: a fact comes just before the decisions that followed it
      stats.byInference++; bump(ch.rule);
      touched.push(ch.e.a, ch.e.b);
      c = counts();
      yield { type: 'deduce', spot: spotView(ch.e), value: ch.value, source: 'inference', rule: tagOut(ch.rule) || 'basic', via: 'rule', cause, pass: ch.pass, open: c.open, walls: c.walls, links: c.links };
    }
    yield* drainFacts(cause);
    for(const cells of completeShapes(touched)) yield { type: 'shape', cells, cause };
    return true;
  }

  // v93: facts about tiles that do not touch, reported to the page
  const factXY = id => [id % w, (id - id % w) / w];
  function* drainFacts(cause, upTo){                     // v99: only the facts logged before decision upTo (all when upTo is undefined)
    while(factLog.length && (upTo === undefined || (factLog[0][3] || 0) <= upTo)){ const [a, b, rule] = factLog.shift(); yield { type: 'fact', kind: 'join', a: factXY(a), b: factXY(b), rule, cause }; }
  }
  // ---- start ----
  yield { type: 'plan', spots: spots.length, fixedWalls: edges.length - spots.length, order };
  if(opts.preAssume) for(const [k, v] of opts.preAssume){                                  // v52: analysis only
    const e = edgeByKey.get(k);
    if(!e || e.state !== 0) continue;
    e.state = v === 'wall' ? 1 : 2; if(v !== 'wall') union(e.a, e.b);
  }
  if(opts.preJoin) for(const [x1, y1, x2, y2] of opts.preJoin) union(find(cid(x1, y1)), find(cid(x2, y2)));   // v87: tests only (fuzz_cross87)
  if(opts.preApart) for(const [x1, y1, x2, y2] of opts.preApart) forbidden.push([cid(x1, y1), cid(x2, y2), 'pre']);            // v92: tests only
  factRec = true;
  let initial; try { initial = propagate(); } finally { factRec = false; }
  if(initial === null){ failWhy = tagOut(failWhy); yield { type: 'impossible-early', reason: WHY_TEXT[failWhy] || 'contradictory walls', why: failWhy }; return; }
  for(let ci = 0; ci < initial.length; ci++){
    const ch = initial[ci];
    yield* drainFacts(0, ci);                                           // v99: facts in order
    stats.byInference++; bump(ch.rule);
    const c = counts();
    yield { type: 'deduce', spot: spotView(ch.e), value: ch.value, source: 'inference', rule: tagOut(ch.rule) || 'basic', via: 'rule', cause: 0, pass: ch.pass, open: c.open, walls: c.walls, links: c.links };
  }
  yield* drainFacts(0);
  for(const cells of completeShapes(activeIds)) yield { type: 'shape', cells, cause: 0 };

  let twoSolutions = null;                  // set when two different tilings were seen
  const scanStart = nowMs();

  // runs both/one narrow search(es) on a spot; returns { progress, end } where end is 'impossible' | 'two' | null
  function* testSpot(e, index){
    const sides = (useWitness && witness) ? [witnessValue(e) === 'wall' ? 'same' : 'wall'] : ['wall', 'same'];
    for(const assume of sides){
      const c = counts();
      yield { type: 'testing', spot: spotView(e), assume, index, open: c.open, walls: c.walls, links: c.links };
      const r = narrow(e, assume);
      stats.tests++;
      if(r.outcome === 'contradiction'){ stats.contradictions++; scanTimeoutRun = 0; scanHit = true; }
      else if(r.outcome === 'timeout'){ stats.timeouts++; scanTimeoutRun++; }
      else { stats.solutionsSeen++; scanTimeoutRun = 0; }
      yield { type: 'tested', spot: spotView(e), assume, outcome: r.outcome, ms: r.ms };
      if(r.outcome === 'contradiction'){
        const ok = yield* apply(e, assume === 'wall' ? 'same' : 'wall', 'search');
        if(ok){ const pr = yield* probeLoop(); if(pr === 'impossible') return { progress: true, end: 'impossible' }; }
        return { progress: true, end: ok ? null : 'impossible' };
      }
      if(r.outcome === 'solution'){
        if(witness && witnessValue(e) !== assume){
          twoSolutions = [witness.pieces, r.pieces];
          return { progress: false, end: 'two' };
        }
        if(!witness) setWitness(r.pieces);
      }
    }
    return { progress: false, end: null };
  }

  // ---- probing ----
  function snapshot(){ farGate = false; return { fx: factLog.length, st: spots.map(e => e.state), parent: parent.slice(), mem: Array.from(members, ([k, v]) => [k, v.slice()]), fl: forbidden.length, hcg: hallCacheGen, ss: sizeSet, ml: matchList, rs: rangeSet, tl: tLo.slice(), th: tHi.slice(), tx: tSet.slice(), tn: tNot.slice(), tb: tBx.slice(), td: tsDirty, rp: relPassDom, rd: derived, rr: relRaised }; }      // v105: + the tile sizes      // v83b: + the per-pass size / shape lists
  function restore(sn){
    if(sn.hcg !== hallCacheGen){ hallCache = new Map(); hallCacheGen++; }        // v63: back past the last cache write: drop the cache
    if(sn.fl != null) forbidden.length = sn.fl;
    if(sn.fx != null && factLog.length > sn.fx) factLog.length = sn.fx;                // v93
    spots.forEach((e, i) => { e.state = sn.st[i]; });
    parent.set(sn.parent); members.clear(); for(const [k, v] of sn.mem) members.set(k, v.slice());
    if('ss' in sn){ sizeSet = sn.ss; matchList = sn.ml; rangeSet = sn.rs; }                    // v83b
    if(sn.tb){ tBx.set(sn.tb); } rbRep = -1;                                    // v112
    if(sn.tl){ tLo.set(sn.tl); tHi.set(sn.th); }                                              // v105
    if(sn.tx) tSet.set(sn.tx);                                                                // v106
    if(sn.tn){ for(let i = 0; i < N; i++) tNot[i] = sn.tn[i]; }                               // v108
    if('td' in sn) tsDirty = sn.td;                                                           // v124: a rolled-back trial leaves the pass unchanged
    if('rp' in sn){ relPassDom = sn.rp; derived = sn.rd; relRaised = sn.rr; }                 // v163: and the pass's size domains (a trial's pass replaced them)
  }
  function assumeOk(e, value){
    e.state = value === 'wall' ? 1 : 2;
    if(value === 'same') union(e.a, e.b);
    inProbe = true;
    const ok = propagate() !== null;
    inProbe = false;
    return ok;
  }
  stats.probes = 0; stats.probeDeductions = 0;
  // ---- v155: the Gemini orientation probe (gemini-iso, see build/patch_core155.py) ----
  stats.gemCases = 0; stats.gemForced = 0;
  const gcMemo = new Map(); let gcSpent = 0;
  function* gemCaseProbe(){ const tq = nowMs(); try { return yield* gemCaseProbe0(); } finally { gcSpent += nowMs() - tq; } }
  // v162: Match with two pieces: try every isometry the board allows from piece A onto piece B (see patch_core162.py)
  let mcSpent = 0, mcLast = -1, mcCases = null;
  function* matchCaseProbe(){ const tq = nowMs(); try { return yield* matchCaseProbe0(); } finally { mcSpent += nowMs() - tq; } }
  function* matchCaseProbe0(){                                // 'impossible', true = progress, false = nothing
    if(!ruleMatch || opts.matchCaseProbe === false || isoCase || opts.matchIso === false) return false;
    if(!(matchS0 && matchS0.length === 1 && ctx.totalActive === 2 * matchS0[0])) return false;
    if(mcSpent > (opts.matchCaseMs != null ? +opts.matchCaseMs : 3000)) return false;
    let nDec = 0; for(const e of spots) if(e.state !== 0) nDec++;
    if(mcLast === nDec) return false;                         // tried with these edges already
    mcLast = nDec;
    if(!mcCases) mcCases = isoCases();
    if(mcCases.length > (opts.matchCaseCap != null ? +opts.matchCaseCap : 200)) return false;
    const surv = [];
    for(const cs of mcCases){
      const sn = snapFull(), sMR = matchRestrict; let ok = true;
      inProbe = true;
      try {
        const A = [], Bq = [];
        for(const id of activeIds){ if(cs.lab[id] === 1) A.push(id); else if(cs.lab[id] === 2) Bq.push(id); }
        for(let i = 1; i < A.length; i++) union(A[0], A[i]);
        for(let i = 1; i < Bq.length; i++) union(Bq[0], Bq[i]);
        if(A.length && Bq.length){ if(find(A[0]) === find(Bq[0])) ok = false; else forbidden.push([A[0], Bq[0], 'match-iso']); }
        if(ok){ isoCase = cs; matchRestrict = [matchS0[0]]; ok = propagate() !== null; }
      } finally { inProbe = false; isoCase = null; matchRestrict = sMR; }
      const s = ok ? Uint8Array.from(spots, e => e.state) : null;
      restoreFull(sn);
      if(ok) surv.push(s);
    }
    if(surv.length === 0){ why = 'match-iso'; return 'impossible'; }
    const dec = [];
    spots.forEach((e, i) => { if(e.state !== 0) return; const v = surv[0][i]; if(v !== 0 && surv.every(x => x[i] === v)) dec.push([e, v === 1 ? 'wall' : 'same']); });
    if(!dec.length) return false;
    for(const [e, v] of dec){ if(e.state !== 0) continue; const fine = yield* apply(e, v, 'inference', 'match-iso'); if(!fine) return 'impossible'; }
    return true;
  }
  function* gemCaseProbe0(){                                  // 'impossible', true = progress, false = nothing
    if(ruleMatch || opts.gemCaseProbe === false || !gdAll.some(g => g.gem)) return false;
    const CAP = opts.gemCaseCap != null ? +opts.gemCaseCap : 120;
    if(gcSpent > (opts.gemCaseMs != null ? +opts.gemCaseMs : 2000)) return false;
    let nDec = 0; for(const e of spots) if(e.state !== 0) nDec++;
    const seen = new Set();
    for(const g of gdAll){
      if(!g.gem) continue;
      const rA = find(g.a), rB = find(g.b); if(rA === rB) continue;
      const key = rA < rB ? rA + ',' + rB : rB + ',' + rA; if(seen.has(key)) continue; seen.add(key);
      if(gcMemo.get(key) === nDec) continue;                  // tried with these edges already
      gcMemo.set(key, nDec);
      if(forcedIso.some(f => { const a = find(f.a), b = find(f.b); return (a === rA && b === rB) || (a === rB && b === rA); })) continue;
      const cases = gemIsoCases(g);
      if(!cases || cases.length > CAP) continue;
      stats.gemCases += cases.length;
      const surv = [];
      for(const cs of cases){
        const sn = snapFull(); gemIso = cs; inProbe = true; let ok;
        try { ok = propagate() !== null; } finally { inProbe = false; }
        const s = ok ? Uint8Array.from(spots, e => e.state) : null;
        gemIso = null; restoreFull(sn);
        if(ok) surv.push({ cs, s });
      }
      if(surv.length === 0){ why = 'gemini-iso'; markAt('gemini-iso', members.get(rA).concat(members.get(rB))); return 'impossible'; }
      const dec = [];
      spots.forEach((e, i) => { if(e.state !== 0) return; const v = surv[0].s[i]; if(v !== 0 && surv.every(x => x.s[i] === v)) dec.push([e, v === 1 ? 'wall' : 'same']); });
      if(surv.length === 1){ forcedIso.push(surv[0].cs); stats.gemForced++; }
      if(dec.length){
        for(const [e, v] of dec){ if(e.state !== 0) continue; const fine = yield* apply(e, v, 'inference', 'gemini-iso'); if(!fine) return 'impossible'; }
        return true;
      }
      if(surv.length === 1) return true;                      // forced, nothing new yet: propagate applies it from now on
    }
    return false;
  }
  function* probeLoop(local){
    if(opts.noProbes) return null;                    // v159: tests only (fuzz_steps159: weaker deduction, more work for the edge steps)
    let mark = null, seen = null;
    const grow = () => {                              // v160: local probes: the open edges near the edges decided since the last look
      const fr = [];
      for(const e of spots) if(e.state !== 0 && !seen[e.idx]){ seen[e.idx] = 1; fr.push(e.a, e.b); }
      let lay = fr; for(const t of lay) mark[t] = 1;
      for(let d = 0; d < local.radius; d++){
        const nx = [];
        for(const t of lay) for(const { e: f } of adjE[t]) for(const u of [f.a, f.b]) if(!mark[u]){ mark[u] = 1; nx.push(u); }
        lay = nx;
      }
    };
    if(local){ mark = new Uint8Array(N); seen = local.seen; grow(); }
    // v133: each round tries the open edges by score, highest first (ties keep spotOrder); see patch_core133.py for the weights.
    const clueT = new Uint8Array(N), specT = new Uint8Array(N);
    for(const id of activeIds){ const x = id % w; if(symbolCountAt(x, (id - x) / w, ctx) > 0) clueT[id] = 1; }
    for(const se of (specialEdges || [])){ specT[cid(se.c1, se.r1)] = 1; specT[cid(se.c2, se.r2)] = 1; }
    const probeScore = e => {
      let s = 0; const ca = clueT[e.a], cb = clueT[e.b];
      if(ca || cb) s += 3; if(ca && cb) s -= 2;
      if(specT[e.a] || specT[e.b]) s += 3;
      if(tsOn && ((tLo[e.a] === tHi[e.a]) || (tLo[e.b] === tHi[e.b]))) s += 3;
      let lk = 0, wl = 0;
      for(const t of [e.a, e.b]) for(const { e: f } of adjE[t]){ if(f === e) continue; if(f.state === 2) lk = 1; else if(f.state === 1) wl = 1; }
      s += lk + wl;
      if(ctx.watchtowers){
        const vert = e.r1 === e.r2 ? [[e.c1 + 1, e.r1], [e.c1 + 1, e.r1 + 1]] : [[e.c1, e.r1 + 1], [e.c1 + 1, e.r1 + 1]];
        if(vert.some(([x, y]) => ctx.watchtowers.has(`${x},${y}`))) s += 2;
      }
      return s;
    };
    let progress = true;
    while(progress){
      progress = false;
      if(opts.gemCaseFirst){ const gc = yield* gemCaseProbe(); if(gc === 'impossible') return 'impossible'; if(gc){ progress = true; continue; } }      // v155: tests only
      if(opts.matchCaseFirst){ const mc = yield* matchCaseProbe(); if(mc === 'impossible') return 'impossible'; if(mc){ progress = true; continue; } }      // v162: tests only
      if(local) grow();
      const order = spotOrder.filter(e => e.state === 0 && (!local || mark[e.a] || mark[e.b])).map((e, i) => ({ e, i, s: probeScore(e) })).sort((x, y) => y.s - x.s || x.i - y.i);
      for(const { e } of order){
        if(e.state !== 0) continue;
        if(stopScan()) return null;
        for(const assume of ['wall', 'same']){
          const sn = snapshot();
          const ok = assumeOk(e, assume);
          restore(sn);
          stats.probes++;
          if(ok) continue;
          stats.probeDeductions++;
          const rawFail = failWhy;                                                 // v47: apply() runs propagate() and overwrites failWhy
          const fine = yield* apply(e, assume === 'wall' ? 'same' : 'wall', 'inference', RULE_TAGS.has(failWhy) ? failWhy : 'basic', rawFail);
          if(!fine) return 'impossible';
          progress = true;
          break;
        }
      }
      if(!progress && !local){ const gc = yield* gemCaseProbe(); if(gc === 'impossible') return 'impossible'; if(gc) progress = true; }      // v155
      if(!progress && !local){ const mc = yield* matchCaseProbe(); if(mc === 'impossible') return 'impossible'; if(mc) progress = true; }      // v162
    }
    return null;
  }

  // ============================================================================================================
  // v40: EDGE SEARCH -- the new exact solver for the final stage (opts.exact = 'edge'; 'old' keeps solvePuzzle).
  // The old final stage (solvePuzzle) places whole pieces: pick a tile, list every polyomino that could hold it, recurse.
  // It knows nothing of the propagation rules (they ran before it started) and its cost explodes with the piece size.
  // This search never lists a shape. It decides EDGES (wall / same piece) one at a time, and after every decision the whole
  // propagation engine of this function runs (the same one the probes use), so every rule (area, rose, palisade, compass,
  // bank, mingle, ...) works at every node. A contradiction rolls back (snapshot / restore, like the probes).
  //   * a leaf = every edge decided. The tiling is then checked once by solvePuzzle with ALL edges pinned (walls + links):
  //     nothing is left to enumerate, but every rule of the base solver is applied, so a gap in the propagation can never
  //     make a wrong tiling pass (it only costs a leaf).
  //   * branching: the open edge of the group with the fewest open edges (fail first; ties by clue distance = spotOrder).
  //   * options: opts.deadline (nowMs() timestamp; a {type:'timeout'} event ends the search, like solvePuzzle),
  //     opts.edgePick 'act' (default: conflict-driven) | 'mindeg' | 'focus' | 'clue', opts.edgeFirst 'same' | 'wall', opts.edgeFull (true: full passes, not probe passes).
  // Events: 'progress' {nodes, leaves}, 'solution' {pieces} (as solvePuzzle; with stopAtTwo (default) the search ends after the second), 'timeout' {nodes},
  // and, only with opts.edgeDone, a last 'edge-done' {nodes, leaves, badLeaves}.
  // ============================================================================================================
  const edgeRank = new Int32Array(edges.length); spotOrder.forEach((e, i) => { edgeRank[e.idx] = i; });
  // v41: snapshot including the contents of `forbidden` (a paused search must survive other slices appending to / truncating that list)
  function snapFull(){ const sn = snapshot(); sn.forb = forbidden.slice(); return sn; }
  function restoreFull(sn){ forbidden.length = 0; for(const f of sn.forb) forbidden.push(f); restore(sn); }
  function* edgeSearch(dl, box, clueMode){
    // box = { dl, hard }  (v41, portfolio): the search PAUSES when box.dl passes (yield {type:'pause'}; the caller sets a new box.dl and calls next() to resume)
    // and only ends with a 'timeout' event when box.hard passes.  Without a box: v40 behaviour.
    const deadline = (dl != null && Number.isFinite(dl)) ? dl : (opts.deadline != null ? opts.deadline : null);
    const pickMode = opts.edgePick || 'act', firstVal = opts.edgeFirst || 'same', full = !!opts.edgeFull;
    const stats2 = { nodes: 0, leaves: 0, badLeaves: 0, maxDepth: 0 };
    const seenSol = new Set();                                          // v46: a tiling met in two isometry cases counts once
    const path = [];                                                    // v159: the edges chosen on the way down (edge steps)
    edgeStats = stats2;
    let focusCell = -1;
    const act = new Float64Array(edges.length); let actInc = 1; const actGrow = opts.actGrow != null ? +opts.actGrow : 1.02, actNb = !!opts.actNb;      // conflict activity per edge (opts.edgePick 'act')
    function pick(){
      if(pickMode === 'end' && eulerRC){
        eDeg.fill(0);
        for(const x of edges){ if(x.state !== 1) continue; if(!eVert[x.v1]) eDeg[x.v1]++; if(!eVert[x.v2]) eDeg[x.v2]++; }
        let bestE = null, bestV = -1;
        for(const x of spots){
          if(x.state !== 0) continue;
          if((!eVert[x.v1] && eDeg[x.v1] === 1) || (!eVert[x.v2] && eDeg[x.v2] === 1)){ if(act[x.idx] > bestV){ bestV = act[x.idx]; bestE = x; } }
        }
        if(bestE) return bestE;
      }
      if(pickMode === 'clue'){ for(const e of spotOrder) if(e.state === 0) return e; return null; }
      if(pickMode === 'act' || pickMode === 'end'){
        let bestA = null, bestV = -1;
        for(const e of spots){ if(e.state === 0 && act[e.idx] > bestV){ bestV = act[e.idx]; bestA = e; } }
        if(bestA && bestV > 0) return bestA;
      }
      const cnt = new Map();
      for(const e of spots){
        if(e.state !== 0) continue;
        const ra = find(e.a), rb = find(e.b);
        cnt.set(ra, (cnt.get(ra) || 0) + 1); cnt.set(rb, (cnt.get(rb) || 0) + 1);
      }
      let best = null, bestS = Infinity;
      const fr = (pickMode === 'focus' && focusCell >= 0) ? find(focusCell) : -1;      // keep working on the group of the last decision
      if(fr >= 0 && cnt.has(fr)){
        for(const e of spots){
          if(e.state !== 0) continue;
          const ra = find(e.a), rb = find(e.b);
          if(ra !== fr && rb !== fr) continue;
          const s = cnt.get(ra === fr ? rb : ra) * 100000 + edgeRank[e.idx];
          if(s < bestS){ bestS = s; best = e; }
        }
        if(best) return best;
      }
      for(const e of spots){
        if(e.state !== 0) continue;
        const s = Math.min(cnt.get(find(e.a)), cnt.get(find(e.b))) * 100000 + edgeRank[e.idx];
        if(s < bestS){ bestS = s; best = e; }
      }
      return best;
    }
    const clueBranch = !!clueMode && opts.clueBranch !== false && clueIds.length >= 2, clueFull = opts.clueBranchFull !== false;
    const clueRoseBits = (1 << roseTypeList.length) - 1;
    function cluePick(){
      const reps = [], gm = new Map(), ga = new Map(), tiles = new Map();
      for(const id of clueIds){ const r = find(id); if(!tiles.has(r)){ tiles.set(r, []); reps.push(r); gm.set(r, 0); ga.set(r, 0); }
        tiles.get(r).push(id); gm.set(r, gm.get(r) | (roseMask[id] & clueRoseBits)); if(areaAt[id]) ga.set(r, areaAt[id]); }
      if(reps.length < 2) return null;
      const dm = clueDiffMap();
      let best = null, bestN = Infinity;
      const open = (x, y) => { const d = dm.get(x); if(d && d.has(y)) return false; if(gm.get(x) & gm.get(y)) return false; if(ga.get(x) && ga.get(y) && ga.get(x) !== ga.get(y)) return false; return true; };
      for(const x of reps){
        let n = 0; for(const y of reps) if(y !== x && open(x, y)) n++;
        if(n > 0 && (n < bestN || (n === bestN && members.get(x).length > members.get(best).length))){ bestN = n; best = x; }
      }
      if(best === null) return null;
      let bp = null, bd = Infinity;
      for(const y of reps){ if(y === best || !open(best, y)) continue;
        let d = Infinity; for(const p of tiles.get(best)) for(const q of tiles.get(y)){ const dd = Math.abs(p % w - q % w) + Math.abs(((p - p % w) - (q - q % w)) / w); if(dd < d) d = dd; }
        if(d < bd){ bd = d; bp = y; } }
      return { a: tiles.get(best)[0], b: tiles.get(bp)[0], n: bestN };
    }
    function leafPieces(){
      const fw = new Set(), fl = [];
      for(const x of spots){ if(x.state === 1) fw.add(x.key); else if(x.state === 2) fl.push([x.c1, x.r1, x.c2, x.r2]); }
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, 0, { extraWalls: fw, links: fl })) if(ev.type === 'solution') return ev.pieces;
      return null;
    }
    function assume(e, value){
      e.state = value === 'wall' ? 1 : 2;
      if(value === 'same') union(e.a, e.b);
      inProbe = !full;
      let ok;
      try { ok = propagate() !== null; } finally { inProbe = false; }
      return ok;
    }
    function* rec(depth){
      stats2.nodes++; if(depth > stats2.maxDepth) stats2.maxDepth = depth;
      if(box){
        while(nowMs() > box.dl || (box.nodeLeft != null && box.nodeLeft <= 0)){                  // box.nodeLeft: test hook (opts.edgePauseNodes) = pause every k nodes
          if(nowMs() >= box.hard){ yield { type: 'timeout', nodes: stats2.nodes }; return 'timeout'; }
          const mine = snapFull(), sMR = matchRestrict, sEB = eulerBudget, sIC = isoCase, sIK = isoK, sMB = matchBase, sGI = gemIso;      // pause: keep this search's state, hand the root state back
          matchRestrict = null; eulerBudget = eulerBudget0; isoCase = null; isoK = null; matchBase = matchBase0; gemIso = null;          // v43: the size case is this search's alone
          restoreFull(rootSnap); searchLite = false; edgeStats = null;
          yield { type: 'pause', nodes: stats2.nodes, leaves: stats2.leaves };
          rootSnap = snapFull();                                     // resume: the root state may have grown (scan deductions); the next pause restores THAT
          restoreFull(mine); searchLite = opts.edgeLite !== false; edgeStats = stats2; matchRestrict = sMR; eulerBudget = sEB; isoCase = sIC; isoK = sIK; matchBase = sMB; gemIso = sGI;
        }
        if(box.nodeLeft != null) box.nodeLeft--;
      } else if(deadline !== null && nowMs() > deadline){ yield { type: 'timeout', nodes: stats2.nodes }; return 'timeout'; }
      if((stats2.nodes & 63) === 0) yield { type: 'progress', nodes: stats2.nodes, leaves: stats2.leaves, fraction: null };
      const cp = clueBranch ? cluePick() : null;                         // v92b: which clues share a piece comes before any edge
      if(cp){
        stats2.clueNodes = (stats2.clueNodes || 0) + 1;
        const kinds = (opts.clueOracle && opts.clueOracle(cp.a, cp.b) === 'apart') ? ['apart', 'join'] : ['join', 'apart'];     // tests: value order
        for(const kind of kinds){
          const sn = snapshot();
          if(kind === 'join') union(find(cp.a), find(cp.b)); else forbidden.push([cp.a, cp.b, 'clue-branch']);
          inProbe = !(full || clueFull);
          const sl0 = searchLite; if(clueFull) searchLite = false;
          const tc0 = opts.clueTrace ? nowMs() : 0;
          let ok; try { ok = propagate() !== null; } finally { inProbe = false; searchLite = sl0; }
          if(opts.clueTrace) opts.clueTrace({ depth, kind, a: [cp.a % w, (cp.a - cp.a % w) / w], b: [cp.b % w, (cp.b - cp.b % w) / w], n: cp.n, ok, why: ok ? '' : failWhy, ms: nowMs() - tc0, open: spots.filter(x => x.state === 0).length });
          let r = null;
          if(ok){ path.push({ clue: [cp.a, cp.b], kind }); try { r = yield* rec(depth + 1); } finally { path.pop(); } }     // v159
          restore(sn);
          if(r === 'timeout' || r === 'stop') return r;
        }
        return null;
      }
      const e = pick();
      if(!e){
        stats2.leaves++;
        const pieces = leafPieces();
        const sk = pieces ? pieces.map(p => p.cells.map(c => c.join(',')).sort().join(';')).sort().join('|') : null;
        if(pieces && seenSol.has(sk)) return null;
        if(pieces) seenSol.add(sk);
        if(pieces && !firstPath){ for(const fr of path) fr.on = true; firstPath = path.filter(fr => fr.e).map(fr => [fr.e, fr.v]); }     // v159
        if(pieces && box && !box.path) box.path = { frames: path.slice(), cond: !!(matchRestrict || isoCase || isoK || gemIso || matchBase !== matchBase0) };
        if(pieces){ yield { type: 'solution', pieces }; stats2.sols = (stats2.sols || 0) + 1; if(stopAtTwo && stats2.sols >= 2) return 'stop'; }
        else stats2.badLeaves++;
        return null;
      }
      const vals = firstVal === 'wall' ? ['wall', 'same'] : ['same', 'wall'];
      let onV = null; const cost = {};                                  // v159: the value on the first tiling's path, the nodes of each value
      for(const v of vals){
        const n0 = stats2.nodes;
        const sn = snapshot();
        const ok = assume(e, v);
        if(!ok){
          act[e.idx] += actInc;
          if(actNb) for(const g of [find(e.a), find(e.b)]) for(const id of members.get(g)) for(const { e: n } of adjE[id]) if(n.state === 0) act[n.idx] += actInc * 0.3;
          actInc *= actGrow; if(actInc > 1e100){ for(let i = 0; i < act.length; i++) act[i] *= 1e-100; actInc *= 1e-100; } }
        focusCell = e.a;
        let r = null;
        if(ok){ const fr = { e, v, on: false }; path.push(fr); try { r = yield* rec(depth + 1); } finally { path.pop(); } if(fr.on) onV = v; }
        cost[v] = stats2.nodes - n0;
        restore(sn);
        if(r === 'timeout' || r === 'stop') return r;
      }
      if(onV !== null) pathCost.set(e.idx, cost[onV === 'wall' ? 'same' : 'wall']);
      return null;
    }
    // v48 match-shape: probe every candidate shape of d cells at the root of the size case, then one search per surviving shape
    function* shapeSplit(d){
      if(opts.matchShape === false) return { used: false };
      let base = null;
      if(matchBase0) base = matchBase0.filter(sh => sh.size === d);
      else if(d <= (opts.shapeMax != null ? +opts.shapeMax : 9)) base = mFreeList(d);
      if(!base || base.length < 2 || base.length > (opts.shapeCases != null ? +opts.shapeCases : 4000)) return { used: false };
      let open = false; for(const e of spots) if(e.state === 0){ open = true; break; }
      if(!open) return { used: false };                                   // propagation already decided every edge
      const keep = [];
      try {
        for(const X of base){
          const one = [X]; one.id = listId(one); matchBase = one;
          const sn = snapshot();
          inProbe = !full; let ok;
          try { ok = propagate() !== null; } finally { inProbe = false; }
          restore(sn);
          if(ok) keep.push(X);
        }
        if(globalThis.__shapeStat){ globalThis.__shapeStat.runs++; globalThis.__shapeStat.shapes += base.length; globalThis.__shapeStat.kept += keep.length; }
        if(keep.length === 0) return { used: true, r: null };
        const cap = opts.shapeSplitMax != null ? +opts.shapeSplitMax : 400;
        if(keep.length > cap){ const all = keep.slice(); all.id = listId(all); matchBase = all; return { used: true, r: yield* rec(0) }; }
        let r = null;
        for(const X of keep){
          const one = [X]; one.id = listId(one); matchBase = one;
          const sn = snapshot();
          inProbe = !full; let ok;
          try { ok = propagate() !== null; } finally { inProbe = false; }
          let r2 = null;
          const n0 = stats2.nodes, t0c = nowMs();
          if(ok) r2 = yield* rec(0);
          if(globalThis.__shapeLog) globalThis.__shapeLog.push({ key: X.key, ok, nodes: stats2.nodes - n0, ms: Math.round(nowMs() - t0c), r: r2 });
          restore(sn);
          if(r2 === 'timeout' || r2 === 'stop'){ r = r2; break; }
        }
        return { used: true, r };
      } finally { matchBase = matchBase0; }
    }
    function* splitOrRec(d){
      if(ruleMatch){ const sr = yield* shapeSplit(d); if(sr.used) return sr.r; }
      return yield* rec(0);
    }
    let rootSnap = snapFull();
    searchLite = opts.edgeLite !== false;                    // box placement is the one step skipped inside the search (see header)
    let r;
    const splitSizes = (ruleMatch && opts.matchSplit !== false && !staticWhy && matchS0 && (matchS0.length > 1 || (matchS0.length === 1 && ((opts.matchIso !== false && ctx.totalActive === 2 * matchS0[0]) || (opts.matchIsoK !== false && ctx.totalActive % matchS0[0] === 0 && ctx.totalActive / matchS0[0] >= 3 && ctx.totalActive / matchS0[0] <= (opts.isoKMax != null ? +opts.isoKMax : 4))) || (opts.matchShape !== false && ctx.totalActive % matchS0[0] === 0 && ctx.totalActive / matchS0[0] >= (opts.shapeKMin != null ? +opts.shapeKMin : 5) && (matchBase0 ? matchBase0.length > 1 : matchS0[0] <= (opts.shapeMax != null ? +opts.shapeMax : 9)))))) ? matchS0.slice() : null;
    try {
      if(!splitSizes){
        const gcs = gemIsoCases();                                          // v52: gemini-iso, one case per isometry
        if(!gcs || gcs.length > (opts.gemIsoMax != null ? +opts.gemIsoMax : 4000)) r = yield* rec(0);
        else {
          r = null;
          for(const cs of gcs){
            const snI = snapshot();
            gemIso = cs;
            inProbe = !full; let ok2;
            try { ok2 = propagate() !== null; } finally { inProbe = false; }
            let r2 = null;
            if(ok2) r2 = yield* rec(0);
            gemIso = null; restore(snI);
            if(r2 === 'timeout' || r2 === 'stop'){ r = r2; break; }
          }
        }
      }
      else {
        r = null;
        for(const d of splitSizes){                                         // v43: one case per common size
          const snD = snapshot(); const __t0 = nowMs(), __n0 = stats2.nodes;
          matchRestrict = [d];
          if(eulerRC){ const b2 = 2 * (Math.round(ctx.totalActive / d) - eulerRC.R + eulerRC.C - 1); if(b2 >= 0) eulerBudget = eulerBudget0 !== null ? Math.min(eulerBudget0, b2) : b2; }
          inProbe = !full; let ok;
          try { ok = propagate() !== null; } finally { inProbe = false; }
          let rr = null;
          if(ok && opts.matchIso !== false && ctx.totalActive % d === 0 && ctx.totalActive / d === 2){      // v46: two pieces -> one case per isometry
            for(const cs of isoCases()){
              if(globalThis.__isoStat) globalThis.__isoStat.cases++;
              const snI = snapshot();
              const A = [], Bq = [];
              for(const id of activeIds){ if(cs.lab[id] === 1) A.push(id); else if(cs.lab[id] === 2) Bq.push(id); }
              for(let i = 1; i < A.length; i++) union(A[0], A[i]);
              for(let i = 1; i < Bq.length; i++) union(Bq[0], Bq[i]);
              if(A.length && Bq.length) forbidden.push([A[0], Bq[0], 'match-iso']);
              isoCase = cs;
              inProbe = !full; let ok2;
              try { ok2 = propagate() !== null; } finally { inProbe = false; }
              let r2 = null;
              if(ok2) r2 = yield* rec(0);
              isoCase = null; restore(snI);
              if(r2 === 'timeout' || r2 === 'stop'){ rr = r2; break; }
            }
          }
          else if(ok && opts.matchIsoK !== false && ctx.totalActive % d === 0 && ctx.totalActive / d >= 3 && ctx.totalActive / d <= (opts.isoKMax != null ? +opts.isoKMax : 4)){      // v48: K pieces -> one case per isometry tuple
            const ik = isoKCases(d, ctx.totalActive / d);
            if(globalThis.__isoKStat){ globalThis.__isoKStat.runs++; if(ik) globalThis.__isoKStat.cases += ik.cases.length; else globalThis.__isoKStat.aborted++; }
            if(!ik) rr = yield* splitOrRec(d);
            else for(const cs of ik.cases){
              const snI = snapshot();
              isoKEnter(cs); isoK = cs;
              inProbe = !full; let ok2;
              try { ok2 = propagate() !== null; } finally { inProbe = false; }
              let r2 = null;
              if(ok2) r2 = yield* rec(0);
              isoK = null; restore(snI);
              if(r2 === 'timeout' || r2 === 'stop'){ rr = r2; break; }
            }
          }
          else if(ok) rr = yield* splitOrRec(d);
          if(globalThis.__sizeLog) globalThis.__sizeLog.push({ d, ok, ms: Math.round(nowMs() - __t0), nodes: stats2.nodes - __n0, rr });
          matchRestrict = null; eulerBudget = eulerBudget0; restore(snD);
          if(rr === 'timeout' || rr === 'stop'){ r = rr; break; }
        }
      }
    } finally { searchLite = false; matchRestrict = null; isoCase = null; isoK = null; gemIso = null; matchBase = matchBase0; eulerBudget = eulerBudget0; restoreFull(rootSnap); }      // finally: a search that is cut off (slice over, cancel) must leave the state as it found it
    if(r !== 'timeout' && opts.edgeDone) yield { type: 'edge-done', nodes: stats2.nodes, leaves: stats2.leaves, badLeaves: stats2.badLeaves };      // only on request: the event stream of the old solver ends with its last solution
  }
  let edgeStats = null;
  let firstPath = null;                             // v159: the edge search's path to its first tiling
  const pathCost = new Map();                        // v159: edge idx -> nodes the search spent on the other value of a path edge
  // PORTFOLIO. Both exact searches are exhaustive, but they are good at different puzzles: the edge search at puzzles the propagation
  // rules can grip (numbers, roses, compass, palisade, size rules, bank), the old whole-piece search and its narrow-test scan at clue-poor
  // mingle / difference puzzles where the rules decide little (Zone3/0610, 0919, 1039, 0206, 0269, 0956, 1213). So the work after the
  // probes runs in SLICES from the same half-solved state (opts.slices, default 'e2,s18,o5,e12,o12,e'):
  //   e<sec> edge search   s<sec> narrow-test scan (capped)   o<sec> old whole-piece search   a bare e / o has no limit
  // The first slices run BEFORE the scan so a puzzle the edge search solves fast never pays for it. A tiling found in an earlier slice is
  // not reported twice; a slice that ends without a timeout has looked at everything, so the solve ends there. opts.portfolio === false:
  // the edge search alone (no scan). Every slice leaves the state as it found it (see the finally in edgeSearch).
  function parseSlices(spec){
    const toks = String(spec || 'e2,s18,o5,e12,o12,e').split(',').map(x => x.trim()).filter(Boolean);
    const plan = { pre: [], post: [], scan: false, scanMs: 18000 };
    let seenScan = false;
    for(const t of toks){
      const m = /^([eos])(\d+(?:\.\d+)?)?$/.exec(t); if(!m) continue;
      const ms = m[2] != null ? +m[2] * 1000 : Infinity;
      if(m[1] === 's'){ if(!seenScan){ seenScan = true; plan.scan = true; plan.scanMs = Number.isFinite(ms) ? ms : 18000; } continue; }
      (seenScan ? plan.post : plan.pre).push({ kind: m[1] === 'e' ? 'edge' : 'old', ms });
    }
    const all = plan.post.length ? plan.post : plan.pre;
    if(!all.length || Number.isFinite(all[all.length - 1].ms)) all.push({ kind: 'edge', ms: Infinity });     // the last slice must be able to finish
    return plan;
  }
  function pinnedNow(){
    const fw = new Set(), fl = [];
    for(const x of spots){ if(x.state === 1) fw.add(x.key); else if(x.state === 2) fl.push([x.c1, x.r1, x.c2, x.r2]); }
    return { fw, fl };
  }
  // one slice: returns 'done' (searched everything) | 'timeout' (slice over, the overall deadline not reached) | 'hard' (overall deadline: the timeout event was yielded)
  // v41: the EDGE search is one generator for the whole solve (edgeGen): a slice resumes it where the last one paused.  (The old whole-piece search
  // still restarts from scratch each slice: its time-out is an exception thrown out of a deep recursion, it cannot be resumed.)
  let edgeGen = null, edgeBox = null, edgeFinished = false;
  const plainSearch = { gen: null, box: null }, clueSearch = { gen: null, box: null, clue: true };          // v92e: two resumable searches
  function* runEdgeSlice(ms, which){
    if(edgeFinished) return 'done';
    const SS = which || plainSearch;
    const hard = opts.deadline != null ? opts.deadline : Infinity, dl = Math.min(hard, nowMs() + ms);
    if(!SS.gen){ SS.box = { dl, hard, nodeLeft: null }; SS.gen = edgeSearch(null, SS.box, !!SS.clue); } else SS.box.dl = dl;
    edgeGen = SS.gen; edgeBox = SS.box;
    edgeBox.nodeLeft = (opts.edgePauseNodes && Number.isFinite(ms)) ? +opts.edgePauseNodes : null;
    let paused = false;
    try {
      for(;;){
        const nx = edgeGen.next();
        if(nx.done){ edgeFinished = true; SS.done = true; return 'done'; }          // v159: this search looked at everything
        const ev = nx.value;
        if(ev.type === 'pause'){ paused = true; return 'timeout'; }
        if(ev.type === 'solution'){
          const k = ev.pieces.map(p => p.cells.map(c => c.join(',')).sort().join(';')).sort().join('|');
          if(portSeen.has(k)) continue;
          portSeen.add(k); yield ev;
          if(stopAtTwo && portSeen.size >= 2){ edgeFinished = true; return 'done'; }
          continue;
        }
        if(ev.type === 'timeout'){ edgeFinished = true; yield ev; return 'hard'; }
        yield ev;
      }
    } finally {
      if(!paused && !edgeFinished){ edgeFinished = true; }              // left early (cancel): the generator must be closed so that its finally restores the state
      if(!paused && edgeGen){ try { edgeGen.return(); } catch(e){} }
      if(!paused){ const other = SS === plainSearch ? clueSearch : plainSearch; if(other.gen){ try { other.gen.return(); } catch(e){} } }
    }
  }
  function* runSlice(kind, ms){                    // v147: announced to the page (the time in exhaustive search)
    yield { type: 'search', on: true, kind };
    const r = yield* runSlice0(kind, ms);
    yield { type: 'search', on: false, result: r };
    return r;
  }
  function* runSlice0(kind, ms){
    if(kind === 'edge') return yield* runEdgeSlice(ms);
    if(kind === 'clue') return yield* runEdgeSlice(ms, clueSearch);                 // v92e
    const hard = opts.deadline != null ? opts.deadline : Infinity, dl = Math.min(hard, nowMs() + ms);
    const pn = pinnedNow(), gen = solvePuzzle(w, h, ctx, specialEdges, finalBudget, { extraWalls: pn.fw, links: pn.fl, deadline: dl });
    for(const ev of gen){
      if(ev.type === 'solution'){
        const k = ev.pieces.map(p => p.cells.map(c => c.join(',')).sort().join(';')).sort().join('|');
        if(portSeen.has(k)) continue;
        portSeen.add(k); yield ev;
        if(stopAtTwo && portSeen.size >= 2) return 'done';
        continue;
      }
      if(ev.type === 'timeout'){ if(nowMs() >= hard){ yield ev; return 'hard'; } return 'timeout'; }
      yield ev;
    }
    return 'done';
  }
  function* runSlices(list){
    for(const sl of list){ const r = yield* runSlice(sl.kind, sl.ms); if(r !== 'timeout') return; }
  }

  // ---- v75: place-probe (see patch_core75.py) ----
  const ppTried = new Map();                // group key -> ppSig when it last gave nothing
  function ppSig(mem, k){                    // the states of the edges within k steps of the group: a group is retried only when one changed
    const near = new Uint8Array(N); let fr = mem.slice(); for(const id of fr) near[id] = 1;
    for(let d = 0; d < k; d++){ const nx = []; for(const id of fr) for(const { o } of adjE[id]) if(!near[o]){ near[o] = 1; nx.push(o); } fr = nx; }
    let sig = ''; for(const e of spots) if(near[e.a] || near[e.b]) sig += e.state;
    return sig;
  }
  function ppList(mem, k, deadline){
    const maxNodes = opts.placeProbeNodes || 200000, maxOut = opts.placeProbeMax || 3000;
    const inS = new Uint8Array(N); for(const id of mem) inS[id] = 1;
    const cur = mem.slice(), seen = new Set(), out = []; let nodes = 0, over = false;
    const rec = () => {
      if(over) return;
      const key = cur.slice().sort((a, b) => a - b).join(',');
      if(seen.has(key)) return; seen.add(key);
      if(++nodes > maxNodes || ((nodes & 1023) === 0 && nowMs() > deadline)){ over = true; return; }
      if(cur.length === k){ out.push(cur.slice()); if(out.length > maxOut) over = true; return; }
      const nb = [];
      for(const id of cur) for(const { e, o } of adjE[id]) if(!inS[o] && e.state !== 1 && !nb.includes(o)) nb.push(o);
      for(const o of nb){ inS[o] = 1; cur.push(o); rec(); cur.pop(); inS[o] = 0; if(over) return; }
    };
    rec();
    if(over) return null;
    return out.filter(P => {
      markGen++; for(const id of P) markBuf[id] = markGen;
      const tally = new Map(); for(const id of P){ const r = find(id); tally.set(r, (tally.get(r) || 0) + 1); }
      for(const [r, c] of tally) if(c !== members.get(r).length) return false;
      for(const id of P) for(const { e, o } of adjE[id]){ if(markBuf[o] === markGen){ if(e.state === 1) return false; } else if(e.state === 2) return false; }
      const r = pieceInfo(P); return r !== null && r.need <= k && k <= r.cap;
    });
  }
  function ppAssume(e, v){ e.state = v === 'wall' ? 1 : 2; if(v === 'same') union(e.a, e.b); return propagate() !== null; }
  function ppInner(deadline, near){          // probe pass inside an assumed state (only edges with a tile in `near`); false = contradiction
    for(let progress = true, round = 0; progress && round < 30; round++){
      progress = false;
      for(const e of spotOrder){
        if(e.state !== 0) continue;
        if(near && !near[e.a] && !near[e.b]) continue;
        if(nowMs() > deadline) return true;
        let bad = 0, badVal = null;
        for(const v of ['wall', 'same']){ const sn2 = snapshot(); const ok = ppAssume(e, v); restore(sn2); if(!ok){ bad++; badVal = v; } }
        if(bad === 2) return false;
        if(bad === 1){ if(!ppAssume(e, badVal === 'wall' ? 'same' : 'wall')) return false; progress = true; }
      }
    }
    return true;
  }
  function ppTry(P, deadline){               // the spot states after assuming P whole (null = refuted)
    const sn = snapshot();
    markGen++; for(const id of P) markBuf[id] = markGen;
    for(const id of P) for(const { e, o } of adjE[id]){ if(e.state !== 0) continue; if(markBuf[o] === markGen){ e.state = 2; union(e.a, e.b); } else e.state = 1; }
    const lite = opts.placeProbeLite === true;                             // the placement itself propagated like a probe (inProbe: the heavy top-level steps stay out)
    if(lite) inProbe = true;
    let ok = propagate() !== null;
    if(lite) inProbe = false;
    let near = null;
    const R = opts.placeProbeNear != null ? +opts.placeProbeNear : 2;      // inner probes on edges within R steps of the placement (-1 = all)
    if(ok && R >= 0){
      near = new Uint8Array(N); let fr = P.slice(); for(const id of fr) near[id] = 1;
      for(let d = 0; d < R; d++){ const nx = []; for(const id of fr) for(const { o } of adjE[id]) if(!near[o]){ near[o] = 1; nx.push(o); } fr = nx; }
    }
    if(ok){ inProbe = true; ok = ppInner(deadline, near); inProbe = false; }
    const st = ok ? spots.map(e => e.state) : null;
    restore(sn);
    return st;
  }
  let ppDeadline = 0;                       // one time budget for the whole stage (all rounds)
  function placeProbe(){                      // null = impossible, [] = nothing, else [{ e, value }]
    const deadline = ppDeadline, maxK = opts.placeProbeSize || 8;
    const groups = [];
    for(const [rep, mem] of members){                                    // candidates (cheap): area group, size pinned and small
      if(!mem.some(id => ctx.requiredAreaAt(id % w, (id - id % w) / w) != null)) continue;
      const nd = pieceInfo(mem);
      if(!nd || nd.need !== nd.cap || nd.cap <= mem.length || nd.cap > maxK) continue;
      if(groupComplete(rep, mem)) continue;
      const gk = mem.slice().sort((a, b) => a - b).join(','), sig = ppSig(mem, nd.cap);
      if(ppTried.get(gk) === sig) continue;
      groups.push({ gk, sig, mem: mem.slice(), k: nd.cap });                  // a copy: assuming a placement merges groups INTO these arrays (restore makes new ones)
    }
    groups.sort((a, b) => a.k - b.k || b.mem.length - a.mem.length);     // smallest area number first (fewest placements), then the biggest group
    if(opts.gemCopy !== false) for(const gw of gdAll){                       // v76: gemini copies first (at most 8 x size spots)
      if(!gw.gem) continue;
      for(const [p, q] of [[gw.a, gw.b], [gw.b, gw.a]]){
        const rp = find(p), rq = find(q); if(rp === rq) continue;
        const mp = members.get(rp), mq = members.get(rq);
        if(!groupComplete(rp, mp) || groupComplete(rq, mq) || mq.length >= mp.length) continue;
        const gk = 'gem:' + mq.slice().sort((a, b) => a - b).join(','), sig = ppSig(mq, mp.length);
        if(ppTried.get(gk) === sig) continue;
        const base = mp.map(id => [id % w, (id - id % w) / w]), seenP = new Set(), list = [];
        for(let t = 0; t < 8; t++){
          const o = base.map(([x, y]) => { let a = t & 1 ? -x : x, b = t & 2 ? -y : y; if(t & 4){ const s2 = a; a = b; b = s2; } return [a, b]; });
          for(const [ax, ay] of o){
            const qx = q % w, qy = (q - qx) / w, P = []; let ok = true;
            for(const [a, b] of o){ const x = a - ax + qx, y = b - ay + qy; if(x < 0 || y < 0 || x >= w || y >= h || !ctx.isActive(x, y)){ ok = false; break; } const id = cid(x, y); if(find(id) === rp){ ok = false; break; } P.push(id); }
            if(!ok) continue;
            const key = P.slice().sort((a, b) => a - b).join(','); if(seenP.has(key)) continue; seenP.add(key);
            markGen++; for(const id of P) markBuf[id] = markGen;
            const tally = new Map(); for(const id of P){ const r = find(id); tally.set(r, (tally.get(r) || 0) + 1); }
            for(const [r, c] of tally) if(c !== members.get(r).length){ ok = false; break; }
            if(!ok) continue;
            for(const id of P){ for(const { e, o: nb } of adjE[id]){ if(markBuf[nb] === markGen){ if(e.state === 1){ ok = false; break; } } else if(e.state === 2){ ok = false; break; } } if(!ok) break; }
            if(!ok) continue;
            const pi = pieceInfo(P); if(pi === null || pi.need > P.length || P.length > pi.cap) continue;
            list.push(P);
          }
        }
        groups.unshift({ gk, sig, mem: mq.slice(), k: mp.length, list });
      }
    }
    for(const g of groups){
      if(nowMs() > deadline) break;
      const list = g.list || ppList(g.mem, g.k, deadline);              // listed only when its turn comes (v76: gemini copies come listed)
      if(list === null){ if(nowMs() <= deadline) ppTried.set(g.gk, g.sig); continue; }
      const surv = []; let cut = false;
      for(const P of list){
        if(nowMs() > deadline){ cut = true; break; }
        const st = ppTry(P, deadline);
        if(nowMs() > deadline){ cut = true; break; }                                 // an inner pass cut short proves nothing
        if(st) surv.push(st);
      }
      if(cut) break;
      if(surv.length === 0){ why = 'place-probe'; failWhy = 'place-probe'; return null; }
      const out = [];
      spots.forEach((e, i) => {
        if(e.state !== 0) return;
        const v = surv[0][i]; if(v === 0) return;
        for(const s of surv) if(s[i] !== v) return;
        out.push({ e, value: v === 1 ? 'wall' : 'same' });
      });
      if(out.length > 0) return out;
      ppTried.set(g.gk, g.sig);
    }
    return [];
  }

  // ---- v94 (V1.0.1): wally-line (see build/patch_core94.py) ----
  // A gemini wall: same shape on both sides, so a straight run of m tiles in one piece (a maximal one) has a twin of m tiles in the
  // other. A known run r of X that can still grow can only end with a length the twin Y can have for a run of that many tiles.
  const glGems = gdAll.filter(g => g.gem);
  const glOn = glGems.length > 0 && opts.gemLine === true;      // v155: off by default (the Gemini orientation probe covers it)
  const glTag = 'gemini-line';                       // v143: always the Gemini name (the step is pure Gemini logic)
  const glTried = new Map();
  function glDmap(){                                    // groups kept apart: walls and forbidden pairs
    const dm = new Map(), add = (a, b) => { if(!dm.has(a)) dm.set(a, new Set()); dm.get(a).add(b); };
    for(const e of edges){ if(e.state !== 1) continue; const a = find(e.a), b = find(e.b); if(a !== b){ add(a, b); add(b, a); } }
    for(const [fa, fb] of forbidden){ const a = find(fa), b = find(fb); if(a !== b){ add(a, b); add(b, a); } }
    return dm;
  }
  const glTile = (x, y) => (x >= 0 && y >= 0 && x < w && y < h && ctx.isActive(x, y)) ? cid(x, y) : -1;
  const glEdge = (a, b) => { for(const { e, o } of adjE[a]) if(o === b) return e; return null; };
  // the lengths the run of X through tiles p0 .. p0+(k-1)d (all in X) can end with: [{ s, t, len }] (positions on the line, 0 = p0)
  function glIntervals(X, x0, y0, dx, dy, k, dm){
    const apart = dm.get(X) || new Set();
    const at = t => glTile(x0 + t * dx, y0 + t * dy);
    // how far the line may reach: stop at the board, a wall or a group kept apart from X (the groups met on the way must not be apart either)
    const reach = dir => {
      const ids = [], start = dir > 0 ? k - 1 : 0;
      let prev = at(start);
      for(let t = start + dir; ; t += dir){
        const id = at(t); if(id < 0) break;
        const e = glEdge(prev, id); if(!e || e.state === 1) break;
        const g = find(id); if(g !== X && apart.has(g)) break;
        ids.push(id); prev = id;
      }
      return ids;
    };
    const lo = reach(-1), hi = reach(1);
    const out = [];
    for(let a = 0; a <= lo.length; a++) for(let b = 0; b <= hi.length; b++){
      const s = -a, t = k - 1 + b;
      // every tile of the interval joins X: their groups must not be apart from each other
      const gs = new Set([X]); let ok = true;
      for(let i = 0; i < a && ok; i++){ const g = find(lo[i]); if(!gs.has(g)){ for(const q of gs) if((dm.get(g) || new Set()).has(q)){ ok = false; break; } gs.add(g); } }
      for(let i = 0; i < b && ok; i++){ const g = find(hi[i]); if(!gs.has(g)){ for(const q of gs) if((dm.get(g) || new Set()).has(q)){ ok = false; break; } gs.add(g); } }
      if(!ok) continue;
      // the tiles just outside must be able to stay out (not in X, not in a group joining it)
      const endOk = (outT, inT) => { const o = at(outT); if(o < 0) return true; const e = glEdge(at(inT), o); if(!e || e.state === 1) return true; return !gs.has(find(o)); };
      if(!endOk(s - 1, s) || !endOk(t + 1, t)) continue;
      out.push({ s, t, len: t - s + 1 });
    }
    return out;
  }
  function glRunsOf(X){                                 // known maximal runs of X: [{ x, y, dx, dy, k }]
    const mem = members.get(X), inX = new Set(mem), out = [];
    for(const id of mem){
      const x = id % w, y = (id - x) / w;
      for(const [dx, dy] of [[1, 0], [0, 1]]){
        const pv = glTile(x - dx, y - dy); if(pv >= 0 && inX.has(pv)) continue;
        let k = 1; while(true){ const nx = glTile(x + k * dx, y + k * dy); if(nx < 0 || !inX.has(nx)) break; k++; }
        out.push({ x, y, dx, dy, k });
      }
    }
    return out;
  }
  // the lengths a run of k+ tiles of Y can end with (null = over the time budget)
  function glTwinLens(Yt, k, need, deadline){
    const dm0 = glDmap(), Y = find(Yt), apartY = dm0.get(Y) || new Set();
    // tiles Y can still reach (no wall, no group kept apart)
    const seen = new Uint8Array(N), q = [];
    for(const id of members.get(Y)){ seen[id] = 1; q.push(id); }
    for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]){ if(seen[o] || e.state === 1 || apartY.has(find(o))) continue; seen[o] = 1; q.push(o); }
    const lens = new Set(); let probes = 0;
    const done = () => { for(const L of need) if(!lens.has(L)) return false; return true; };
    const segs = [];
    for(const id of q){
      const x = id % w, y = (id - x) / w;
      for(const [dx, dy] of [[1, 0], [0, 1]]){
        const P = [id]; let ok = true;
        for(let i = 1; i < k && ok; i++){ const nx = glTile(x + i * dx, y + i * dy); if(nx < 0 || !seen[nx]){ ok = false; break; } const e = glEdge(P[i - 1], nx); if(!e || e.state === 1){ ok = false; break; } P.push(nx); }
        if(!ok) continue;
        const gs = new Set([Y]);
        for(const t of P){ const g = find(t); if(gs.has(g)) continue; for(const o of gs) if((dm0.get(g) || new Set()).has(o)){ ok = false; break; } if(!ok) break; gs.add(g); }
        if(!ok) continue;
        segs.push({ x, y, dx, dy, P, known: P.every(t => find(t) === Y) });
      }
    }
    segs.sort((a, b) => (b.known - a.known));                                  // the runs Y already has first (no probe)
    for(const sg of segs){
      if(done()) break;
      if(sg.known){ for(const iv of glIntervals(Y, sg.x, sg.y, sg.dx, sg.dy, k, dm0)) lens.add(iv.len); continue; }
      if(nowMs() > deadline) return null;
      const sn = snapshot();
      for(const t of sg.P) union(t, Yt);
      inProbe = true; let ok = propagate() !== null; inProbe = false;
      probes++;
      if(ok){ const Y2 = find(Yt), dm2 = glDmap(); const ivs = glIntervals(Y2, sg.x, sg.y, sg.dx, sg.dy, k, dm2); if(!ivs.length) ok = false; for(const iv of ivs) lens.add(iv.len); }
      restore(sn);
    }
    stats.gemLineProbes = (stats.gemLineProbes || 0) + probes;
    return lens;
  }
  function gemLineStep(deadline){                       // null = impossible, [] = nothing, else [{ e, value }]
    const kMin = opts.gemLineMin != null ? +opts.gemLineMin : 3;
    for(const g of glGems){
      for(const [p, q] of [[g.a, g.b], [g.b, g.a]]){
        const X = find(p), Y = find(q); if(X === Y) continue;
        const dm = glDmap();
        for(const r of glRunsOf(X)){
          if(r.k < kMin) continue;
          const ivs = glIntervals(X, r.x, r.y, r.dx, r.dy, r.k, dm);
          if(ivs.length === 1 && ivs[0].len === r.k) continue;                 // closed at both ends already
          const need = new Set(ivs.map(iv => iv.len));
          const gk = g.a + ':' + g.b + ':' + p + ':' + r.x + ',' + r.y + ',' + r.dx + ',' + r.k;
          const sig = spots.map(e => e.state).join('');
          if(glTried.get(gk) === sig) continue;
          if(nowMs() > deadline) return [];
          const lens = glTwinLens(q, r.k, need, deadline);
          if(lens === null) return [];
          glTried.set(gk, sig);
          const keep = ivs.filter(iv => lens.has(iv.len));
          if(keep.length === ivs.length) continue;
          if(!keep.length){ why = glTag; failWhy = glTag; return null; }
          // decide the edges of the line that are the same in every interval kept
          const out = [], s0 = Math.min(...keep.map(iv => iv.s)) - 1, t0 = Math.max(...keep.map(iv => iv.t)) + 1;
          for(let t = s0; t < t0; t++){
            const a = glTile(r.x + t * r.dx, r.y + t * r.dy), b = glTile(r.x + (t + 1) * r.dx, r.y + (t + 1) * r.dy);
            if(a < 0 || b < 0) continue;
            const e = glEdge(a, b); if(!e || e.state !== 0) continue;
            const inside = iv => t >= iv.s && t + 1 <= iv.t, onEnd = iv => (t === iv.s - 1) || (t === iv.t);
            if(keep.every(inside)) out.push({ e, value: 'same' });
            else if(keep.every(onEnd)) out.push({ e, value: 'wall' });
          }
          if(out.length) return out;
        }
      }
    }
    return [];
  }
  // ---- v97 (V1.0.5): gemini-anchor (see build/patch_core97.py) ----
  const anOn = glGems.length > 0 && opts.gemAnchor === true;      // v155: off by default
  const anTried = new Map();
  const ISO8 = [[1, 0, 0, 1], [-1, 0, 0, 1], [1, 0, 0, -1], [-1, 0, 0, -1], [0, 1, 1, 0], [0, -1, 1, 0], [0, 1, -1, 0], [0, -1, -1, 0]];   // (x, y) -> (a x + b y, c x + d y)
  // the k-in-a-line sets the piece of Yt can still hold: every one already in it, and every other one a probe can not refute (null = time out)
  function anSegs(Yt, k, deadline){
    const dm0 = glDmap(), Y = find(Yt), apartY = dm0.get(Y) || new Set();
    const seen = new Uint8Array(N), q = [];
    for(const id of members.get(Y)){ seen[id] = 1; q.push(id); }
    for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]){ if(seen[o] || e.state === 1 || apartY.has(find(o))) continue; seen[o] = 1; q.push(o); }
    const out = [];
    for(const id of q){
      const x = id % w, y = (id - x) / w;
      for(const [dx, dy] of [[1, 0], [0, 1]]){
        const P = [id]; let ok = true;
        for(let i = 1; i < k && ok; i++){ const nx = glTile(x + i * dx, y + i * dy); if(nx < 0 || !seen[nx]){ ok = false; break; } const e = glEdge(P[i - 1], nx); if(!e || e.state === 1){ ok = false; break; } P.push(nx); }
        if(!ok) continue;
        const gs = new Set([Y]);
        for(const t of P){ const g = find(t); if(gs.has(g)) continue; for(const o of gs) if((dm0.get(g) || new Set()).has(o)){ ok = false; break; } if(!ok) break; gs.add(g); }
        if(!ok) continue;
        if(P.every(t => find(t) === Y)){ out.push(P); continue; }
        if(nowMs() > deadline) return null;
        const sn = snapshot();
        for(const t of P) union(t, Yt);
        inProbe = true; const alive = propagate() !== null; inProbe = false;
        restore(sn);
        if(alive) out.push(P);
      }
    }
    return out;
  }
  function anClosedRuns(X, dm){                          // known runs with a wall / the board at both ends: [{ x, y, dx, dy, k, P }]
    const out = [];
    for(const r of glRunsOf(X)){
      if(r.k < 3) continue;
      const iv = glIntervals(X, r.x, r.y, r.dx, r.dy, r.k, dm);
      if(iv.length !== 1 || iv[0].len !== r.k) continue;
      const P = []; for(let i = 0; i < r.k; i++) P.push(glTile(r.x + i * r.dx, r.y + i * r.dy));
      out.push(Object.assign({ P }, r));
    }
    return out;
  }
  function gemAnchorStep(deadline){                      // null = impossible, [] = nothing, else [{ e, value }]
    for(const g of glGems){
      const X = find(g.a), Y = find(g.b); if(X === Y) continue;
      const dm = glDmap();
      const RX = anClosedRuns(X, dm), RY = anClosedRuns(Y, dm);
      for(const rx of RX) for(const ry of RY){
        if(rx.k !== ry.k) continue;
        const gk = g.a + ':' + g.b + ':' + rx.P[0] + ',' + rx.dx + ':' + ry.P[0] + ',' + ry.dx + ':' + rx.k, sig = spots.map(e => e.state).join('');
        if(anTried.get(gk) === sig) continue;
        if(nowMs() > deadline) return [];
        // the only run of k tiles each side can have
        const only = (t, run) => { const S = anSegs(t, run.k, deadline); if(S === null) return null; const inR = new Set(run.P); return S.every(P => P.every(id => inR.has(id))); };
        // one side is enough: an isometry sends maximal runs to maximal runs, so the other side's closed run of k tiles comes back onto
        // the only one this side can have
        const ox = only(g.a, rx); if(ox === null) return [];
        if(!ox){ const oy = only(g.b, ry); if(oy === null) return []; if(!oy){ anTried.set(gk, sig); continue; } }
        // the isometries that send rx onto ry
        const xy = id => [id % w, (id - id % w) / w];
        const [p0x, p0y] = xy(rx.P[0]), [q0x, q0y] = xy(ry.P[0]), [qkx, qky] = xy(ry.P[ry.k - 1]);
        const surv = [];
        for(const [a, b, c, d] of ISO8){
          const mx = a * rx.dx + b * rx.dy, my = c * rx.dx + d * rx.dy;
          let tx, ty;
          if(mx === ry.dx && my === ry.dy){ tx = q0x - (a * p0x + b * p0y); ty = q0y - (c * p0x + d * p0y); }
          else if(mx === -ry.dx && my === -ry.dy){ tx = qkx - (a * p0x + b * p0y); ty = qky - (c * p0x + d * p0y); }
          else continue;
          const fw = (x, y) => [a * x + b * y + tx, c * x + d * y + ty];
          const bw = (x, y) => { const u = x - tx, v = y - ty; return [a * u + c * v, b * u + d * v]; };     // the inverse of an orthogonal matrix is its transpose
          if(nowMs() > deadline) return [];
          const sn = snapshot();
          let ok = true;
          const memX = members.get(find(g.a)).slice(), memY = members.get(find(g.b)).slice();
          const copy = (mem, f, into) => {                 // tiles of one side -> tiles of the other side; walls round them -> walls round the images
            for(const id of mem){ const [x, y] = xy(id), [u, v] = f(x, y), t = glTile(u, v); if(t < 0){ ok = false; return; } union(t, into); }
            for(const id of mem){
              const [x, y] = xy(id), [u, v] = f(x, y), t = glTile(u, v);
              for(const [ddx, ddy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){
                const n = glTile(x + ddx, y + ddy);
                const outside = n < 0 || (() => { const e = glEdge(id, n); return !e || e.state === 1; })();
                if(!outside) continue;
                const [u2, v2] = f(x + ddx, y + ddy), t2 = glTile(u2, v2); if(t2 < 0) continue;
                const e2 = glEdge(t, t2); if(!e2) continue;
                if(e2.state === 2){ ok = false; return; }
                if(e2.state === 0) e2.state = 1;
              }
            }
          };
          copy(memX, fw, g.b); if(ok) copy(memY, bw, g.a);
          if(ok){ inProbe = true; ok = propagate() !== null; inProbe = false; }
          if(ok) surv.push(spots.map(e => e.state));
          restore(sn);
        }
        anTried.set(gk, sig);
        if(surv.length === 0){ why = 'gemini-anchor'; failWhy = 'gemini-anchor'; return null; }
        const out = [];
        spots.forEach((e, i) => { if(e.state !== 0) return; const v = surv[0][i]; if(v === 0) return; for(const s of surv) if(s[i] !== v) return; out.push({ e, value: v === 1 ? 'wall' : 'same' }); });
        if(out.length) return out;
      }
    }
    return [];
  }
  function* glStage(){                                  // false = impossible
    if((!glOn && !anOn) || !spots.some(e => e.state === 0)) return true;
    const glDeadline = nowMs() + (opts.gemLineMs != null ? +opts.gemLineMs : 4000);
    for(let round = 0; round < 40 && nowMs() < glDeadline; round++){
      let gl = glOn ? gemLineStep(glDeadline) : [], tag = glTag;
      if(gl === null) return false;
      if(gl.length === 0 && anOn){ gl = gemAnchorStep(glDeadline); tag = 'gemini-anchor'; if(gl === null) return false; }
      if(gl.length === 0) break;
      for(const d of gl){
        if(d.e.state !== 0) continue;
        if(!(yield* apply(d.e, d.value, 'inference', tag, tag))) return false;
      }
      if((yield* probeLoop()) === 'impossible') return false;
    }
    return true;
  }
  // ---- v102: the cases behind a proof by contradiction (see build/patch_core102.py) ----
  function* explainRun(x){
    const t0 = nowMs(), maxCases = x.maxCases || 12, maxDepth = x.maxDepth != null ? x.maxDepth : 4, msMax = x.ms || 1500;
    const cases = []; let complete = true, tried = 0;
    const tr = list => list.map(ch => [ch.e.key, ch.value === 'wall' ? 'wall' : 'same', tagOut(ch.rule) || 'basic']);
    const setEdge = (e, v) => { e.state = v === 'wall' ? 1 : 2; if(v !== 'wall') union(e.a, e.b); };
    const run = () => { inProbe = !!x.edge; try { return propagate(); } finally { inProbe = false; } };       // v103: full rules for apart / join
    const first = x.edge ? edgeByKey.get(x.edge[0]) : null, pair = x.apart || x.join;
    if(x.edge && (!first || first.state !== 0)){ yield { type: 'cases', cases: [], complete: false, tried: 0, ms: 0, stale: true }; return; }
    // how far every tile is from the assumption: the next edge to split is the open one nearest to it
    const dist = new Int32Array(N).fill(1e9), q = first ? [first.a, first.b] : [cid(pair[0], pair[1]), cid(pair[2], pair[3])];
    for(const t of q) dist[t] = 0;
    for(let i = 0; i < q.length; i++) for(const { o } of adjE[q[i]]) if(dist[o] > dist[q[i]] + 1){ dist[o] = dist[q[i]] + 1; q.push(o); }
    function rec(assumed, path, depth){                  // the assumptions are set; the rules have not run on them yet
      tried++;
      const r = run();
      if(r === null){ cases.push({ assume: assumed, trace: path.concat(tr(failTrace || [])), why: failWhy || '', at: failAt && failAtTag === failWhy ? failAt.map(factXY) : null }); return; }
      const path2 = path.concat(tr(r));
      let best = null, bd = 1e9;
      for(const e of spotOrder){ if(e.state !== 0) continue; const d = Math.min(dist[e.a], dist[e.b]); if(d < bd){ bd = d; best = e; } }
      if(!best || depth >= maxDepth || nowMs() - t0 > msMax){ complete = false; cases.push({ assume: assumed, trace: path2, why: '', open: true }); return; }
      for(const v of ['wall', 'same']){
        if(cases.length >= maxCases){ complete = false; return; }
        const sn = snapFull(); setEdge(best, v); rec(assumed.concat([[best.key, v]]), path2, depth + 1); restoreFull(sn);
      }
    }
    const sn = snapFull();
    if(first) setEdge(first, x.edge[1]);
    else if(x.apart) forbidden.push([cid(pair[0], pair[1]), cid(pair[2], pair[3]), 'explain']);
    else union(find(cid(pair[0], pair[1])), find(cid(pair[2], pair[3])));
    rec(first ? [[first.key, x.edge[1] === 'wall' ? 'wall' : 'same']] : [], [], 0);
    restoreFull(sn);
    yield { type: 'cases', cases, complete: complete && cases.length > 0 && cases.every(c => !c.open), tried, ms: nowMs() - t0 };
  }
  if(opts.explain){ yield* explainRun(opts.explain); return; }
  // ---- the scan ----
  let ended = null;                         // 'impossible' | 'two' | null
  if(opts.gemLineEarly && !finalOnly && !(yield* glStage())) ended = 'impossible';     // v94: tests only (before any probe)
  if(opts.twoPieceEarly && !finalOnly){ const r = yield* twoPieceStage(); if(r === 'impossible') ended = 'impossible'; }     // v78: tests only (before any probe)
  if(!finalOnly && !ended){ const pr = yield* probeLoop(); if(pr === 'impossible') ended = 'impossible'; }
  if(!finalOnly && !ended && opts.placeProbe !== false && spots.some(e => e.state === 0)){            // v75
    ppDeadline = nowMs() + (opts.placeProbeMs != null ? +opts.placeProbeMs : 4000);
    for(let round = 0; round < 40 && !ended && nowMs() < ppDeadline; round++){
      const pp = placeProbe();
      if(pp === null){ ended = 'impossible'; break; }
      if(pp.length === 0) break;
      for(const d of pp){
        if(d.e.state !== 0) continue;
        const fine = yield* apply(d.e, d.value, 'inference', 'place-probe', 'place-probe');
        if(!fine){ ended = 'impossible'; break; }
      }
      if(ended) break;
      const pr = yield* probeLoop(); if(pr === 'impossible') ended = 'impossible';
    }
  }
  if(!finalOnly && !ended && !(yield* glStage())) ended = 'impossible';      // v94 (V1.0.1): wally-line
  // ---- v87b: pair probes (see patch_core87.py) ----
  function* applyFact(kind, a, b, rule){            // kind 'join': a and b one piece; 'apart': different pieces. false = impossible
    const cause = ++causeN;
    if(kind === 'join') union(find(a), find(b)); else forbidden.push([a, b, rule]);
    stats.byInference++; bump(rule);
    yield { type: 'fact', kind, a: factXY(a), b: factXY(b), rule, cause };
    factLog.length = 0; factRec = true;
    let changes; try { changes = propagate(); } finally { factRec = false; }
    if(changes === null) return false;
    for(let ci = 0; ci < changes.length; ci++){
      const ch = changes[ci];
      yield* drainFacts(cause, ci);                                     // v99: facts in order
      stats.byInference++; bump(ch.rule);
      const c = counts();
      yield { type: 'deduce', spot: spotView(ch.e), value: ch.value, source: 'inference', rule: tagOut(ch.rule) || 'basic', via: 'rule', cause, pass: ch.pass, open: c.open, walls: c.walls, links: c.links };
    }
    yield* drainFacts(cause);
    return true;
  }
  // the inner probe pass of a pair probe (as ppInner, all edges): each edge tried the cheap way (inProbe), and a value it forces is applied
  // at full strength (inProbe off: region-merge and the other root-only steps run, as for a real probe deduction). false = contradiction
  function pairInner(deadline){
    for(let progress = true, round = 0; progress && round < 30; round++){
      progress = false;
      for(const e of spotOrder){
        if(e.state !== 0) continue;
        if(nowMs() > deadline) return true;
        let bad = 0, badVal = null;
        for(const v of ['wall', 'same']){ const sn2 = snapshot(); inProbe = true; const ok = ppAssume(e, v); inProbe = false; restore(sn2); if(!ok){ bad++; badVal = v; } }
        if(bad === 2) return false;
        if(bad === 1){ if(!ppAssume(e, badVal === 'wall' ? 'same' : 'wall')) return false; progress = true; }
      }
    }
    return true;
  }
  // ---- v88a: cross-mark (see patch_core88.py): groups that would put two split groups' parts in the order A, B, A, B if they joined one
  function crossMarks(dmap){
    const out = [];                                                              // [tile of the group, tile of the split group]
    const split = [];
    for(const [rep, mem] of members){
      if(mem.length < 2) continue;
      const part = new Map(); let np = 0;
      for(const s0 of mem){ if(part.has(s0)) continue; const q = [s0]; part.set(s0, np);
        for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]) if(e.state === 2 && !part.has(o)){ part.set(o, np); q.push(o); }
        np++; }
      if(np >= 2) split.push({ rep, part });
    }
    const seenFact = new Set();
    for(let i = 0; i < split.length; i++) for(let j = 0; j < split.length; j++){
      if(i === j) continue;
      const A = split[i], B = split[j], dA = dmap.get(A.rep);                   // marks for joining B (A is the one that would be cut)
      if(!dA || !dA.has(B.rep)) continue;
      const dB = dmap.get(B.rep) || new Set();
      const use = id => { const g = find(id); return g === A.rep || g === B.rep || !(dA.has(g) && dB.has(g)); };
      const tk = ++crTick, q = [A.part.keys().next().value]; crSeen[q[0]] = tk;
      for(let k = 0; k < q.length; k++) for(const { e, o } of adjE[q[k]]) if(e.state !== 1 && crSeen[o] !== tk && use(o)){ crSeen[o] = tk; q.push(o); }
      const inR = id => crSeen[id] === tk;
      let allIn = true; for(const P of [A, B]) for(const t of P.part.keys()) if(!inR(t)){ allIn = false; break; }
      if(!allIn) continue;
      const W1 = w + 1, segs = new Map(), list = [];
      const open = (id, dx, dy) => { const x = id % w, y = (id - x) / w, X = x + dx, Y = y + dy;
        if(X < 0 || Y < 0 || X >= w || Y >= h || !ctx.isActive(X, Y)) return false; const o = cid(X, Y); if(!inR(o)) return false;
        for(const { e, o: o2 } of adjE[id]) if(o2 === o) return e.state !== 1; return false; };
      for(const id of q){ const x = id % w, y = (id - x) / w;
        const add = (x0, y0, x1, y1) => { const sg = { id, a: y0 * W1 + x0, b: y1 * W1 + x1, dx: x1 - x0, dy: y1 - y0, used: false }; list.push(sg); let L = segs.get(sg.a); if(!L){ L = []; segs.set(sg.a, L); } L.push(sg); };
        if(!open(id, 0, -1)) add(x + 1, y, x, y);
        if(!open(id, 0, 1)) add(x, y + 1, x + 1, y + 1);
        if(!open(id, -1, 0)) add(x, y, x, y + 1);
        if(!open(id, 1, 0)) add(x + 1, y + 1, x + 1, y);
      }
      for(const s0 of list){
        if(s0.used) continue;
        const cyc = []; let cur = s0;                                          // tile ids along the cycle
        while(cur && !cur.used){
          cur.used = true; cyc.push(cur.id);
          const outs = segs.get(cur.b) || []; let nxt = null;
          for(const [tx, ty] of [[cur.dy, -cur.dx], [cur.dx, cur.dy], [-cur.dy, cur.dx], [-cur.dx, -cur.dy]]){ nxt = outs.find(sg => !sg.used && sg.dx === tx && sg.dy === ty) || null; if(nxt) break; }
          cur = nxt;
        }
        const ap = new Set(), bp = new Set(), cand = new Set();
        for(const id of cyc){ const g = find(id); if(g === A.rep) ap.add('a' + A.part.get(id)); else if(g === B.rep) bp.add('b' + B.part.get(id)); else if(!dB.has(g)) cand.add(g); }
        if(ap.size < 2 || cand.size === 0) continue;
        const apL = [...ap], bpL = [...bp];
        for(const g of cand){
          const lab = id => { const r = find(id); if(r === A.rep) return 'a' + A.part.get(id); if(r === B.rep) return 'b' + B.part.get(id); if(r === g) return 'bN'; return null; };
          const seq = []; for(const id of cyc){ const L = lab(id); if(L !== null && seq[seq.length - 1] !== L) seq.push(L); }
          while(seq.length > 1 && seq[0] === seq[seq.length - 1]) seq.pop();
          let hit = false;
          const bAll = bpL.concat(['bN']);
          for(let u = 0; u < apL.length && !hit; u++) for(let v = u + 1; v < apL.length && !hit; v++) for(const r of bAll){
            if(r !== 'bN') continue;                                           // one of the two B parts is the new one (the rest is the cross rule's)
            for(const z of bpL){
              const keep = new Set([apL[u], apL[v], r, z]), c = [];
              for(const l of seq) if(keep.has(l) && c[c.length - 1] !== l) c.push(l);
              while(c.length > 1 && c[0] === c[c.length - 1]) c.pop();
              if(c.length === 4 && c[0][0] !== c[1][0] && c[1][0] !== c[2][0] && c[2][0] !== c[3][0] && c[0] !== c[2] && c[1] !== c[3]){ hit = true; break; }
            }
          }
          if(hit){ const k = g + ':' + B.rep; if(!seenFact.has(k)){ seenFact.add(k); out.push([members.get(g)[0], B.part.keys().next().value]); } }
        }
      }
    }
    return out;
  }
  function* pairProbeStage(){
    const dl = nowMs() + (opts.pairProbeMs != null ? +opts.pairProbeMs : 3000), D = opts.pairProbeDist != null ? +opts.pairProbeDist : 10;
    const inner = opts.pairProbeInner !== false;                                 // an assumption that survives propagation gets one probe pass (ppInner)
    const near = (src, Dm) => {                                                  // tiles within D steps (through open / joined edges) of a tile set
      const Dx = Dm != null ? Dm : D;
      const dist = new Map(); const q = []; for(const s of src){ dist.set(s, 0); q.push(s); }
      for(let i = 0; i < q.length; i++){ const v = q[i], d = dist.get(v); if(d >= Dx) continue;
        for(const { e, o } of adjE[v]) if(e.state !== 1 && !dist.has(o)){ dist.set(o, d + 1); q.push(o); } }
      return dist;
    };
    const differ = (x, y) => { for(const [fa, fb] of forbidden){ const ra = find(fa), rb = find(fb); if((ra === x && rb === y) || (ra === y && rb === x)) return true; }
      for(const id of members.get(x)) for(const { e, o } of adjE[id]) if(e.state === 1 && find(o) === y) return true; return false; };
    for(let round = 0; round < 20; round++){
      let found = false;
      // apart probes: two groups of 2+ tiles near each other (v88b: within the group's own room, only where space is tight)
      const reps = [...members.keys()].filter(r => members.get(r).length >= 2);
      const share = opts.pairProbeShare != null ? +opts.pairProbeShare : 0.5;
      const fewK = ctx.pieceCapMax != null && ctx.pieceCapMax <= (opts.pairProbeFewK != null ? +opts.pairProbeFewK : 8);
      const ndOf = r => Math.max(members.get(r).length, (rootNeed && rootNeed.get(r)) || 0);
      const cpOf = r => (rootCap && rootCap.get(r)) || ctx.totalActive;
      const roomOf = (ra, rb) => {                                            // tiles A or B can use: their open area without groups that differ from both
        const isD = (x, y) => differ(x, y);
        const seen = new Set(), q = []; for(const t of members.get(ra)) { seen.add(t); q.push(t); }
        for(let i = 0; i < q.length; i++) for(const { e, o } of adjE[q[i]]){ if(e.state === 1 || seen.has(o)) continue; const g = find(o);
          if(g !== ra && g !== rb && isD(g, ra) && isD(g, rb)) continue; seen.add(o); q.push(o); }
        return seen.size;
      };
      for(const r0 of reps){
        const ra0 = find(r0); if(!members.has(ra0)) continue;
        const Dg = Math.max(2, Math.min(20, cpOf(ra0) - members.get(ra0).length));
        const nb = near(members.get(ra0), Dg);
        const others = new Set(); for(const [t] of nb){ const rt = find(t); if(rt !== ra0 && members.get(rt).length >= 2) others.add(rt); }
        for(const r1 of others){
          if(nowMs() > dl || stopScan()) return null;
          const ra = find(r0), rb = find(r1); if(ra === rb || ra > rb || differ(ra, rb)) continue;    // each pair once
          if(!fewK && opts.pairProbeGate !== false && ndOf(ra) + ndOf(rb) < share * roomOf(ra, rb)) continue;   // v88b: room enough, no contradiction to find
          const sn = snapshot(); forbidden.push([members.get(ra)[0], members.get(rb)[0], 'pair-probe']); let ok = propagate() !== null; if(ok && inner) ok = pairInner(dl); restore(sn);
          stats.probes++;
          if(!ok){ stats.probeDeductions++; found = true; const fine = yield* applyFact('join', members.get(ra)[0], members.get(rb)[0], 'pair-join'); if(!fine) return 'impossible'; }
        }
      }
      // v88a: cross-mark instead of join probes (one outline walk per pair of split groups)
      if(opts.crossMark !== false){
        const dm = new Map();
        const addD = (x, y) => { if(!dm.has(x)) dm.set(x, new Set()); dm.get(x).add(y); };
        for(const e of edges) if(e.state === 1){ const a2 = find(e.a), b2 = find(e.b); if(a2 !== b2){ addD(a2, b2); addD(b2, a2); } }
        for(const [fa, fb] of forbidden){ const a2 = find(fa), b2 = find(fb); if(a2 !== b2){ addD(a2, b2); addD(b2, a2); } }
        for(const [t, b0] of crossMarks(dm)){
          if(find(t) === find(b0) || differ(find(t), find(b0))) continue;
          found = true; const fine = yield* applyFact('apart', t, b0, 'cross'); if(!fine) return 'impossible';
        }
      }
      if(!found) break;
      const pr = yield* probeLoop(); if(pr === 'impossible') return 'impossible';
    }
    return null;
  }
  // ---- v92a: clue-pair probes (see patch_core92.py) ----
  const clueIds = [];
  for(const id of activeIds){ const x = id % w, y = (id - x) / w;
    if(ctx.roseTypeAt(x, y) != null || areaAt[id] || ctx.requiredShapeAt(x, y) != null || (ctx.compasses && ctx.compasses.has(x + ',' + y))) clueIds.push(id); }
  const clueStats = { probes: 0, join: 0, apart: 0, ms: 0 };
  function clueDiffMap(){
    const dm = new Map(), addD = (x, y) => { if(!dm.has(x)) dm.set(x, new Set()); dm.get(x).add(y); };
    for(const e of edges) if(e.state === 1){ const a2 = find(e.a), b2 = find(e.b); if(a2 !== b2){ addD(a2, b2); addD(b2, a2); } }
    for(const [fa, fb] of forbidden){ const a2 = find(fa), b2 = find(fb); if(a2 !== b2){ addD(a2, b2); addD(b2, a2); } }
    return dm;
  }
  const clueDeepDone = new Set();
  const clueSig = () => { let n = 0; for(const e of spots) if(e.state !== 0) n++; return n + '/' + forbidden.length; };
  const clueSide = { n: (x, y, cx, cy) => y < cy, s: (x, y, cx, cy) => y > cy, e: (x, y, cx, cy) => x > cx, w: (x, y, cx, cy) => x < cx };
  function clueTight(ra, rb){                              // largest (number + number) / (tiles on that side of either compass), over shared directions
    let best = 0;
    for(const p of members.get(ra)){ const px = p % w, py = (p - px) / w, cp = ctx.compasses.get(px + ',' + py); if(!cp) continue;
      for(const q of members.get(rb)){ const qx = q % w, qy = (q - qx) / w, cq = ctx.compasses.get(qx + ',' + qy); if(!cq) continue;
        for(const d of ['n', 'e', 's', 'w']){ if(cp[d] == null || cq[d] == null) continue;
          let cnt = 0; for(const id of activeIds){ const x = id % w, y = (id - x) / w; if(clueSide[d](x, y, px, py) || clueSide[d](x, y, qx, qy)) cnt++; }
          const sc = cnt > 0 ? (cp[d] + cq[d]) / cnt : 9; if(sc > best) best = sc; } } }
    return best;
  }
  function* cluePairStage(){
    const t0 = nowMs(); let dl = t0 + (opts.cluePairMs != null ? +opts.cluePairMs : 4000);
    const inner = opts.cluePairInner === true;
    try {
      for(let round = 0; round < 20; round++){
        let found = false, dm = clueDiffMap();
        const reps = [...new Set(clueIds.map(find))];
        if(reps.length < 2) break;
        {
          // deep probes (v92f): compasses that count in the same direction share the tiles of that side. Where the two numbers together
          // come close to the tiles there are, the pair is tried with one probe pass inside the assumption (tightest pairs first).
          if(opts.cluePairDeep !== false && ctx.compasses && ctx.compasses.size >= 2){
          const dlDeep = t0 + (opts.cluePairDeepMs != null ? +opts.cluePairDeepMs : 15000);
          const cands = [];
          for(let i = 0; i < reps.length; i++) for(let j = i + 1; j < reps.length; j++){
            const ra = find(reps[i]), rb = find(reps[j]); if(ra === rb) continue;
            const da = dm.get(ra); if(da && da.has(rb)) continue;
            const sc = clueTight(ra, rb); if(sc >= (opts.cluePairTight != null ? +opts.cluePairTight : 0.5) && !clueDeepDone.has(ra + ':' + rb + ':' + clueSig())) cands.push([sc, ra, rb]);
          }
          cands.sort((x, y) => y[0] - x[0]);
          let hit = false;
          for(const [, ra0, rb0] of cands){
            if(nowMs() > dlDeep || stopScan()) break;
            const ra = find(ra0), rb = find(rb0); if(ra === rb) continue;
            const ta = members.get(ra)[0], tb = members.get(rb)[0];
            clueStats.deep = (clueStats.deep || 0) + 1; stats.probes++;
            let sn = snapshot(); union(ra, rb); let ok = propagate() !== null; if(ok) ok = pairInner(dlDeep); restore(sn);
            if(opts.onClueProbe) opts.onClueProbe('deep join', ta, tb, ok, failWhy);
            if(!ok){ clueStats.apart++; stats.probeDeductions++; hit = true; const fine = yield* applyFact('apart', ta, tb, 'clue-apart'); if(!fine) return 'impossible'; break; }
            sn = snapshot(); forbidden.push([ta, tb, 'clue-probe']); ok = propagate() !== null; if(ok) ok = pairInner(dlDeep); restore(sn);
            if(opts.onClueProbe) opts.onClueProbe('deep apart', ta, tb, ok, failWhy);
            if(!ok){ clueStats.join++; stats.probeDeductions++; hit = true; const fine = yield* applyFact('join', ta, tb, 'clue-join'); if(!fine) return 'impossible'; break; }
            clueDeepDone.add(ra + ':' + rb + ':' + clueSig());
          }
          if(hit){ const pr = yield* probeLoop(); if(pr === 'impossible') return 'impossible'; continue; }
          }
        }
        for(let i = 0; i < reps.length; i++) for(let j = i + 1; j < reps.length; j++){
          if(nowMs() > dl || stopScan()){ if(opts.onClueProbe) opts.onClueProbe('STOP', 0, 0, nowMs() > dl, ''); return null; }
          const ra = find(reps[i]), rb = find(reps[j]);
          if(ra === rb) continue;
          const da = dm.get(ra); if(da && da.has(rb)){ if(opts.onClueProbe && round === 0) opts.onClueProbe('known-apart', members.get(ra)[0], members.get(rb)[0], true, (forbidden.find(f => (find(f[0]) === ra && find(f[1]) === rb) || (find(f[0]) === rb && find(f[1]) === ra)) || [0, 0, 'wall'])[2] || 'forbidden'); continue; }
          const ta = members.get(ra)[0], tb = members.get(rb)[0];
          clueStats.probes++; stats.probes++;
          let sn = snapshot(); union(ra, rb); let ok = propagate() !== null; if(ok && inner) ok = pairInner(dl); restore(sn);
          if(opts.onClueProbe) opts.onClueProbe('join', ta, tb, ok, failWhy);
          if(!ok){
            clueStats.apart++; stats.probeDeductions++; found = true;
            const fine = yield* applyFact('apart', ta, tb, 'clue-apart'); if(!fine) return 'impossible';
            dm = clueDiffMap(); continue;
          }
          sn = snapshot(); forbidden.push([ta, tb, 'clue-probe']); ok = propagate() !== null; if(ok && inner) ok = pairInner(dl); restore(sn);
          if(opts.onClueProbe) opts.onClueProbe('apart', ta, tb, ok, failWhy);
          if(!ok){
            clueStats.join++; stats.probeDeductions++; found = true;
            const fine = yield* applyFact('join', ta, tb, 'clue-join'); if(!fine) return 'impossible';
            dm = clueDiffMap();
          }
        }
        if(!found) break;
        const pr = yield* probeLoop(); if(pr === 'impossible') return 'impossible';
      }
      return null;
    } finally { clueStats.ms += nowMs() - t0; if(opts.onClueStats) opts.onClueStats(clueStats); }
  }
  const clueOn = opts.cluePair !== false && clueIds.length >= 2;
  // with the portfolio it runs after the first exact slices (a puzzle they solve never pays, like the two-piece DP); without it, here
  const farLate = opts.farLast !== false;                  // v146: the pair probes run after the edge by edge scan
  if(!farLate && !finalOnly && !ended && opts.pairProbe !== false && !(exactMode === 'edge' && opts.portfolio !== false && !fullScan) && spots.some(e => e.state === 0)){
    const r = yield* pairProbeStage(); if(r === 'impossible') ended = 'impossible';
    if(!ended && clueOn && spots.some(e => e.state === 0)){ const r2 = yield* cluePairStage(); if(r2 === 'impossible') ended = 'impossible'; }   // v92a
  }
  // ---- v78: two-piece DP (see patch_core78.py) ----
  function twoPieceK2(){
    const T = activeIds.length, D = new Set();
    for(const id of activeIds){ const a = ctx.requiredAreaAt(id % w, (id - id % w) / w); if(a != null) D.add(a); }
    let sumD = 0; for(const v of D) sumD += v;
    if(D.size === 2 && sumD === T) return true;
    if(ctx.pieceCapMax != null && ctx.pieceCapMax <= 2 && edges.some(e => e.state === 1)) return true;
    return false;
  }
  function twoPieceDP(){                     // -> null (no conclusion) | { sols: 0 } | { sols: 1, col: Int8Array } | { sols: 2 }
    const T = activeIds.length, t0 = nowMs(), maxMs = opts.twoPieceMs != null ? +opts.twoPieceMs : 8000, maxStates = opts.twoPieceStates || 400000;
    const act = (x, y) => x >= 0 && y >= 0 && x < w && y < h && ctx.isActive(x, y);
    // fixed colours and sizes from the area numbers
    const fixedC = new Int8Array(N).fill(-1), byVal = new Map();
    for(const id of activeIds){ const a = ctx.requiredAreaAt(id % w, (id - id % w) / w); if(a != null){ if(!byVal.has(a)) byVal.set(a, []); byVal.get(a).push(id); } }
    let sz = null;                                                             // allowed [size of colour 0, size of colour 1] pairs (null = any)
    const vals = [...byVal.keys()];
    if(vals.length > 2) return { sols: 0 };
    if(vals.length === 2){ if(vals[0] + vals[1] !== T) return { sols: 0 }; byVal.get(vals[0]).forEach(id => fixedC[id] = 0); byVal.get(vals[1]).forEach(id => fixedC[id] = 1); sz = [[vals[0], vals[1]]]; }
    else if(vals.length === 1){
      const a = vals[0];
      if(2 * a === T){ fixedC[byVal.get(a)[0]] = 0; sz = [[a, a]]; }
      else { if(a >= T) return { sols: 0 }; byVal.get(a).forEach(id => fixedC[id] = 0); sz = [[a, T - a]]; }
    } else fixedC[activeIds[0]] = 0;                                          // nothing tells the colours apart: break the symmetry
    const lo = Math.max(1, ctx.sizeLo || 1), hi = Math.min(T, ctx.sizeHi || T);
    if(!sz){ sz = []; for(let s = lo; s <= hi; s++) if(T - s >= lo && T - s <= hi) sz.push([s, T - s]); if(!sz.length) return { sols: 0 }; if(sz.length === T - 1) sz = null; }
    else sz = sz.filter(([a, b]) => a >= lo && a <= hi && b >= lo && b <= hi);
    if(sz && !sz.length) return { sols: 0 };
    const max0 = sz ? Math.max(...sz.map(p => p[0])) : T, max1 = sz ? Math.max(...sz.map(p => p[1])) : T;
    // towers
    const tower = new Map(); if(ctx.watchtowers) for(const [k, v] of ctx.watchtowers) tower.set(k, v);
    const rel = (x1, y1, x2, y2) => { const e = edgeBetween(x1, y1, x2, y2); return e ? e.state : 0; };     // 1 = different colours, 2 = same
    // vertex test: tiles TL TR BL BR with colours (-1 = none); false = broken
    const vOk = (vx, vy, tl, tr, bl, br) => {
      if(tl >= 0 && tr >= 0 && bl >= 0 && br >= 0 && tl === br && tr === bl && tl !== tr) return false;
      const tv = tower.get(vx + ',' + vy); if(tv == null) return true;
      let c0 = 0, c1 = 0; for(const c of [tl, tr, bl, br]){ if(c === 0) c0 = 1; else if(c === 1) c1 = 1; }
      return c0 + c1 === tv;
    };
    let cur = new Map();
    cur.set('', { m: [], lab: [], c0: 0, done: 0, n: 1, par: null, row: null });
    let processed = 0;
    for(let y = 0; y < h; y++){
      const nxt = new Map();
      const cols = []; for(let x = 0; x < w; x++) if(act(x, y)) cols.push(x);
      for(const st of cur.values()){
        if(nowMs() - t0 > maxMs) return null;
        const prev = st.m;                                                    // colours of row y-1 by column (-1 = none), [] for y = 0
        const pc = x => (y > 0 && prev.length) ? prev[x] : -1;
        const row = new Int8Array(w).fill(-1);
        const rec = x => {
          if(x === w){
            if(!vOk(w, y, pc(w - 1), -1, row[w - 1], -1)) return;
            finish();
            return;
          }
          if(!act(x, y)){ row[x] = -1; if(!vOk(x, y, x > 0 ? pc(x - 1) : -1, pc(x), x > 0 ? row[x - 1] : -1, -1)) return; rec(x + 1); return; }
          for(const c of [0, 1]){
            const id = cid(x, y);
            if(fixedC[id] !== -1 && fixedC[id] !== c) continue;
            if((st.done >> c) & 1) continue;
            if(x > 0 && row[x - 1] >= 0){ const r = rel(x - 1, y, x, y); if((r === 1 && row[x - 1] === c) || (r === 2 && row[x - 1] !== c)) continue; }
            if(pc(x) >= 0){ const r = rel(x, y - 1, x, y); if((r === 1 && pc(x) === c) || (r === 2 && pc(x) !== c)) continue; }
            row[x] = c;
            if(!vOk(x, y, x > 0 ? pc(x - 1) : -1, pc(x), x > 0 ? row[x - 1] : -1, c)) continue;
            rec(x + 1);
          }
          row[x] = -1;
        };
        const finish = () => {
          let add0 = 0, addN = 0; for(const x of cols){ addN++; if(row[x] === 0) add0++; }
          const c0 = st.c0 + add0, c1 = processed + addN - c0;
          if(c0 > max0 || c1 > max1) return;
          // union-find: old labels 0..k-1, new cells k + x
          let k = 0; for(const l of st.lab) if(l >= k) k = l + 1;
          const par = new Int32Array(k + w); for(let i = 0; i < k + w; i++) par[i] = i;
          const f = a => { while(par[a] !== a){ par[a] = par[par[a]]; a = par[a]; } return a; };
          const u = (a, b) => { a = f(a); b = f(b); if(a !== b) par[a] = b; };
          for(const x of cols){ if(pc(x) >= 0 && pc(x) === row[x]) u(k + x, st.lab[x]); if(x > 0 && row[x - 1] >= 0 && row[x - 1] === row[x]) u(k + x, k + x - 1); }
          const contRoots = new Set(); for(const x of cols) contRoots.add(f(k + x));
          let done = st.done;
          // old labels that do not continue: that whole colour ends here
          const oldRootCol = new Map(); for(let x = 0; x < w; x++) if(y > 0 && prev.length && prev[x] >= 0) oldRootCol.set(st.lab[x], prev[x]);
          const closing = [];
          for(const [l, c] of oldRootCol) if(!contRoots.has(f(l))) closing.push([l, c]);
          for(const [l, c] of closing){
            if((done >> c) & 1) return;                                         // two parts of one colour end
            for(const [l2, c2] of oldRootCol) if(c2 === c && f(l2) !== f(l)) return;   // another part of that colour still exists
            for(const x of cols) if(row[x] === c) return;
            done |= 1 << c;
            if(sz){ const have = c === 0 ? c0 : c1; if(!sz.some(p => p[c] === have)) return; }
          }
          // labels of the new row, normalised
          const lab = new Array(w).fill(-1), map = new Map();
          for(let x = 0; x < w; x++){ if(row[x] < 0) continue; const r = f(k + x); if(!map.has(r)) map.set(r, map.size); lab[x] = map.get(r); }
          const m = Array.from(row);
          const key = m.join('') + '|' + lab.join(',') + '|' + (sz ? c0 : '') + '|' + done;
          const e = nxt.get(key);
          if(e){ e.n = Math.min(2, e.n + st.n); }
          else { nxt.set(key, { m, lab, c0, done, n: st.n, par: st, row: m }); if(nxt.size > maxStates) throw 'big'; }
        };
        try{ rec(0); } catch(err){ if(err === 'big') return null; throw err; }
      }
      processed += cols.length;
      cur = nxt;
      if(cur.size === 0) return { sols: 0 };
    }
    // the bottom outline vertices, and the end: each colour one part (or finished), both used, sizes
    let sols = 0, best = null;
    for(const st of cur.values()){
      let ok = true;
      for(let vx = 0; vx <= w && ok; vx++){ const tl = vx > 0 ? st.m[vx - 1] : -1, tr = vx < w ? st.m[vx] : -1; if(!vOk(vx, h, tl, tr, -1, -1)) ok = false; }
      if(!ok) continue;
      const roots = [new Set(), new Set()]; for(let x = 0; x < w; x++) if(st.m[x] >= 0) roots[st.m[x]].add(st.lab[x]);
      for(const c of [0, 1]){ const fin = (st.done >> c) & 1; if(fin ? roots[c].size !== 0 : roots[c].size !== 1) ok = false; }
      if(!ok) continue;
      const c1 = T - st.c0; if(sz && !sz.some(p => p[0] === st.c0 && p[1] === c1)) continue;
      sols = Math.min(2, sols + st.n); best = st;
      if(sols >= 2) break;
    }
    if(sols !== 1) return { sols };
    const col = new Int8Array(N).fill(-1);
    for(let s = best, y = h - 1; s && s.row; s = s.par, y--) for(let x = 0; x < w; x++) if(s.row[x] >= 0) col[cid(x, y)] = s.row[x];
    return { sols: 1, col };
  }
  function* twoPieceStage(){                  // v78: returns 'impossible' or null
    if(finalOnly || opts.twoPiece === false || (opts.edgeSteps && opts.twoPiece !== true) || !spots.some(e => e.state === 0) || !twoPieceK2()) return null;      // v162: not in the step by step
    const tp = twoPieceDP();
    if(opts.onTwoPiece) opts.onTwoPiece(tp ? tp.sols : null);                 // tests only
    if(tp && tp.sols === 0){ failWhy = 'two-piece'; return 'impossible'; }
    if(tp && tp.sols === 1){
      for(const e of spots){
        if(e.state !== 0) continue;
        const ca = tp.col[e.a], cb = tp.col[e.b]; if(ca < 0 || cb < 0) continue;
        const fine = yield* apply(e, ca === cb ? 'same' : 'wall', 'inference', 'two-piece', 'two-piece');
        if(!fine) return 'impossible';
      }
    }
    return null;
  }
  // with the portfolio the stage runs after the first exact slices (a puzzle they solve never pays for it); without, here
  const tpLate = exactMode === 'edge' && opts.portfolio !== false && !finalOnly && !fullScan;
  if(!ended && !tpLate && !opts.twoPieceEarly){ const r = yield* twoPieceStage(); if(r === 'impossible') ended = 'impossible'; }
  // v40: PORTFOLIO, first slices (before the scan: a puzzle the edge search solves fast never pays for it)
  let finalAnnounced = false;
  const slicePlan = parseSlices(opts.slices), usePortfolio = exactMode === 'edge' && opts.portfolio !== false && !finalOnly;
  let preDone = false;
  if(!ended && usePortfolio && !fullScan && spots.length > 0){          // v50: fullScan = every open edge gets its narrow test before any exact slice
    for(const sl of slicePlan.pre){
      if(!finalAnnounced){ finalAnnounced = true; yield { type: 'stage', stage: 'final', stats: Object.assign({}, stats), counts: counts() }; }
      const r = yield* runSlice(sl.kind, sl.ms);
      if(r !== 'timeout') return;
    }
    preDone = true;
    if(tpLate && !opts.twoPieceEarly){ const r = yield* twoPieceStage(); if(r === 'impossible') ended = 'impossible'; }        // v78
    if(!farLate && tpLate && !ended && opts.pairProbe !== false && spots.some(e => e.state === 0)){ const r = yield* pairProbeStage(); if(r === 'impossible') ended = 'impossible'; }   // v87b
    if(!farLate && tpLate && !ended && clueOn && spots.some(e => e.state === 0)){ const r = yield* cluePairStage(); if(r === 'impossible') ended = 'impossible'; }   // v92a
    if(!farLate && tpLate && !ended && clueOn && opts.clueBranch !== false && spots.some(e => e.state === 0)){                         // v92e: first clue search slice (v146: after the pair probes)
      const first = opts.clueFirstMs != null ? +opts.clueFirstMs : (roseTypeList.length >= 2 ? 40000 : 20000);     // roses of several types: the grouping IS the puzzle (v125: one type 10 s -> 20 s)
      if(first > 0){ const r = yield* runSlice('clue', first); if(r !== 'timeout') return; }
    }
  }
  let scanStopped = false;                                  // v146: the scan was stopped (time cap, the user) rather than finished
  const scanOn = !finalOnly && !opts.noScan && (opts.scan || exactMode === 'old' || (usePortfolio && slicePlan.scan)) && spots.length > 0;
  const scanStage = function*(){
  scanLoop:
  if(!ended && scanOn){
    if(exactMode === 'edge' && !fullScan){ scanCapAt = nowMs() + slicePlan.scanMs; scanCapMs = slicePlan.scanMs; scanDecided = -1; }   // v148: scanCapMs
    if(restart === 'first'){
      // literal version of the spec: after any deduction, redo the scan from the first open spot
      let progressed = true;
      while(progressed){
        progressed = false;
        stats.scans++;
        for(let k = 0; k < spotOrder.length; k++){
          const e = spotOrder[k];
          if(e.state !== 0) continue;
          if(stopScan()){ scanStopped = true; break scanLoop; }
          const res = yield* testSpot(e, k);
          if(res.end){ ended = res.end; break scanLoop; }
          if(res.progress){ progressed = true; break; }
        }
      }
    } else {
      // keep going round; stop after a full lap of open spots with nothing learned
      let k = 0, idle = 0;
      stats.scans = 1;
      while(true){
        const open = openCount();
        if(open === 0 || idle >= open) break;
        let e = null;
        for(let tries = 0; tries < spotOrder.length; tries++){
          const cand = spotOrder[k % spotOrder.length]; k++;
          if(cand.state === 0){ e = cand; break; }
        }
        if(!e) break;
        if(stopScan()){ scanStopped = true; break scanLoop; }
        const res = yield* testSpot(e, k - 1);
        if(res.end){ ended = res.end; break scanLoop; }
        if(res.progress) idle = 0; else idle++;
      }
    }
  }
  };
  yield* scanStage();
  const lateStage = function*(){                    // v159: a function (the edge steps run it again)
  if(farLate && !ended && !finalOnly && opts.pairProbe !== false && spots.some(e => e.state === 0)){      // v146: the pair probes, after the scan
    const open0 = openCount();
    scanCapAt = Infinity; scanCapMs = 0; scanTimeoutRun = 0;              // the scan's own limits do not stop the probes (they ran before it until v145)
    const r = yield* pairProbeStage(); if(r === 'impossible') ended = 'impossible';
    if(!ended && clueOn && spots.some(e => e.state === 0)){ const r2 = yield* cluePairStage(); if(r2 === 'impossible') ended = 'impossible'; }
    if(tpLate && preDone && !ended && clueOn && opts.clueBranch !== false && spots.some(e => e.state === 0)){      // the first clue search slice, which the clue pairs feed
      const first = opts.clueFirstMs != null ? +opts.clueFirstMs : (roseTypeList.length >= 2 ? 40000 : 20000);
      if(first > 0){ const r = yield* runSlice('clue', first); if(r !== 'timeout') return; }
    }
    if(!ended && scanOn && !scanStopped && openCount() < open0 && openCount() > 0) yield* scanStage();     // what they decided can open new edges
  }
  };
  yield* lateStage();
  stats.scanMs = nowMs() - scanStart;

  if(ended === 'impossible'){ failWhy = tagOut(failWhy); yield { type: 'impossible-early', reason: `The solver hit a contradiction with an earlier deduction${failWhy && WHY_TEXT[failWhy] ? ' (' + WHY_TEXT[failWhy] + ')' : ''}`, why: failWhy }; return; }
  if(ended === 'two' && stopAtTwo){
    for(const t of twoSolutions){                       // v41: skip a tiling an earlier slice has already reported (v40 could emit the same tiling twice)
      const k = t.map(p => p.cells.map(c => c.join(',')).sort().join(';')).sort().join('|');
      if(portSeen.has(k)) continue;
      portSeen.add(k); yield { type: 'solution', pieces: t };
    }
    return;
  }

  // ---- final stage: the exact solver on the half-solved puzzle ----
  const finalStage = function*(){                   // v159: a function (the edge steps hold its tilings back)
  const finalWalls = new Set(), finalLinks = [];
  for(const x of spots){
    if(x.state === 1) finalWalls.add(x.key);
    else if(x.state === 2) finalLinks.push([x.c1, x.r1, x.c2, x.r2]);
  }
  if(!finalAnnounced) yield { type: 'stage', stage: 'final', stats: Object.assign({}, stats), counts: counts() };
  if(opts.edgeSteps && opts.twoPiece !== false && opts.twoPiece !== true && spots.some(e => e.state === 0) && twoPieceK2()){      // v162: the two-piece DP as a final search
    const tp = twoPieceDP();
    if(opts.onTwoPiece) opts.onTwoPiece(tp ? tp.sols : null);                 // tests only
    if(tp && tp.sols === 0) return;                                           // no split at all: no tiling
    if(tp && tp.sols === 1){
      const W = new Set(), links = [];
      for(const e of edges){ if(e.fixed || tp.col[e.a] !== tp.col[e.b]) W.add(e.key); else links.push([e.c1, e.r1, e.c2, e.r2]); }
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, 0, { extraWalls: W, links })) if(ev.type === 'solution'){ yield ev; return; }
      return;                                                                 // the one split breaks a rule the DP does not check: no tiling
    }
  }
  let preRan = false;
  if(opts.edgeSteps && !preDone && usePortfolio && slicePlan.post.length > 0 && ruleMatch && opts.matchSat !== false && matchS0 && matchS0.length){
    preRan = true;                                  // v160: the first edge slice before the SAT search, as the page had with the scan
    for(const sl of slicePlan.pre){ const r = yield* runSlice(sl.kind, sl.ms); if(r !== 'timeout') return; }
  }
  if(ruleMatch && opts.matchSat !== false && matchS0 && matchS0.length){                  // v123: the SAT final search for Match
    const tix = new Int32Array(N).fill(-1); activeIds.forEach((id, i) => { tix[id] = i; });
    const adj = edges.map(e => [tix[e.a], tix[e.b], e.key]);
    const sw = new Set(finalWalls); for(const e of edges) if(e.fixed) sw.add(e.key);
    const pal = new Map();
    for(const [key, type0] of (ctx.palisades || new Map())){
      const [pc, pr] = key.split(',').map(Number), m = PAL_MASKS[String(type0)];
      if(m && ctx.isActive(pc, pr)) pal.set(tix[cid(pc, pr)], m);
    }
    const area = new Map(); for(const id of activeIds) if(areaAt[id] > 0) area.set(tix[id], areaAt[id]);
    const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const side = (i, d) => { const id = activeIds[i], c = id % w, r = (id - c) / w, x = c + DIRS[d][0], y = r + DIRS[d][1];
      return (x < 0 || y < 0 || x >= w || y >= h || !ctx.isActive(x, y)) ? -1 : tix[cid(x, y)]; };
    const check = W => {
      const links = []; for(const e of edges) if(!W.has(e.key)) links.push([e.c1, e.r1, e.c2, e.r2]);
      for(const ev of solvePuzzle(w, h, ctx, specialEdges, 0, { extraWalls: W, links })) if(ev.type === 'solution') return ev.pieces;
      return null;
    };
    const gen = satMatchCases({ tiles: activeIds.map(id => [id % w, (id - id % w) / w]), adj, walls: sw,
      links: finalLinks.map(([c1, r1, c2, r2]) => [tix[cid(c1, r1)], tix[cid(c2, r2)]]), pal, side, area, sizes: matchS0.slice(),
      check, deadline: opts.deadline != null ? opts.deadline : null, stopAtTwo, maxClauses: opts.matchSatClauses });
    let res;
    for(;;){
      const nx = gen.next();
      if(nx.done){ res = nx.value; break; }
      const ev = nx.value;
      if(ev.type === 'solution'){
        const k = ev.pieces.map(p => p.cells.map(c => c.join(',')).sort().join(';')).sort().join('|');
        if(portSeen.has(k)) continue;
        portSeen.add(k); yield ev; continue;
      }
      yield ev;
      if(ev.type === 'timeout') return;
    }
    if(res !== 'too-big') return;
  }
  if(exactMode === 'edge'){
    const esOrder = opts.edgeSteps && !preDone && slicePlan.post.length > 0;      // v160: edge steps keep the order the page had with the scan
    let post = (preDone || esOrder) ? (slicePlan.post.length ? slicePlan.post : []) : slicePlan.pre.concat(slicePlan.post);
    if(preDone && !fullScan && opts.scanTimeoutStop !== 0 && scanTimeoutRun >= (opts.scanTimeoutStop || 60)) post = post.filter(x => x.kind === 'edge').concat(post.filter(x => x.kind !== 'edge'));   // v71
    if(clueOn && opts.clueBranch !== false && opts.portfolio !== false){             // v92e: clue search slices: one early, then turn about with the edge search
      const fin = post.length ? post.slice(0, -1) : [];
      post = fin.concat([{ kind: 'clue', ms: 30000 }, { kind: 'edge', ms: 30000 }, { kind: 'clue', ms: 120000 }, { kind: 'edge', ms: 120000 }, { kind: 'clue', ms: Infinity }]);
    }
    if(esOrder){                                    // v160: the first edge slice, the first clue slice, then the rest
      const first = (clueOn && opts.clueBranch !== false && opts.portfolio !== false) ? (opts.clueFirstMs != null ? +opts.clueFirstMs : (roseTypeList.length >= 2 ? 40000 : 20000)) : 0;
      post = (preRan ? [] : slicePlan.pre).concat(first > 0 ? [{ kind: 'clue', ms: first }] : [], post);
    }
    if(opts.portfolio === false) yield* edgeSearch(null, null, true); else yield* runSlices(post);
  }
  else yield* solvePuzzle(w, h, ctx, specialEdges, finalBudget, { extraWalls: finalWalls, links: finalLinks });
  };
  if(!opts.edgeSteps || finalOnly){ yield* finalStage(); return; }
  // ---- v159: edge steps (see patch_core159.py) ----
  const caught = []; let cut = false;
  for(const ev of finalStage()){
    if(ev.type === 'solution'){ if(!stopAtTwo) yield ev; else yield { type: 'held', pieces: ev.pieces }; caught.push(ev); continue; }       // v171: find all: at once; v172: else announced
    if(ev.type === 'timeout' || ev.type === 'budget-exceeded') cut = true;
    yield ev;
  }
  if(caught.length !== 1 || cut || openCount() === 0 || (opts.stopScan && opts.stopScan())){ if(stopAtTwo) for(const ev of caught) yield ev; return; }
  setWitness(caught[0].pieces);
  const hard = opts.deadline != null ? opts.deadline : Infinity, t0s = nowMs();
  function narrowDeep(e, assume, ms){               // the edge search from the position reached plus one value, at most ms
    const t0 = nowMs(), sn = snapFull();
    let outcome = 'contradiction', pieces = null;
    try {
      e.state = assume === 'wall' ? 1 : 2; if(assume === 'same') union(e.a, e.b);
      let ok; inProbe = true; try { ok = propagate() !== null; } finally { inProbe = false; }
      if(ok){
        const gen = edgeSearch(Math.min(hard, t0 + ms), null, false);
        try {
          for(const ev of gen){
            if(ev.type === 'solution'){ outcome = 'solution'; pieces = ev.pieces; break; }
            if(ev.type === 'timeout'){ outcome = 'timeout'; break; }
          }
        } finally { gen.return(); }
      }
    } finally { restoreFull(sn); }
    return { outcome, pieces, ms: nowMs() - t0 };
  }
  const esSeen = new Uint8Array(edges.length);
  for(const e of spots) if(e.state !== 0) esSeen[e.idx] = 1;
  const deduceAgain = function*(){                  // after a step: the probes, the pair probes
    if(!opts.esFull){                               // v160: the probes near what the step decided (opts.esFull: every edge, then the pair probes)
      const pr = yield* probeLoop({ radius: opts.esRadius != null ? +opts.esRadius : 1, seen: esSeen });
      return pr === 'impossible' ? 'impossible' : null;
    }
    const pr = yield* probeLoop(); if(pr === 'impossible') return 'impossible';
    ended = null; scanStopped = false; scanTimeoutRun = 0;
    yield* lateStage();
    return ended;
  };
  let level = 1, steps = 0, res = 'done', given = 0;
  // the path of the search that looked at everything: each of its edges is proven by that search (the other value had no tiling, below
  // the edges before it on the path), so they are steps in path order, the rules in between. A case split above the path (common size,
  // isometry case) or a clue case the position does not hold yet ends it.
  const doneS = [plainSearch, clueSearch].find(x => x.done && x.box && x.box.path);
  if(doneS && opts.edgeStepsGiven !== false){       // v160: also under a case split (the search looked at every case)
    for(const fr of doneS.box.path.frames){
      if(openCount() === 0) break;
      if(opts.stopScan && opts.stopScan()){ res = 'stopped'; break; }
      if(fr.clue){                                  // a clue case on the path: the other case had no tiling, a fact step
        const [a, b] = fr.clue, ra = find(a), rb = find(b);
        if(fr.kind === 'join' ? ra === rb : forbidden.some(([x, y]) => { const fx = find(x), fy = find(y); return (fx === ra && fy === rb) || (fx === rb && fy === ra); })) continue;
        if(fr.kind === 'join' ? ra === rb || witness.pieceOf[a] !== witness.pieceOf[b] : ra === rb || witness.pieceOf[a] === witness.pieceOf[b]) break;
        steps++; given++;
        const ok = yield* applyFact(fr.kind, a, b, fr.kind === 'join' ? 'clue-join' : 'clue-apart');
        if(!ok){ res = 'impossible'; break; }
        const r = yield* deduceAgain();
        if(r === 'impossible' || r === 'two'){ res = r; break; }
        continue;
      }
      const e = fr.e;
      if(e.state !== 0){ if((e.state === 1 ? 'wall' : 'same') === fr.v) continue; break; }
      if(witnessValue(e) !== fr.v) break;
      steps++; given++;
      const ok = yield* apply(e, fr.v, 'search');
      if(!ok){ res = 'impossible'; break; }
      const r = yield* deduceAgain();
      if(r === 'impossible' || r === 'two'){ res = r; break; }
    }
  }
  // v160: the rest. The final search looked at everything and found this one tiling, so every open edge has the tiling's value (the
  // other value has no tiling). One edge per step in the scan's order (nearest a clue first), the rules again after each.
  // (v159 searched each edge again: a narrow search with a growing time limit; that is what made some puzzles slow.)
  while(res === 'done' && openCount() > 0){
    let e = null; for(const x of spotOrder) if(x.state === 0){ e = x; break; }
    if(!e) break;
    if(opts.stopScan && opts.stopScan()){ res = 'stopped'; break; }
    steps++;
    const ok = yield* apply(e, witnessValue(e), 'search');
    if(!ok){ res = 'impossible'; break; }
    const r = yield* deduceAgain();
    if(r === 'impossible' || r === 'two'){ res = r; break; }
  }
  yield { type: 'edge-steps', result: res, steps, given, ms: nowMs() - t0s };
  if(stopAtTwo) yield caught[0];
  if(res === 'two') yield { type: 'solution', pieces: twoSolutions[1] };
}

// ================= MAKE UNIQUE (v163, V1.1.23) =================
// makeUnique(job, set, run): from a puzzle with several solutions, find versions that have exactly one, within a cost limit.
//   job: { w, h, puzzle, bank, rules, hints, ban, opts }   (opts: the page's solver options, used for every solve)
//   set: { types: [...MU_TYPES], add, remove, modify, maxCost, evalMs (per version, raised to 3x the puzzle's own time), rootMs, width, branch, pool, maxEvals }
//   run: { shouldStop() }   stop asked: the search ends and gives what it found so far
// Costs: add 1, remove 1, modify 1 (a compass: one direction at a time); a move is a remove plus an add (2).
// How (see patch_core163.py):
//   1. The puzzle is solved for a few of its solutions (set.pool). One of them is the target T, the others are known rivals.
//   2. An add (or a compass direction filled in) whose value is read from T keeps T a solution, and rules out every rival whose
//      value differs there. Candidates are ranked by how many known rivals they rule out; T stays a solution, so the puzzle never
//      becomes impossible on that path. Every candidate is solved for real (up to 2 solutions): one solution = a unique version,
//      two = the second one becomes a known rival for the next level.
//   3. A modify of a clue with one value (area number, difference, palisade, rose, watchtower, inequality, polyomino) and the
//      puzzle borders change which solutions exist: they are tried as first changes and solved for real.
//   4. Removes: from each unique version found, clues are removed one by one while the puzzle stays unique (harder versions).
//   Level by level (cost 1, 2, ...), at most set.width states kept per level, set.width * set.branch candidates tried per level
//   (at least set.branch per state).
// v164: the known solutions are ordered most central first (most edges shared with the others), and each is a target at level 1.
// Yields { type: 'mu-progress', ... } now and then (null between solver events); the last event is { type: 'mu-done', ... }.
const MU_EDGE = ['wall', 'link', 'delta', 'gemini', 'ineq', 'diff'], MU_TILE = ['rose', 'polyomino', 'area', 'palisade', 'compass'];
const MU_TYPES = MU_EDGE.concat(MU_TILE, ['watchtower', 'border']);
const MU_DIRS = ['n', 'e', 's', 'w'];
function muEdgeKind(t){ return t === 'lt' || t === 'gt' ? 'ineq' : (/^diff\d+$/.test(t) ? 'diff' : t); }
function muSpecial(walls){
  const out = [];
  walls.forEach((t, key) => {
    if(t === 'wall' || t === 'link') return;
    const m = /^([vh]):(\d+),(\d+)$/.exec(key); if(!m) return;
    const c = +m[2], r = +m[3], c2 = m[1] === 'v' ? c + 1 : c, r2 = m[1] === 'v' ? r : r + 1;
    if(t === 'delta' || t === 'gemini' || t === 'lt' || t === 'gt') out.push({ c1: c, r1: r, c2, r2, kind: t });
    else if(/^diff\d+$/.test(t)) out.push({ c1: c, r1: r, c2, r2, kind: 'diff', value: parseInt(t.slice(4), 10) });
  });
  return out;
}
function muClone(pz){
  const cp = new Map(); (pz.compasses || new Map()).forEach((v, k) => cp.set(k, Object.assign({}, v)));
  return Object.assign({}, pz, { active: pz.active.map(r => r.slice()), walls: new Map(pz.walls), roses: new Map(pz.roses || []), polyominoes: new Map(pz.polyominoes || []),
    areaNumbers: new Map(pz.areaNumbers || []), palisades: new Map(pz.palisades || []), compasses: cp, watchtowers: new Map(pz.watchtowers || []) });
}
function muEdgeTiles(key){ const m = /^([vh]):(\d+),(\d+)$/.exec(key); const c = +m[2], r = +m[3]; return m[1] === 'v' ? [c, r, c + 1, r] : [c, r, c, r + 1]; }
function muAct(pz, c, r){ return c >= 0 && r >= 0 && c < pz.w && r < pz.h && !!pz.active[r][c]; }
function muTileClue(pz, k){ return pz.roses.has(k) || pz.polyominoes.has(k) || pz.areaNumbers.has(k) || pz.palisades.has(k) || pz.compasses.has(k); }
const MU_TILE_MAP = { rose: 'roses', polyomino: 'polyominoes', area: 'areaNumbers', palisade: 'palisades', compass: 'compasses' };
// every clue of the puzzle: { type, key, value }
function muClues(pz){
  const out = [];
  pz.walls.forEach((t, key) => { const [c, r, c2, r2] = muEdgeTiles(key); if(muAct(pz, c, r) && muAct(pz, c2, r2)) out.push({ type: muEdgeKind(t), key, value: t }); });
  for(const type of MU_TILE) pz[MU_TILE_MAP[type]].forEach((v, key) => out.push({ type, key, value: v }));
  pz.watchtowers.forEach((v, key) => out.push({ type: 'watchtower', key, value: v }));
  return out;
}
// a change: { op: 'add' | 'remove' | 'modify', type, key, value, old, dir }   (value / old: the clue's value; dir: a compass direction)
function muApply(pz, ch){
  const q = muClone(pz);
  if(ch.type === 'border'){
    const [c, r] = ch.key.split(',').map(Number); q.active[r][c] = ch.op === 'add' ? 1 : 0;
    if(ch.op === 'remove') for(const k of [`v:${c - 1},${r}`, `v:${c},${r}`, `h:${c},${r - 1}`, `h:${c},${r}`]) q.walls.delete(k);
    return q;
  }
  if(MU_EDGE.includes(ch.type)){ if(ch.op === 'remove') q.walls.delete(ch.key); else q.walls.set(ch.key, ch.value); return q; }
  if(ch.type === 'watchtower'){ if(ch.op === 'remove') q.watchtowers.delete(ch.key); else q.watchtowers.set(ch.key, ch.value); return q; }
  const m = q[MU_TILE_MAP[ch.type]];
  if(ch.op === 'remove'){ m.delete(ch.key); return q; }
  if(ch.type === 'compass'){
    const cur = Object.assign({ n: null, e: null, s: null, w: null }, ch.op === 'modify' ? m.get(ch.key) : null);
    cur[ch.dir] = ch.value; m.set(ch.key, cur); return q;
  }
  m.set(ch.key, ch.value); return q;
}
// a tiling, read for clue values
function muTiling(pieces){
  const pid = new Map(), size = [], shape = [];
  pieces.forEach((p, i) => { for(const [c, r] of p.cells) pid.set(c + ',' + r, i); size.push(p.cells.length); shape.push(canonicalShapeKey(p.cells)); });
  const sig = pieces.map(p => p.cells.map(([c, r]) => c + ',' + r).sort().join(';')).sort().join('|');
  return { pieces, pid, size, shape, sig };
}
// the value a clue must have for the tiling S to keep it (null: no value fits)
function muVal(type, key, S, pz, dir){
  if(MU_EDGE.includes(type)){
    const [c, r, c2, r2] = muEdgeTiles(key), a = S.pid.get(c + ',' + r), b = S.pid.get(c2 + ',' + r2);
    if(a === undefined || b === undefined) return null;
    if(type === 'link') return a === b ? 'link' : null;
    if(a === b) return null;
    if(type === 'wall') return 'wall';
    if(type === 'delta') return S.shape[a] !== S.shape[b] ? 'delta' : null;
    if(type === 'gemini') return S.shape[a] === S.shape[b] ? 'gemini' : null;
    if(type === 'ineq') return S.size[a] < S.size[b] ? 'lt' : S.size[a] > S.size[b] ? 'gt' : null;
    const d = Math.abs(S.size[a] - S.size[b]); return d <= 9 ? 'diff' + d : null;
  }
  if(type === 'watchtower'){
    const [x, y] = key.split(',').map(Number), set = new Set();
    for(const [c, r] of [[x - 1, y - 1], [x, y - 1], [x - 1, y], [x, y]]){ const p = S.pid.get(c + ',' + r); if(p !== undefined) set.add(p); }
    return set.size || null;
  }
  const p = S.pid.get(key); if(p === undefined) return null;
  const [c, r] = key.split(',').map(Number);
  if(type === 'area') return S.size[p];
  if(type === 'polyomino'){ const cells = normalizeCells(S.pieces[p].cells.map(q => q.slice())); return { cells, canonicalKey: S.shape[p] }; }
  if(type === 'compass'){
    let n = 0; for(const [x, y] of S.pieces[p].cells) if(dir === 'n' ? y < r : dir === 's' ? y > r : dir === 'e' ? x > c : x < c) n++;
    return n;
  }
  if(type === 'palisade'){
    const s = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dc, dr]) => S.pid.get((c + dc) + ',' + (r + dr)) !== p ? 1 : 0), n = s[0] + s[1] + s[2] + s[3];
    return n === 2 ? (s[0] + s[2] === 1 ? '2c' : '2s') : String(n);
  }
  return null;                                                         // roses: one rose never fits a tiling it is added to
}
function muSame(type, a, b){
  if(a === null || b === null) return a === b;
  if(type === 'polyomino') return a.canonicalKey === b.canonicalKey;
  return a === b;
}
function muFmt(type, v){ return type === 'polyomino' ? (v && v.cells ? v.cells.length + '-tile' : '') : v == null ? '-' : String(v); }
// how big a modify is (ties between results: smaller first)
function muMag(ch){
  if(ch.op !== 'modify') return 0;
  const num = v => typeof v === 'number' ? v : (typeof v === 'string' && /^diff\d+$/.test(v)) ? +v.slice(4) : (typeof v === 'string' && /^\d$/.test(v)) ? +v : null;
  if(ch.type === 'polyomino') return 1 + Math.abs(((ch.value && ch.value.cells) || []).length - ((ch.old && ch.old.cells) || []).length);
  if(ch.old == null || ch.value == null) return 1;
  const a = num(ch.old), b = num(ch.value); return a !== null && b !== null ? Math.max(1, Math.abs(a - b)) : 1;
}
// does the tiling S satisfy every rule of pz (the full rule check: every edge pinned)
function muValid(pz, job, S){
  let ctx; try { ctx = buildSolverContext(pz, job.bank, job.rules, job.hints, job.ban); } catch(e){ return false; }
  const W = new Set(), links = [];
  for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
    if(!muAct(pz, c, r)) continue;
    const a = S.pid.get(c + ',' + r); if(a === undefined) return false;
    for(const [c2, r2, key] of [[c + 1, r, `v:${c},${r}`], [c, r + 1, `h:${c},${r}`]]){
      if(!muAct(pz, c2, r2)) continue;
      const b = S.pid.get(c2 + ',' + r2); if(b === undefined) return false;
      if(a !== b) W.add(key); else links.push([c, r, c2, r2]);
    }
  }
  for(const ev of solvePuzzle(pz.w, pz.h, ctx, muSpecial(pz.walls), 0, { extraWalls: W, links })) if(ev.type === 'solution') return true;
  return false;
}
function muSig(changes){
  return changes.map(ch => [ch.op, ch.type, ch.key, ch.dir || '', ch.type === 'polyomino' && ch.value ? ch.value.canonicalKey : String(ch.value)].join(':')).sort().join(' ');
}
function muDescribe(ch){
  const where = ch.type === 'border' || MU_EDGE.includes(ch.type) || ch.type === 'watchtower' ? ch.key : ch.key;
  if(ch.op === 'add') return `add ${ch.type}${ch.dir ? ' ' + ch.dir : ''} ${muFmt(ch.type, ch.value)} at ${where}`;
  if(ch.op === 'remove') return `remove ${ch.type} at ${where}`;
  return `modify ${ch.type}${ch.dir ? ' ' + ch.dir : ''} at ${where}: ${muFmt(ch.type, ch.old)} to ${muFmt(ch.type, ch.value)}`;
}
function* makeUnique(job, given, run){
  const set = { types: MU_TYPES.slice(), add: true, remove: true, modify: true, maxCost: 5, evalMs: 10000, rootMs: 600000, width: 6, branch: 3, pool: 24, maxEvals: 400 };
  for(const [k, v] of Object.entries(given || {})) if(v !== undefined && v !== null) set[k] = v;
  const stop = () => !!(run && run.shouldStop && run.shouldStop());
  const T0 = nowMs(), allow = new Set(set.types), maxCost = Math.max(1, Math.min(10, set.maxCost | 0));
  let evals = 0, stopped = false, why = 'done';
  const found = [], seen = new Set(), tried = new Set();
  let knownRef = null, consensus = null;                              // v165: the known solutions; how often each inner edge joins in them
  const agreeOf = sol => {                                            // v165: mean share of known solutions that agree with sol, edge by edge
    if(!knownRef || !knownRef.size) return 0;
    if(!consensus || consensus.n !== knownRef.size){
      const joins = new Map(), seenE = new Map();
      for(const S of knownRef.values()) for(const [k, a] of S.pid){ const [c, r] = k.split(',').map(Number);
        for(const k2 of [(c + 1) + ',' + r, c + ',' + (r + 1)]){ const b = S.pid.get(k2); if(b === undefined) continue; const e = k + '|' + k2;
          seenE.set(e, (seenE.get(e) || 0) + 1); if(a === b) joins.set(e, (joins.get(e) || 0) + 1); } }
      const frac = new Map(); for(const [e, n] of seenE) frac.set(e, (joins.get(e) || 0) / n);
      consensus = { n: knownRef.size, frac };
    }
    const X = sol.pid ? sol : muTiling(sol); let s = 0, n = 0;
    for(const [k, a] of X.pid){ const [c, r] = k.split(',').map(Number);
      for(const k2 of [(c + 1) + ',' + r, c + ',' + (r + 1)]){ const b = X.pid.get(k2); if(b === undefined) continue; const f = consensus.frac.get(k + '|' + k2); if(f === undefined) continue;
        s += a === b ? f : 1 - f; n++; } }
    return n ? s / n : 0;
  };
  const base = muClone(job.puzzle), sopts = Object.assign({}, job.opts || {});
  const progress = (phase, level) => ({ type: 'mu-progress', phase, level, evals, found: found.length, best: found.length ? Math.min(...found.map(f => f.cost)) : null, ms: nowMs() - T0 });
  // solve pz for up to max solutions; { sols, timeout, ms }
  let evalLim = set.evalMs;                                           // per version: at least evalMs, 3 times the puzzle's own time
  function* solve(pz, max, lim){
    const t0 = nowMs(); if(lim === undefined) lim = evalLim; const sols = []; let timeout = false;
    let ctx; try { ctx = buildSolverContext(pz, job.bank, job.rules, job.hints, job.ban); } catch(e){ return { sols, timeout: true, ms: 0 }; }
    const gen = deduceSolve(pz.w, pz.h, ctx, muSpecial(pz.walls), Object.assign({}, sopts, { stopAtTwo: max <= 2, stopScan: () => stop() }));
    try {
      for(const ev of gen){
        if(ev.type === 'solution'){ sols.push(ev.pieces); if(sols.length >= max) break; }
        else if(ev.type === 'budget-exceeded'){ timeout = true; break; }
        if(nowMs() - t0 > lim || stop()){ timeout = true; break; }
        yield null;
      }
    } finally { try { gen.return(); } catch(e){} }
    evals++;
    return { sols, timeout, ms: nowMs() - t0 };
  }
  const counts = changes => { let a = 0, r = 0, m = 0, mag = 0; for(const ch of changes){ if(ch.op === 'add') a++; else if(ch.op === 'remove') r++; else { m++; mag += muMag(ch); } } return { adds: a, removes: r, modifies: m, mag }; };
  const record = (pz, changes, res) => {
    const s = muSig(changes); if(seen.has(s)) return; seen.add(s);
    const cost = changes.length;
    found.push(Object.assign({ puzzle: pz, changes, cost, ms: res.ms, solution: res.sols[0], order: found.length, text: changes.map(muDescribe) }, counts(changes)));
  };
  const out = done => {
    for(const f of found) f.agree = Math.round(1000 * agreeOf(f.solution)) / 1000;   // v165: against every solution known at the end
    const key = f => [f.cost, f.adds, f.removes, f.mag, -f.agree, f.order];
    const cmp = (a, b) => { const x = key(a), y = key(b); for(let i = 0; i < x.length; i++) if(x[i] !== y[i]) return x[i] - y[i]; return 0; };
    const least = found.slice().sort(cmp)[0] || null;
    const fastest = found.slice().sort((a, b) => a.ms - b.ms || cmp(a, b))[0] || null;
    const slowest = found.slice().sort((a, b) => b.ms - a.ms || cmp(a, b))[0] || null;
    return { type: 'mu-done', why: done, least, fastest, slowest, found: found.length, evals, ms: nowMs() - T0, list: found.map(f => ({ cost: f.cost, agree: f.agree, adds: f.adds, removes: f.removes, mag: f.mag, ms: f.ms, order: f.order })) };
  };
  // 0. the puzzle itself
  yield progress('start', 0);
  const r0 = yield* solve(base, 2, set.rootMs);
  evalLim = Math.max(set.evalMs, 3 * r0.ms);
  if(r0.timeout && r0.sols.length < 2){ yield out(stop() ? 'stopped' : 'slow'); return; }
  if(r0.sols.length === 0){ yield out('impossible'); return; }
  if(r0.sols.length === 1){ yield out('unique'); return; }
  const pool0 = r0.sols.map(muTiling);
  {                                                                   // a few more rivals from the exact search, briefly
    const sg = new Set(pool0.map(S => S.sig)), t1 = nowMs();
    try {
      const ctx = buildSolverContext(base, job.bank, job.rules, job.hints, job.ban);
      for(const ev of solvePuzzle(base.w, base.h, ctx, muSpecial(base.walls), 0, { deadline: nowMs() + Math.min(10000, evalLim) })){
        if(ev.type === 'solution'){ const S = muTiling(ev.pieces); if(!sg.has(S.sig)){ sg.add(S.sig); pool0.push(S); } if(pool0.length >= set.pool) break; }
        else if(ev.type === 'timeout' || ev.type === 'budget-exceeded') break;
        if(nowMs() - t1 > 10000 || stop()) break;
        yield null;
      }
    } catch(e){}
  }
  // v164: the most central known solution first (it shares the most edges with the others): the best guess of the author's own
  if(pool0.length > 2){
    const agree = (A, B) => { let n = 0; for(const [k, a] of A.pid){ const [c, r] = k.split(',').map(Number);
      for(const k2 of [(c + 1) + ',' + r, c + ',' + (r + 1)]){ const a2 = A.pid.get(k2); if(a2 === undefined) continue; if((a2 === a) === (B.pid.get(k2) === B.pid.get(k))) n++; } } return n; };
    const score = pool0.map(A => pool0.reduce((s, B) => s + (A === B ? 0 : agree(A, B)), 0));
    const order = pool0.map((_, i) => i).sort((i, j) => score[j] - score[i] || i - j), sorted = order.map(i => pool0[i]);
    pool0.length = 0; for(const S of sorted) pool0.push(S);
  }
  const clues0 = muClues(base);
  // the tiles / edges where the known solutions differ (exploratory changes are tried there first)
  const diffTiles = new Set();
  for(let i = 1; i < pool0.length; i++) for(const [k, p] of pool0[0].pid){ const q = pool0[i].pid.get(k);
    for(const [dc, dr] of [[1, 0], [0, 1]]){ const [c, r] = k.split(',').map(Number), k2 = (c + dc) + ',' + (r + dr); if(!pool0[0].pid.has(k2)) continue;
      if((pool0[0].pid.get(k2) === p) !== (pool0[i].pid.get(k2) === q)){ diffTiles.add(k); diffTiles.add(k2); } } }
  const near = key => { const parts = key.replace(/^[vh]:/, '').split(',').map(Number); let best = 99; for(const k of diffTiles){ const [c, r] = k.split(',').map(Number); best = Math.min(best, Math.abs(c - parts[0]) + Math.abs(r - parts[1])); } return best; };
  // candidates that keep T and rule out known rivals
  function keepCands(pz, T, rivals){
    const cands = [];
    const consider = (ch, valAt) => {
      const vT = valAt(T); if(vT === null || vT === undefined) return;
      ch.value = vT; let kills = 0;
      for(const S of rivals) if(!muSame(ch.type, valAt(S), vT)) kills++;
      if(kills) cands.push({ ch, kills });
    };
    const edgeKeys = [];
    for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
      if(muAct(pz, c + 1, r) && muAct(pz, c, r)) edgeKeys.push(`v:${c},${r}`);
      if(muAct(pz, c, r + 1) && muAct(pz, c, r)) edgeKeys.push(`h:${c},${r}`);
    }
    if(set.add){
      for(const key of edgeKeys){
        const cur = pz.walls.get(key);
        if(cur !== undefined && cur !== 'wall') continue;
        for(const type of MU_EDGE){
          if(!allow.has(type)) continue;
          if(cur === 'wall' && (type === 'wall' || type === 'link')) continue;
          consider({ op: 'add', type, key, old: cur === 'wall' ? 'wall' : undefined }, S => muVal(type, key, S, pz));
        }
      }
      for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
        const key = c + ',' + r; if(!muAct(pz, c, r) || muTileClue(pz, key)) continue;
        for(const type of ['area', 'polyomino', 'palisade']) if(allow.has(type)) consider({ op: 'add', type, key }, S => muVal(type, key, S, pz));
        if(allow.has('compass')) for(const d of MU_DIRS) consider({ op: 'add', type: 'compass', key, dir: d }, S => muVal('compass', key, S, pz, d));
      }
      if(allow.has('watchtower')) for(let y = 1; y < pz.h; y++) for(let x = 1; x < pz.w; x++){
        const key = x + ',' + y; if(pz.watchtowers.has(key)) continue;
        let n = 0; for(const [c, r] of [[x - 1, y - 1], [x, y - 1], [x - 1, y], [x, y]]) if(muAct(pz, c, r)) n++;
        if(n >= 2) consider({ op: 'add', type: 'watchtower', key }, S => muVal('watchtower', key, S, pz));
      }
    }
    if(set.modify && allow.has('compass')) pz.compasses.forEach((cp, key) => {
      for(const d of MU_DIRS) if(cp[d] == null) consider({ op: 'modify', type: 'compass', key, dir: d, old: null }, S => muVal('compass', key, S, pz, d));
    });
    return cands;
  }
  // pick up to n candidates: most rivals ruled out first, then different kinds / places, then near the differences
  function pick(cands, n, salt, ok){                                  // ok: the change keeps the target a solution (checked lazily)
    const sorted = cands.map((x, i) => ({ x, i, d: near(x.ch.key), h: ((i * 2654435761 + salt * 40503) >>> 0) % 997 }))
      .sort((a, b) => b.x.kills - a.x.kills || a.d - b.d || a.h - b.h).map(o => o.x);
    const outp = [], usedType = new Map(), bad = new Set(); let checks = 0;
    for(const pass of [0, 1]) for(const c of sorted){
      if(outp.length >= n) break;
      if(outp.includes(c) || bad.has(c)) continue;
      if(pass === 0 && (usedType.get(c.ch.type) || 0) >= 1) continue;
      if(ok){ if(checks >= 60) break; checks++; if(!ok(c)){ bad.add(c); continue; } }   // e.g. Solitude: no second clue in a piece
      outp.push(c); usedType.set(c.ch.type, (usedType.get(c.ch.type) || 0) + 1);
    }
    return outp;
  }
  // exploratory first changes: modifies of single-valued clues, puzzle borders (solved for real)
  function exploreCands(pz){
    const outp = [];
    if(set.modify) for(const cl of clues0){
      if(!allow.has(cl.type)) continue;
      const v = cl.value, vals = [];
      if(cl.type === 'area'){ if(v > 1) vals.push(v - 1); vals.push(v + 1); }
      else if(cl.type === 'diff'){ const d = +v.slice(4); if(d > 0) vals.push('diff' + (d - 1)); if(d < 9) vals.push('diff' + (d + 1)); }
      else if(cl.type === 'ineq') vals.push(v === 'lt' ? 'gt' : 'lt');
      else if(cl.type === 'palisade') for(const k of ['0', '1', '2c', '2s', '3', '4']) if(k !== v) vals.push(k);
      else if(cl.type === 'watchtower'){ if(v > 1) vals.push(v - 1); if(v < 4) vals.push(v + 1); }
      else if(cl.type === 'rose') for(let t = 1; t <= 5; t++) if(t !== v) vals.push(t);
      else if(cl.type === 'compass') for(const d of MU_DIRS){ if(v[d] != null){ if(v[d] > 0) outp.push({ op: 'modify', type: 'compass', key: cl.key, dir: d, old: v[d], value: v[d] - 1 }); outp.push({ op: 'modify', type: 'compass', key: cl.key, dir: d, old: v[d], value: v[d] + 1 }); } }
      else if(cl.type === 'polyomino'){ const seenK = new Set([v.canonicalKey]); for(const S of pool0){ const w = muVal('polyomino', cl.key, S, pz); if(w && !seenK.has(w.canonicalKey)){ seenK.add(w.canonicalKey); vals.push(w); } } }
      for(const val of vals) outp.push({ op: 'modify', type: cl.type, key: cl.key, old: v, value: val });
    }
    if(allow.has('border')){
      for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
        const key = c + ',' + r, on = muAct(pz, c, r);
        const nb = [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].map(([x, y]) => muAct(pz, x, y));
        if(on && set.remove && !muTileClue(pz, key) && nb.some(b => !b)) outp.push({ op: 'remove', type: 'border', key });
        if(!on && set.add && nb.some(b => b)) outp.push({ op: 'add', type: 'border', key });
      }
    }
    const lim = Math.max(6, set.width * 2);
    const roseAdds = [];                                               // v165: a rose add changes the solutions (one more piece)
    if(set.add && allow.has('rose') && pz.roses.size){
      const cnt = new Map(); pz.roses.forEach(t => cnt.set(t, (cnt.get(t) || 0) + 1));
      const most = Math.max(...cnt.values());
      for(const [t, n] of cnt){
        if(cnt.size > 1 && n >= most) continue;                        // equal counts: one more of a type makes it impossible
        const mine = [...pz.roses].filter(([, u]) => u === t).map(([k]) => k.split(',').map(Number));
        for(let r = 0; r < pz.h; r++) for(let c = 0; c < pz.w; c++){
          const key = c + ',' + r; if(!muAct(pz, c, r) || muTileClue(pz, key)) continue;
          const far = Math.min(...mine.map(([x, y]) => Math.abs(x - c) + Math.abs(y - r)));
          roseAdds.push({ ch: { op: 'add', type: 'rose', key, value: t }, d: near(key), far });
        }
      }
      roseAdds.sort((a, b) => a.d - b.d || b.far - a.far);
    }
    return outp.map((ch, i) => ({ ch, d: near(ch.key), i })).sort((a, b) => a.d - b.d || a.i - b.i).slice(0, lim).map(o => o.ch)
      .concat(roseAdds.slice(0, lim).map(o => o.ch));
  }
  // 1. levels
  let level = [];                                                     // states { pz, changes, T, rivals }
  const known = new Map(pool0.map(S => [S.sig, S]));                  // v164: the puzzle's known solutions (more come from level 1)
  knownRef = known;
  for(let i = 0; i < pool0.length; i++) level.push({ pz: base, changes: [], T: pool0[i], rivals: pool0.filter((_, j) => j !== i) });
  for(let cost = 1; cost <= maxCost && !stopped; cost++){
    const next = [];
    yield progress('search', cost);
    const tryChild = function*(st, ch, keepT){
      const changes = st.changes.concat([ch]), s = muSig(changes);
      if(tried.has(s)) return; tried.add(s);
      if(evals >= set.maxEvals || stop()){ stopped = true; return; }
      const pz = muApply(st.pz, ch);
      if(keepT && !muValid(pz, job, st.T)) return;                     // the target must stay a solution
      const res = yield* solve(pz, 2);
      yield progress('search', cost);
      if(res.timeout) return;
      if(res.sols.length === 1){ record(pz, changes, res); return; }
      if(res.sols.length === 0) return;
      const tl = res.sols.map(muTiling);
      if(cost === 1 && keepT) for(const S of tl) if(!known.has(S.sig) && known.size < 64) known.set(S.sig, S);   // v164
      const T = keepT ? st.T : tl[0];
      const rivals = (keepT ? st.rivals.filter(S => muValid(pz, job, S)) : []).concat(tl.filter(S => S.sig !== T.sig));
      const uniq = []; const sg = new Set([T.sig]); for(const S of rivals) if(!sg.has(S.sig)){ sg.add(S.sig); uniq.push(S); }
      next.push({ pz, changes, T, rivals: uniq, kills: uniq.length });
    };
    let salt = 0, round = level;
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
    // keep the states with the fewest known rivals (closest to unique), different change sets
    next.sort((a, b) => a.kills - b.kills);
    level = next.slice(0, set.width);
    if(!level.length) break;
  }
  // 2. removes: from the unique versions, remove clues one by one while the puzzle stays unique (harder versions)
  if(set.remove && !stopped){
    const starts = found.slice().sort((a, b) => a.cost - b.cost).slice(0, 4);
    for(const f of starts){
      let pz = f.puzzle, changes = f.changes, solution = f.solution;
      const own = new Set(changes.map(ch => ch.key));
      const cands = muClues(base).filter(cl => allow.has(cl.type) && !own.has(cl.key));
      for(let i = 0; i < cands.length && changes.length < maxCost && !stopped; i++){
        const cl = cands[(i * 7 + f.order) % cands.length];
        const ch = { op: 'remove', type: cl.type, key: cl.key, old: cl.value };
        const ch2 = changes.concat([ch]), s = muSig(ch2); if(tried.has(s)) continue; tried.add(s);
        if(evals >= set.maxEvals || stop()){ stopped = true; break; }
        const pz2 = muApply(pz, ch);
        const res = yield* solve(pz2, 2);
        yield progress('remove', ch2.length);
        if(!res.timeout && res.sols.length === 1){ record(pz2, ch2, res); pz = pz2; changes = ch2; solution = res.sols[0]; }
        if(i >= 12) break;
      }
    }
  }
  if(stopped) why = stop() ? 'stopped' : 'budget';
  yield out(why);
}
if(typeof module !== 'undefined'){
  module.exports = { makeUnique, muApply, muValid, muTiling, muClues, muVal, muSpecial, muDescribe, MU_TYPES, satNew, satMatchCases, RULE_FAMILY, normalizeCells, cellsKey, TRANSFORMS, shapeOrientations, canonicalShapeKey, enumerateConnectedSubsetsContaining, enumerateConnectedSubsetsFrom, shortestPathBetween, buildSolverContext, banInfoFor, containsShapeSet, candidatesForCell, solvePuzzle, deduceSolve, enumerateLinkedRegions, deriveContext, isRectangular, enumerateRectanglesContaining };
}


