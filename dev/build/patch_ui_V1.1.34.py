#!/usr/bin/env python3
"""Page V1.1.33 -> V1.1.34 (UI only, core v171 unchanged): a cancelled run shows every solution it found, not just 2 (the author,
12 Dec 2026: "show all solutions found when cancelling, not just 2, with a show more button so you can scroll if you want").
The first two stay large as before; a "Show more" button after them adds the others, 12 at a time, as small cards (the size of the
"Find all solutions" view), until none is left. New texts for the rewrite list: the button and its tooltip.
Usage: python3 patch_ui_V1.1.34.py glimmith_solver_V1.1.33.html glimmith_solver_V1.1.34.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

rep("""      solutions.slice(0,2).forEach((p,i) => addSolutionCard(p, `Partial result ${i+1}`, 420));
      return;""", """      solutions.slice(0,2).forEach((p,i) => addSolutionCard(p, `Partial result ${i+1}`, 420));
      if(solutions.length > 2) addMoreSolutionsButton(solutions, 2);        // V1.1.34: the others, 12 at a time
      return;""", 'cancelled')
rep("""  function setSolverStatus(text){ document.getElementById('solverStatus').textContent = text; }
""", """  function setSolverStatus(text){ document.getElementById('solverStatus').textContent = text; }
  // V1.1.34: a cancelled run's other solutions, on request: each click adds the next 12 as small cards, the button stays after them
  const MORE_SOLUTIONS_STEP = 12;
  function addMoreSolutionsButton(solutions, from){
    const box = document.getElementById('solverResults');
    const b = document.createElement('button');
    b.classList.add('subtle', 'more-solutions-btn'); b.style.alignSelf = 'center';
    b.title = 'Show the next solutions this run found before it was cancelled';
    const label = () => { const left = solutions.length - from; b.textContent = `Show ${Math.min(MORE_SOLUTIONS_STEP, left)} more (${left} left)`; };
    label();
    b.addEventListener('click', () => {
      const to = Math.min(solutions.length, from + MORE_SOLUTIONS_STEP);
      for(let i = from; i < to; i++) addSolutionCard(solutions[i], `Partial result ${i+1}`, 220);
      from = to;
      if(from >= solutions.length){ b.remove(); return; }
      box.appendChild(b); label();                                       // after the cards just added
    });
    box.appendChild(b);
  }
""", 'button')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
