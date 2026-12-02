#!/usr/bin/env python3
"""Page V1.0.65 -> V1.0.66: core v145 (see patch_core145.py) and the author's answers to the last 21 cards of the rewrite list.

1. Texts (rewrites_V1.0.66.json, his wording; typos_V1.0.66.json): Match closed-in area and Mismatch shapes reasons, the counting
   line under a step ("link(s)", "already same piece"), the contradiction reason, Heterogeneous placements ("Tried every placement"
   and the general placement text, as he asked), and "Checked by contradiction of the other way" for steps proved by trying the
   other value.
2. Gemini / Delta placements: four texts (wall / link across a Gemini wall, wall / link across a Delta wall), made from his Gemini
   link text as he asked; the solver names the step for the wall (core v145, delta-place). Heterogeneous "never three walls at a
   corner" goes with its logic (core v145). The Solitude count reason goes (split into his pair / grow texts in the core).
3. The slow-search notice: a full stop for the dash (his request).
4. Holding L places links like a wall drag (his report: it flickered): the first L decides add or remove, every wall spot the pointer
   passes while L is held gets that (only empty spots, or only links when removing; the first spot is toggled as before), key repeat no longer toggles. Puzzle links (custom rule) and solve-mark links alike.
5. The time line: a final stage that starts with no open edge left (every edge decided edge by edge, the exact search only reads
   the tiling back) is not counted as a final search (his report: "0.02s being the final search" when none ran).
Usage: python3 patch_ui_V1.0.66.py glimmith_solver_V1.0.65.html glimmith_solver_V1.0.66.html --reference dev/reference/solver-core.v145.js"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core145 import patch as core_patch

here = os.path.dirname(os.path.abspath(__file__))
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

# 1. texts by position (on the V1.0.65 page, before anything moves)
R = json.load(open(os.path.join(here, 'rewrites_V1.0.66.json'), encoding='utf8'))
for r in sorted(R, key=lambda r: -r['start']):
    if src[r['start']:r['end']] != r['old']: raise SystemExit(f"{r['id']}: the page has changed at {r['start']}")
    src = src[:r['start']] + r['new'] + src[r['end']:]

# core v145
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v145 = v144 + delta-place"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v145 (V1.0.66) = v144 + delta-place")
src = src[:a] + core + src[b:]

# 2. step entries
def line_of(prefix, what):
    ls = [l for l in src.split('\n') if l.startswith(prefix)]
    if len(ls) != 1: raise SystemExit(f'{what}: {len(ls)} lines')
    return ls[0]
GEM = "The solver just blindly tried all placements for the piece across that Gemini wall, all of them need this "
gp = line_of('    "gemini-place": [', 'gemini-place')
src = src.replace(gp, '    "gemini-place": ' + json.dumps(["Tried every placement", None, GEM + "wall.", GEM + "link."]) + ',\n'
                  + '    "delta-place": ' + json.dumps(["Tried every placement", None, GEM.replace('Gemini', 'Delta') + "wall.", GEM.replace('Gemini', 'Delta') + "link."]) + ',', 1)
src = src.replace(line_of('  STEP_INFO["hetero-corner"] = [', 'hetero-corner') + '\n', '', 1)

# 3. the slow-search notice
rep("s — this might take longer than expected.", "s. This might take longer than expected.", 'slow notice')

# 4. holding L: a link drag
rep("  let ctrlHeld = false, wallDragOrient = null;",
    "  let ctrlHeld = false, wallDragOrient = null;\n"
    "  let linkPaint = null;                                 // V1.0.66: while L is held { marks: solve marks or the puzzle, value: 'link' | null (remove) }", 'state')
rep("""      if(paintingMarks){                                                 // V1.0.52
        if(hit && hit.type === 'wall'){""",
    """      if(linkPaint){                                                     // V1.0.66: L held: every wall spot passed gets the same
        if(hit && hit.type === 'wall'){ wallDragOrient = hit.orient; if(applyLinkPaint(`${hit.orient}:${hit.c},${hit.r}`)) renderPuzzle(); }
        return;
      }
      if(paintingMarks){                                                 // V1.0.52
        if(hit && hit.type === 'wall'){""", 'pointermove')
rep("""          if(key === 'l'){
            if(!markSpotOk(wallKey)){ showToast(puzzle.walls.has(wallKey) ? `This is already a wall/link in the puzzle` : `No solve mark exists in tiles, only on wall spots`); return; }
            if(solveMarks.get(wallKey) === 'link') solveMarks.delete(wallKey); else solveMarks.set(wallKey, 'link');
          } else solveMarks.delete(wallKey);""",
    """          if(key === 'l'){
            if(e.repeat || linkPaint) return;                            // V1.0.66: held, the drag goes on (no toggling)
            if(!markSpotOk(wallKey)){ showToast(puzzle.walls.has(wallKey) ? `This is already a wall/link in the puzzle` : `No solve mark exists in tiles, only on wall spots`); return; }
            linkPaint = { marks: true, value: solveMarks.get(wallKey) === 'link' ? null : 'link' }; wallDragOrient = orient;
            if(linkPaint.value) solveMarks.set(wallKey, 'link'); else solveMarks.delete(wallKey);   // the first spot: as before (replaces a wall mark)
          } else solveMarks.delete(wallKey);""", 'marks L')
rep("""          e.preventDefault(); toggle('link'); return;""",
    """          e.preventDefault();
          if(e.repeat || linkPaint) return;                              // V1.0.66: held, the drag goes on (no toggling)
          linkPaint = { marks: false, value: puzzle.walls.get(wallKey) === 'link' ? null : 'link' }; wallDragOrient = orient;
          toggle('link'); return;                                        // the first spot: as before (replaces a Delta, a Gemini...)""", 'puzzle L')
rep("    window.addEventListener('keyup', e => { if(e.key === 'Control'){ ctrlHeld = false; updatePocket(); } });",
    """    window.addEventListener('keyup', e => { if(e.key === 'Control'){ ctrlHeld = false; updatePocket(); }
      if(linkPaint && e.key.toLowerCase() === 'l'){ linkPaint = null; wallDragOrient = null; scheduleSave(); } });   // V1.0.66: the link drag ends
    window.addEventListener('blur', () => { if(linkPaint){ linkPaint = null; wallDragOrient = null; scheduleSave(); } });
    // V1.0.66: one wall spot of a link drag: add a link where there is nothing yet, or remove a link (never touches walls or marks of
    // another kind, like the wall drag); true = something changed
    function applyLinkPaint(key){
      if(linkPaint.marks){
        if(linkPaint.value === null){ if(solveMarks.get(key) !== 'link') return false; solveMarks.delete(key); return true; }
        if(solveMarks.has(key) || !markSpotOk(key)) return false;
        solveMarks.set(key, 'link'); return true;
      }
      if(linkPaint.value === null){ if(puzzle.walls.get(key) !== 'link') return false; puzzle.walls.delete(key); return true; }
      if(puzzle.walls.has(key)) return false;
      puzzle.walls.set(key, 'link'); return true;
    }""", 'keyup')

# 5. no final search when nothing is left open
rep("""          case 'stage':
            stage = 'final'; finalStart = performance.now(); scanMs = finalStart - startTime;
            dedSetProbe(null);""",
    """          case 'stage':
            dedSetProbe(null);
            if(value.counts && value.counts.open === 0) break;               // V1.0.66: every edge decided: the exact search only reads the tiling back
            stage = 'final'; finalStart = performance.now(); scanMs = finalStart - startTime;""", 'final stage')

open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
