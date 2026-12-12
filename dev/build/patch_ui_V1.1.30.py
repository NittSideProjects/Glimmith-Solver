#!/usr/bin/env python3
"""Page V1.1.29 -> V1.1.30 (core v168, unchanged): solve links by dragging over the tiles (the author, 12 Dec 2026: "when placing
link solve marks, lets allow holding left click on a grid space (not a wall space) to work for dragging and placing solve links. and
holding right click would do the same but delete solve links").
In Solve marks mode, a press on a tile (not a wall spot) starts a drag: each time the pointer goes from a tile to the next one, the
wall spot between them gets a link mark (left button), or loses its link mark (right button). Like the L drag, it never replaces a
wall mark or a puzzle wall, and the right button only takes off links. A jump over several tiles (a fast move) marks the tiles on
the way; an inactive tile breaks the chain. The context menu is off on the grid in Solve marks mode. One new hint line (rewrite list).
Usage: python3 patch_ui_V1.1.30.py glimmith_solver_V1.1.29.html glimmith_solver_V1.1.30.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

i = src.index('      <div class="stats solve-hint" id="solveHint" hidden>'); j = src.index('</div>', i) + len('</div>')
rep(src[i:j], src[i:j] + '\n      <div class="stats solve-hint" id="solveHint2" hidden>Hold the left button on a tile and drag across the tiles to put links between them. Hold the right button to take links off the same way.</div>', 'hint')
rep("      document.getElementById('solveHint').hidden = !solveMode;\n",
    "      document.getElementById('solveHint').hidden = !solveMode;\n      document.getElementById('solveHint2').hidden = !solveMode;                     // V1.1.30\n", 'hint toggle')
rep("""      if(solveMode){                                                     // V1.0.52: solve marks only; the puzzle itself is not edited
        if(hit.type !== 'wall') return;
""", """      if(solveMode){                                                     // V1.0.52: solve marks only; the puzzle itself is not edited
        if(hit.type !== 'wall'){                                         // V1.1.30: a drag over the tiles puts links (left button) or takes them off (right)
          if(e.button !== 0 && e.button !== 2) return;
          cellLinkPaint = { value: e.button === 2 ? null : 'link', c: puzzle.active[hit.r][hit.c] ? hit.c : null, r: hit.r };
          return;
        }
""", 'down')
rep("""      if(linkPaint){                                                     // V1.0.66: L held: every wall spot passed gets the same
""", """      if(cellLinkPaint){ if(cellLinkStep(x, y)) renderPuzzle(); return; }    // V1.1.30
      if(linkPaint){                                                     // V1.0.66: L held: every wall spot passed gets the same
""", 'move')
rep("""      if(paintingMarks){ paintingMarks = false; wallDragOrient = null; scheduleSave(); }
      if(paintingShape)""", """      if(paintingMarks){ paintingMarks = false; wallDragOrient = null; scheduleSave(); }
      if(cellLinkPaint){ cellLinkPaint = null; scheduleSave(); }        // V1.1.30
      if(paintingShape)""", 'up')
rep("""    puzzleSvg.addEventListener('pointerleave', () => { puzzleGhost.setAttribute('display','none');""", """    puzzleSvg.addEventListener('contextmenu', e => { if(solveMode) e.preventDefault(); });   // V1.1.30: the right button drags links off
    puzzleSvg.addEventListener('pointerleave', () => { puzzleGhost.setAttribute('display','none');""", 'menu')
rep("""    window.addEventListener('blur', () => { if(linkPaint){ linkPaint = null; wallDragOrient = null; scheduleSave(); } });
""", """    window.addEventListener('blur', () => { if(linkPaint){ linkPaint = null; wallDragOrient = null; scheduleSave(); } });
    window.addEventListener('blur', () => { if(cellLinkPaint){ cellLinkPaint = null; scheduleSave(); } });     // V1.1.30
    // V1.1.30: the pointer is at (x, y) during a tile drag: a link mark (or none) on each wall spot between the last tile and this one,
    // through the tiles on the way after a fast move; true = something changed
    function cellLinkStep(x, y){
      const P = cellLinkPaint, cs = puzzleCellSize, c = Math.floor(x / cs), r = Math.floor(y / cs);
      if(c < 0 || r < 0 || c >= puzzle.w || r >= puzzle.h) return false;
      if(!puzzle.active[r][c]){ P.c = null; return false; }                  // an inactive tile breaks the chain
      if(P.c === null){ P.c = c; P.r = r; return false; }
      let changed = false;
      while(P.c !== c || P.r !== r){
        const dc = c - P.c, dr = r - P.r, alongC = Math.abs(dc) >= Math.abs(dr);
        const nc = alongC ? P.c + Math.sign(dc) : P.c, nr = alongC ? P.r : P.r + Math.sign(dr);
        if(!puzzle.active[nr][nc]){ P.c = c; P.r = r; break; }
        const key = alongC ? `v:${Math.min(nc, P.c)},${nr}` : `h:${nc},${Math.min(nr, P.r)}`;
        if(P.value === null){ if(solveMarks.get(key) === 'link'){ solveMarks.delete(key); changed = true; } }
        else if(!solveMarks.has(key) && markSpotOk(key)){ solveMarks.set(key, 'link'); changed = true; }
        P.c = nc; P.r = nr;
      }
      return changed;
    }
""", 'step')
rep("  let solveMarks = new Map(), solveMode = false, paintingMarks = false, markPaintValue = null;\n",
    "  let solveMarks = new Map(), solveMode = false, paintingMarks = false, markPaintValue = null;\n  let cellLinkPaint = null;                                           // V1.1.30: { value: 'link' | null, c, r } while a tile drag is on\n", 'var')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
