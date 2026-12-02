#!/usr/bin/env python3
"""Page V1.1 -> V1.1.1: core v146 (far joins last, see patch_core146.py), and the rule examples and "Show cases" back (taken out
in V1.0.63 until V1.1.1, the author's call).

1. Core v146: the author found the solver showing "far away but one piece" before simple edge by edge steps; far joins now come
   after every other rule, and the pair probes after the edge by edge scan.
2. Rule examples ("Show example" in the step view, "Show all examples" in the rules footer) and "Show cases" (the cases behind a
   step proved by trying the other way): the code V1.0.63 removed is put back as it was in V1.0.62 (restore_V1.1.1.json), with the
   examples rebuilt for core v146 (rule_examples_V1.1.1.json, dev/tools/examples/). Their texts go back on the rewrite list.
3. Import (patch_import_V1.1.1.py, also run on dev/reference/import-core.js): a rule named in a puzzle's description is found for
   the player's own puzzles too (a friend of the author: Fast import missed the Wally of a puzzle he made).
4. Delete / Backspace on a wall spot removes a plain wall too (a friend of the author: it only removed the other wall kinds).
Usage: python3 patch_ui_V1.1.1.py glimmith_solver_V1.1.html glimmith_solver_V1.1.1.html --reference dev/reference/solver-core.v146.js"""
import sys, os, json, importlib.util
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patch_core146 import patch as core_patch
_spec = importlib.util.spec_from_file_location('patch_import', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'patch_import_V1.1.1.py'))
_mod = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_mod); import_patch = _mod.patch

here = os.path.dirname(os.path.abspath(__file__))
src = open(sys.argv[1], encoding='utf8').read()
R = json.load(open(os.path.join(here, 'restore_V1.1.1.json'), encoding='utf8'))
EX = json.load(open(os.path.join(here, 'rule_examples_V1.1.1.json'), encoding='utf8'))
ALIAS = json.load(open(os.path.join(here, '..', 'tools', 'examples', 'curated.json'), encoding='utf8')).get('_alias', {})

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

def before(anchor, text, what):
    rep(anchor, text + anchor, what)

# 1. core v146
a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
core = core_patch(src[a:b], '  ')
old = "v146 = v145 + far joins last"
if core.count(old) != 1: raise SystemExit('banner')
core = core.replace(old, "v146 (V1.1.1) = v145 + far joins last")
src = src[:a] + core + src[b:]

# 3. import
a = src.index('  // ================= IMPORT CORE (pure'); b = src.index('  // ================= END IMPORT CORE')
src = src[:a] + import_patch(src[a:b], '  ') + src[b:]

# 4. Delete removes a plain wall too
rep("""        if(key === 'backspace' || key === 'delete'){                       // V1.0.8: remove a wall rule (a plain wall stays)
          const t = puzzle.walls.get(wallKey);
          if(t && t !== 'wall'){ e.preventDefault(); puzzle.walls.delete(wallKey); renderPuzzle(); scheduleSave(); }""",
    """        if(key === 'backspace' || key === 'delete'){                       // V1.0.8: remove a wall rule; V1.1.1: a plain wall too
          if(puzzle.walls.has(wallKey)){ e.preventDefault(); puzzle.walls.delete(wallKey); renderPuzzle(); scheduleSave(); }""", 'delete')

# 2. examples and cases back
rep('''        <p class="steps-meta" id="stepsCapMeta" hidden></p>
''', '''        <p class="steps-meta" id="stepsCapMeta" hidden></p>
        <div class="steps-btns">
          <button type="button" class="subtle example-btn" id="stepsCasesBtn" hidden>Show cases</button>
          <button type="button" class="subtle example-btn" id="stepsExampleBtn" hidden>Show example</button>
        </div>
''', 'step buttons')
before('    <section class="imp-group"><h3>Walls</h3>', '''    <p><button type="button" class="subtle" id="allExamplesBtn">Show all examples</button></p>
''', 'all examples button')
before('  .steps-kicker{ font-family', R['css'], 'css')
data = json.dumps(EX, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
before("  // reasons a check can fail that are not in WHY_TEXT\n", R['dataHead'] + f"  const RULE_EXAMPLES = {data};\n" + R['aliasHead']
       + f"  const EXAMPLE_ALIAS = {json.dumps(ALIAS)};\n", 'RULE_EXAMPLES')
before("  function stepsGo(i){", R['funcs'], 'functions')
rep('''    const meta = document.getElementById('stepsCapMeta'); meta.textContent = t.meta || ''; meta.hidden = !t.meta;
''', '''    const meta = document.getElementById('stepsCapMeta'); meta.textContent = t.meta || ''; meta.hidden = !t.meta;
    const exBtn = document.getElementById('stepsExampleBtn'), exKey = EXAMPLE_ALIAS[exampleKey(st)] || exampleKey(st);            // V1.0.12
    exBtn.hidden = !(exKey && RULE_EXAMPLES[exKey]); exBtn.dataset.key = exKey || '';
    document.getElementById('stepsCasesBtn').hidden = !stepHasCases(st);                          // V1.0.19
''', 'renderStepsView buttons')
rep('''  function attachExamples(){                                          // V1.0.12
  }''', '''  function attachExamples(){                                          // V1.0.12
    document.getElementById('stepsExampleBtn').addEventListener('click', ev => openExamplePop(false, ev.currentTarget.dataset.key));
    document.getElementById('allExamplesBtn').addEventListener('click', () => openExamplePop(true));
    document.getElementById('stepsCasesBtn').addEventListener('click', () => openCasesPop(stepsIdx));   // V1.0.19
  }''', 'listeners')

# the example titles of the far joins: the titles of their steps (the author's "Far link" on T1225 / T0886, "The only path")
rep("""(key === 'fact:split-cut' ? 'The only way to connect' : key === 'fact:area-pair' ? 'Two area numbers, one piece' : key === 'fact:label-join' ? 'Only one piece it can be in' : key.startsWith('fact:') ? 'Far apart, but one piece' : key)""",
    """(key === 'fact:split-cut' ? 'The only path' : key.startsWith('fact:') ? 'Far link' : key)""", 'example titles')

open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in core.splitlines(True))); print('ok', out)
