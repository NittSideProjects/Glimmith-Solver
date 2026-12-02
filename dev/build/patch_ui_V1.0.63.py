#!/usr/bin/env python3
"""Page V1.0.62 -> V1.0.63: the rule examples and "Show cases" are taken out until V1.1.1 (the author's call: not part of V1.1).
Removed from the page (all of it is in git history, last in glimmith_solver_V1.0.62.html, to bring back for V1.1.1; see TODO.md):
  * "Show example" in the step view, "Show all examples" in the rules footer, the example pop-up (RULE_EXAMPLES, EXAMPLE_ALIAS,
    exampleCard, openExamplePop, renderExampleCase, ...); the tools that build them stay in dev/tools/examples/;
  * "Show cases" in the step view and its pop-up (explainStep, caseCard, caseWalk, openCasesPop, ...); the solver core keeps
    opts.explain / preAssume (core v102 / v103), only the page no longer asks for it;
  * their CSS. The texts of both leave the rewrite list.
No solver change (core v143 as V1.0.62).
Usage: python3 patch_ui_V1.0.63.py glimmith_solver_V1.0.62.html glimmith_solver_V1.0.63.html"""
import sys

src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

def cut(start, end, what, keep_end=True):
    """remove from `start` (included) up to `end` (kept when keep_end)"""
    global src
    if src.count(start) != 1: raise SystemExit(f'{what}: start found {src.count(start)} times')
    a = src.index(start); b = src.index(end, a)
    if not keep_end: b += len(end)
    src = src[:a] + src[b:]

# markup: the two step buttons and "Show all examples"
rep('''        <div class="steps-btns">
          <button type="button" class="subtle example-btn" id="stepsCasesBtn" hidden>Show cases</button>
          <button type="button" class="subtle example-btn" id="stepsExampleBtn" hidden>Show example</button>
        </div>
''', '', 'step buttons')
rep('''    <p><button type="button" class="subtle" id="allExamplesBtn">Show all examples</button></p>
''', '', 'all examples button')
# CSS of the buttons and the pop-ups
cut('  .steps-btns{ position:absolute;', '  .example-pop .ex-names .ex-shapes{ margin:0; }\n', 'css', keep_end=False)
# data: RULE_EXAMPLES and EXAMPLE_ALIAS (with their comments)
cut("  // V1.0.13: tiny examples for each rule (see dev/tools/examples/)", "  // reasons a check can fail that are not in WHY_TEXT\n", 'RULE_EXAMPLES')
# the example functions (the step-name block between them stays)
cut("  // ---- V1.0.12: rule examples ----\n", "  // V1.0.32: step names that follow the logic", 'example functions 1')
cut("  const exampleTitle = key =>", "  // ---- V1.0.19: the cases behind a proof by contradiction ----\n", 'example functions 2')
# the cases functions
cut("  // ---- V1.0.19: the cases behind a proof by contradiction ----\n", "  function stepsGo(i){", 'cases functions')
# step view: no buttons to show / hide
rep('''    const exBtn = document.getElementById('stepsExampleBtn'), exKey = EXAMPLE_ALIAS[exampleKey(st)] || exampleKey(st);            // V1.0.12
    exBtn.hidden = !(exKey && RULE_EXAMPLES[exKey]); exBtn.dataset.key = exKey || '';
    document.getElementById('stepsCasesBtn').hidden = !stepHasCases(st);                          // V1.0.19
''', '', 'renderStepsView buttons')
# their listeners
rep('''    document.getElementById('stepsExampleBtn').addEventListener('click', ev => openExamplePop(false, ev.currentTarget.dataset.key));
    document.getElementById('allExamplesBtn').addEventListener('click', () => openExamplePop(true));
    document.getElementById('stepsCasesBtn').addEventListener('click', () => openCasesPop(stepsIdx));   // V1.0.19
''', '', 'listeners')

for k in ['RULE_EXAMPLES', 'EXAMPLE_ALIAS', 'openExamplePop', 'openCasesPop', 'exampleCard', 'caseCard', 'caseWalk', 'explainStep', 'stepHasCases',
          'exampleKey', 'exampleTitle', 'exampleNumber', 'renderExampleCase', 'miniShapes', 'exampleNames', 'exampleEvents', 'WHOLE_BOARD_WHY',
          'stepsExampleBtn', 'stepsCasesBtn', 'allExamplesBtn', 'example-pop', 'examplePop']:
    a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
    rest = src[:a] + src[b:]
    if k in rest: raise SystemExit(f'{k} is still used outside the solver core')

open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
