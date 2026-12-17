#!/usr/bin/env python3
"""Page V1.1.40 -> V1.1.41: the rule examples are taken out until a later update (the author, 17 Dec 2026: "let's remove the
examples idea and push it to a later update. Remove it in the current build as well as every text that was related to it in the
rewrite"). The game's DLC is out, and V1.2 comes first.
Removed from the page (all of it is in git history, last in glimmith_solver_V1.1.40.html, to bring back later; see TODO.md):
  * "Show example" in the step view, "Show all examples" in the rules footer, the example pop-up (RULE_EXAMPLES, EXAMPLE_ALIAS,
    exampleKey, renderExampleCase, exampleCard, openExamplePop, ...) and the CSS only they used; the tools that build them stay in
    dev/tools/examples/, the example review page stays as it is.
  * Their texts leave the rewrite list (the author's answers stay in the rewrite page's database).
"Show cases" stays: its pop-up keeps the id examplePop and the class example-pop it always had.
No solver change (core v175 as V1.1.40).
Usage: python3 patch_ui_V1.1.41.py glimmith_solver_V1.1.40.html glimmith_solver_V1.1.41.html"""
import sys

src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

def cut(start, end, what):
    """remove from `start` (included) up to `end` (kept)"""
    global src
    if src.count(start) != 1: raise SystemExit(f'{what}: start found {src.count(start)} times')
    a = src.index(start); b = src.index(end, a)
    src = src[:a] + src[b:]

# markup
rep('''          <button type="button" class="subtle example-btn" id="stepsExampleBtn" hidden>Show example</button>
''', '', 'step button')
rep('''    <p><button type="button" class="subtle" id="allExamplesBtn">Show all examples</button></p>
''', '', 'all examples button')
# CSS only the examples used
for line in ['  .example-pop.all .box{', '  .example-pop .ex-title{', '  .example-pop .ex-has{', '  .example-pop .ex-has h4{', '  .example-pop .ex-has ul{',
             '  .example-pop .ex-has li{', '  .example-pop .ex-shapes{', '  .example-pop .ex-cases{', '  .example-pop .ex-case{', '  .example-pop .ex-case svg{',
             '  .example-pop .ex-num{', '  .example-pop .ex-names{', '  .example-pop .ex-names .ex-shapes{']:
    if src.count(line) != 1: raise SystemExit(f'css {line}: found {src.count(line)} times')
    a = src.index(line); b = src.index('\n', a) + 1
    src = src[:a] + src[b:]
# data
cut("  // V1.0.13: tiny examples for each rule (see dev/tools/examples/)", "  // reasons a check can fail that are not in WHY_TEXT\n", 'RULE_EXAMPLES')
# functions
cut("  // ---- V1.0.12: rule examples ----\n", "  // ---- V1.0.19: the cases behind a proof by contradiction ----\n", 'example functions')
# step view and listeners
rep('''    const exBtn = document.getElementById('stepsExampleBtn'), exKey = EXAMPLE_ALIAS[exampleKey(st)] || exampleKey(st);            // V1.0.12
    exBtn.hidden = !(exKey && RULE_EXAMPLES[exKey]); exBtn.dataset.key = exKey || '';
''', '', 'renderStepsView button')
rep('''    document.getElementById('stepsExampleBtn').addEventListener('click', ev => openExamplePop(false, ev.currentTarget.dataset.key));
    document.getElementById('allExamplesBtn').addEventListener('click', () => openExamplePop(true));
''', '', 'listeners')

a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
rest = src[:a] + src[b:]
for k in ['RULE_EXAMPLES', 'EXAMPLE_ALIAS', 'openExamplePop', 'exampleCard', 'exampleKey', 'exampleTitle', 'exampleNumber', 'renderExampleCase',
          'miniShapes', 'exampleNames', 'exampleEvents', 'stepsExampleBtn', 'allExamplesBtn', 'Show example', 'ex-title', 'ex-shapes', 'ex-num',
          'ex-names', 'ex-cases', 'ex-has', 'example-pop all']:
    if k in rest: raise SystemExit(f'{k} is still used outside the solver core')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
