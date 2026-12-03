#!/usr/bin/env python3
"""Page V1.1.1 -> V1.1.2: the "this might take longer than expected ... contact nittneuk" note counts only the time spent in exhaustive
search, and shows after 30 s of it (the author: a solver steadily progressing edge by edge is not missing a logic step; one stuck in
exhaustive search may be).

Why it counted more: the page's Solve runs the default slice plan (a 2 s exhaustive slice, then the edge by edge scan, then the
exhaustive search). The core announces the final stage at the first exhaustive slice, so the page counted the whole scan after it as
final search time: in the note, the status line ("final exact solve" while the scan was running) and the closing "with ... being the
final search". Core v147 (patch_core147.py) announces each exhaustive search slice ({ type: 'search', on }); the page adds up the
time between on and off (and from a stage event with no slices after it: the final stage without the portfolio).
Usage: python3 patch_ui_V1.1.2.py glimmith_solver_V1.1.1.html glimmith_solver_V1.1.2.html --reference dev/reference/solver-core.v147.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core147 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

# core v147
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v147 = v146 + each"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v147 (V1.1.2) = v146 + each")
src = src[:a] + core + src[b:]

rep("""  const SLOW_NOTICE_MS = 15000;           // v36: after this long a note says it may take longer than expected; it never stops the search""",
    """  const SLOW_NOTICE_MS = 30000;           // v36: after this long a note says it may take longer than expected; it never stops the search (V1.1.2: 30 s of exhaustive search)""", 'notice ms')
rep("""  // v36: shown once the exhaustive search has run for SLOW_NOTICE_MS; hidden again when the run ends (or a new one starts: its time is small)""",
    """  // v36: shown once the exhaustive search has run for SLOW_NOTICE_MS (V1.1.2: its time only, not the edge by edge scan between its slices); hidden again when the run ends""", 'note comment')
rep("""    let stage = 'scan', outcome = null, finalStart = 0, scanMs = 0, lastPaint = performance.now();
""", """    let stage = 'scan', outcome = null, finalStart = 0, scanMs = 0, lastPaint = performance.now();
    // V1.1.2: the time in exhaustive search. The core announces the final stage at its first exhaustive slice, and the edge by edge scan
    // may run after it: core v147 announces each slice ('search' on / off); a stage event starts it too (the final stage without slices)
    let searching = false, searchFrom = 0, searchMs = 0;
    const searchStart = () => { if(!searching){ searching = true; searchFrom = performance.now(); } };
    const searchStop = () => { if(searching){ searching = false; searchMs += performance.now() - searchFrom; } };
    const searchNow = () => searchMs + (searching ? performance.now() - searchFrom : 0);
""", 'search vars')
rep("""          case 'testing':
            st.open = value.open; st.walls = value.walls; st.links = value.links;""",
    """          case 'testing':
            searchStop();                                                        // V1.1.2: the scan again
            st.open = value.open; st.walls = value.walls; st.links = value.links;""", 'testing')
rep("""            stage = 'final'; finalStart = performance.now(); scanMs = finalStart - startTime;
            break;""", """            stage = 'final'; finalStart = performance.now(); scanMs = finalStart - startTime;
            searchStart();
            break;""", 'stage')
rep("""          case 'progress': lastNodes = value.nodes; tracker.see(value); break;""",
    """          case 'progress': lastNodes = value.nodes; tracker.see(value); break;
          case 'search': if(value.on) searchStart(); else searchStop(); break;                 // V1.1.2: core v147""", 'search event')
rep("""      if(stage === 'scan'){
        const decided = st.total - st.open;""", """      if(stage === 'scan' || !searching){                                 // V1.1.2: the scan after the first exhaustive slice shows as the scan
        const decided = st.total - st.open;""", 'status branch')
rep("""        const fe = performance.now() - finalStart;
        const line = tracker.line(fe);""", """        const fe = searchNow();
        const line = tracker.line(fe);""", 'status time')
rep("""      updateSlowNote(stage === 'final' ? performance.now() - finalStart : 0);""",
    """      updateSlowNote(searchNow());""", 'note call')
rep("""    const finalMs = stage === 'final' ? totalMs - scanMs : 0;""",
    """    const finalMs = stage === 'final' ? searchNow() : 0;                 // V1.1.2: the time in exhaustive search only""", 'summary')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
