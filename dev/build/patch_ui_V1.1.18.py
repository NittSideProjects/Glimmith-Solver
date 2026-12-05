#!/usr/bin/env python3
"""Page V1.1.17 -> V1.1.18: core v157 (patch_core157.py): the asked edge. The author's idea (5 Dec 2026): once the solver is in the
exhaustive search, a tap on an open edge of the grid marks it in dotted green and asks the solver to look at that edge alone for
2 seconds (ASK_MS). The page runs it as a second, short job (its own worker) from the position the main run has reached, so the
exhaustive search goes on meanwhile. If the job proves the edge, it is a step "Checked at your request", and the main run starts again
from the position with that edge (out of the exhaustive search: the rules, probes and the edge by edge scan get another go). If not,
a short note says so and the search goes on. One edge at a time; a tap on a decided edge says it is decided.
New texts (on the rewrite list): the step "Checked at your request", the two notes, the hint at the end of the status line.
Usage: python3 patch_ui_V1.1.18.py glimmith_solver_V1.1.17.html glimmith_solver_V1.1.18.html --reference dev/reference/solver-core.v157.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core157 import patch as core_patch
src = open(sys.argv[1], encoding='utf8').read()
def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v157 = v156 + the asked edge"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v157 (V1.1.18) = v156 + the asked edge")
src = src[:a] + core + src[b:]

rep('''  const SLOW_NOTICE_MS = 30000;''', '''  const ASK_MS = 2000;                    // V1.1.18: how long the solver looks at an edge the user tapped during the exhaustive search
  const SLOW_NOTICE_MS = 30000;''', 'ASK_MS')
rep('''<g class="ded-probe-layer"></g>';''', '''<g class="ded-probe-layer"></g><g class="ded-focus"></g>';''', 'focus layer')
rep('''  function dedSetProbe(spot, assume){''', '''  function dedSetFocus(key){                          // V1.1.18: the edge the user asked the solver to look at (dotted green)
    const layer = dedSub('ded-focus'); if(!layer) return;
    layer.innerHTML = '';
    if(!key) return;
    const cs = puzzleCellSize, { orient, c, r } = dedSpotParts(key), geo = wallBarGeometry(cs, orient, c, r), t = Math.max(4, cs * 0.16);
    const el = dedRect(geo.x - 1, geo.y - 1, geo.width + 2, geo.height + 2, t / 2 + 1, { fill: 'rgba(46,170,90,.3)', stroke: '#2eaa5a', 'stroke-width': 2, 'stroke-dasharray': '3 2' });
    el.setAttribute('class', 'ded-probe ded-asked');
    layer.appendChild(el);
  }
  function dedSetProbe(spot, assume){''', 'dedSetFocus')
rep('''  async function runDeduce(){''', '''  let deduceAskEdge = null;                                   // V1.1.18: set while a deduce run can take a tapped edge
  async function runDeduce(){''', 'ask var')
rep('''    const src = solverSource({ w: puzzle.w, h: puzzle.h, puzzle: solverPuzzle(), bank: bankShapesData, rules: sizeRules, hints: limits.hints, ban: banShapesData(), special: collectSpecialEdges(), opts: {   // V1.0.51''',
    '''    const job = { w: puzzle.w, h: puzzle.h, puzzle: solverPuzzle(), bank: bankShapesData, rules: sizeRules, hints: limits.hints, ban: banShapesData(), special: collectSpecialEdges(), opts: {   // V1.0.51''', 'job')
rep('''    } }, { stopScan: () => solverCancelled || skipScanRequested });
    lastSolverThread = src.thread;''', '''    } };
    const pageOpts = { stopScan: () => solverCancelled || skipScanRequested };
    let src = solverSource(job, pageOpts);                          // V1.1.18: a new source when an asked edge restarts the run
    lastSolverThread = src.thread;''', 'src')
rep('''    const startTime = performance.now();
    setSolverStatus('Solver: preparing…');
''', '''    const startTime = performance.now();
    setSolverStatus('Solver: preparing…');
    // V1.1.18: the asked edge. In the exhaustive search a tap on an open edge starts a second, short job (core v157 opts.focusTest) from
    // the position reached (every decision and far link so far, as Show cases does); the main search goes on meanwhile. A value it
    // proves is a step "Checked at your request", and the main run starts again from the position with that edge.
    let ask = null, restarted = false;
    const preNow = () => {
      const pre = { preAssume: [], preJoin: [], preApart: [] };
      for(const e of stepTrace){
        if(e.type === 'deduce') pre.preAssume.push([e.spot.key, e.value]);
        else if(e.type === 'fact') (e.kind === 'join' ? pre.preJoin : pre.preApart).push([e.a[0], e.a[1], e.b[0], e.b[1]]);
      }
      return pre;
    };
    const askEnd = () => { if(ask){ try { ask.src.stop(); } catch(e){} ask = null; } dedSetFocus(null); };
    deduceAskEdge = key => {
      if(ask || stage !== 'final') return;
      if(!markSpotOk(key) || solveMarks.has(key)) return;
      if(dedDrawnKeys.has(key)){ showToast(`This edge is already decided`); return; }
      ask = { key, src: solverSource(Object.assign({}, job, { opts: Object.assign({}, job.opts, preNow(), { focusTest: { key, ms: ASK_MS } }) }), { stopScan: () => solverCancelled }) };
      dedSetFocus(key);
    };
''', 'ask machinery')
rep('''      if(skipScanRequested && !skipSent){ skipSent = true; src.skip(); }
''', '''      if(skipScanRequested && !skipSent){ skipSent = true; src.skip(); }
      if(ask){                                                            // V1.1.18: the asked edge's answer
        for(let nx; (nx = ask.src.next()) !== null; ){
          if(nx.done){ askEnd(); break; }
          const v = nx.value; if(!v || v.type !== 'focus') continue;
          const key = ask.key; askEnd();
          if(v.value == null){ showToast(`Nothing found on this edge in ${ASK_MS / 1000} seconds, the exhaustive search goes on`); break; }
          if(dedDrawnKeys.has(key)) break;                                // the main run decided it meanwhile
          const [o, cr] = key.split(':'), [c1, r1] = cr.split(',').map(Number);
          st.open--; if(v.value === 'wall') st.walls++; else st.links++;
          stepTrace.push({ type: 'deduce', spot: { key, c1, r1, c2: o === 'v' ? c1 + 1 : c1, r2: o === 'v' ? r1 : r1 + 1 }, value: v.value, source: 'search', rule: 'search', via: 'search', asked: true, why: '', cause: -1, pass: -1, open: st.open, walls: st.walls, links: st.links });
          dedDrawnKeys.add(key);
          if(v.value === 'wall') dedAddWall(key, true, false); else dedAddLink(key, true);
          src.stop(); solutions.length = 0; searchStop(); stage = 'scan'; restarted = true;          // out of the exhaustive search: the run starts again from here
          skipScanRequested = false; skipSent = false; document.getElementById('skipScanBtn').style.display = 'inline-block';
          puzzleSvg.style.pointerEvents = '';
          src = solverSource(Object.assign({}, job, { opts: Object.assign({}, job.opts, preNow()) }), pageOpts);
          break;
        }
      }
''', 'ask poll')
rep('''          case 'plan': st.total = value.spots; st.open = value.spots; break;''',
    '''          case 'plan': if(!restarted){ st.total = value.spots; st.open = value.spots; } break;''', 'plan')
rep('''          case 'shape':
            if(stepTrace) stepTrace.push(value);''', '''          case 'shape':
            if(restarted && dedShapeCells.has(value.cells.map(([c, r]) => `${c},${r}`).sort().join(';'))) break;      // V1.1.18: the restarted run lists the finished pieces again
            if(stepTrace) stepTrace.push(value);''', 'shape')
rep('''            stage = 'final'; finalStart = performance.now(); scanMs = finalStart - startTime;
            searchStart();''', '''            stage = 'final'; finalStart = performance.now(); scanMs = finalStart - startTime;
            searchStart();
            puzzleSvg.style.pointerEvents = 'auto';                       // V1.1.18: the grid takes taps (the asked edge)''', 'stage final')
rep('''${lastNodes.toLocaleString()} nodes explored · ${(fe / 1000).toFixed(1)}s`);''',
    '''${lastNodes.toLocaleString()} nodes explored · ${(fe / 1000).toFixed(1)}s · ${ask ? 'checking the green edge' : 'tap an edge to have the solver check it'}`);''', 'status hint')
rep('''    src.stop();
    const totalMs = performance.now() - startTime;''', '''    src.stop();
    askEnd(); deduceAskEdge = null; puzzleSvg.style.pointerEvents = '';      // V1.1.18
    const totalMs = performance.now() - startTime;''', 'end')
rep('''    puzzleSvg.addEventListener('pointerdown', e => {
      if(solverRunning) return;''', '''    puzzleSvg.addEventListener('pointerdown', e => {
      if(solverRunning){                                                 // V1.1.18: in the exhaustive search a tap on an edge asks the solver to look at it
        if(!deduceAskEdge) return;
        e.preventDefault();
        const p = toSvgPoint(puzzleSvg, e.clientX, e.clientY), hit = hitTestPuzzle(p.x, p.y);
        if(hit && hit.type === 'wall') deduceAskEdge(`${hit.orient}:${hit.c},${hit.r}`);
        return;
      }''', 'pointerdown')
rep('''      return { kicker: 'Checked by search', title,''', '''      if(st.trigger && st.trigger.asked) return { kicker: 'Checked at your request', title,          // V1.1.18
        text: `${concl} You asked the solver to look at this edge. It tried every way to go on with ${other} instead, and none of them works out.`, meta };
      return { kicker: 'Checked by search', title,''', 'step text')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
