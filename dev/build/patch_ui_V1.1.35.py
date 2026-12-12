#!/usr/bin/env python3
"""Page V1.1.34 -> V1.1.35 (UI only, core v171 unchanged): a cancelled run with more than two solutions shows them exactly as a run
that reached the 200 cap does (small cards, "Solution 1", "Solution 2", ...), the only difference being a "Show more" button under the
first two that shows all the others at once (the author, 12 Dec 2026: "show it the exact same way it would be shown if the count
reached 200, only difference is a 'show more' button under the first 2"). Replaces V1.1.34's large cards and 12-at-a-time button.
New texts for the rewrite list: the button and its tooltip (V1.1.34's two texts go).
Usage: python3 patch_ui_V1.1.35.py glimmith_solver_V1.1.34.html glimmith_solver_V1.1.35.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    if src.count(old) != 1: raise SystemExit(f'{what}: anchor found {src.count(old)} times')
    src = src.replace(old, new)

rep("""      solutions.slice(0,2).forEach((p,i) => addSolutionCard(p, `Partial result ${i+1}`, 420));
      if(solutions.length > 2) addMoreSolutionsButton(solutions, 2);        // V1.1.34: the others, 12 at a time
      return;""", """      if(solutions.length > 2){                                          // V1.1.35: as the 200 cap shows them, the others behind a button
        solutions.slice(0,2).forEach((p,i) => addSolutionCard(p, `Solution ${i+1}`, 220));
        addMoreSolutionsButton(solutions, 2);
        return;
      }
      solutions.forEach((p,i) => addSolutionCard(p, `Partial result ${i+1}`, 420));
      return;""", 'cancelled')
i = src.index("  // V1.1.34: a cancelled run's other solutions"); j = src.index("  }\n", src.index("    box.appendChild(b);\n", i)) + 4
rep(src[i:j], """  // V1.1.35: a cancelled run's other solutions, under the first two: one click shows them all, as the 200 cap does
  function addMoreSolutionsButton(solutions, from){
    const box = document.getElementById('solverResults');
    const row = document.createElement('div');
    row.className = 'more-solutions-row'; row.style.flexBasis = '100%';               // a line of its own, under the first two
    const b = document.createElement('button');
    b.classList.add('subtle', 'more-solutions-btn');
    b.title = 'Show the other solutions this run found before it was cancelled';
    b.textContent = `Show ${solutions.length - from} more`;
    b.addEventListener('click', () => {
      row.remove();
      for(let i = from; i < solutions.length; i++) addSolutionCard(solutions[i], `Solution ${i+1}`, 220);
    });
    row.appendChild(b); box.appendChild(row);
  }
""", 'button')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
