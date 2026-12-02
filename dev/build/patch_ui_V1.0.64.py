#!/usr/bin/env python3
"""Page V1.0.63 -> V1.0.64 (page only, core stays v143): the author's rewrites from the rewrite page (answers of 2 Dec 2026).

1. 145 finished rewrites (rewrites_V1.0.64.json, made by dev/tools/rewrites/gen_rewrites.js from his answers). Only his typos were
   fixed (build/typos_V1.0.64.json: spelling, a missing or extra plural / 's', a capital at the start of a sentence, a missing full
   stop); his phrasing is kept. Left out and asked: T0613 (wall budget), T0617 (Match: two pieces), T1198 (setup file "2 lines"),
   T1238 / T1239 (Loopy palisade colours); T1179 goes with the checkbox (asked where he wants it).
2. His notes:
   * "Name steps by logic" (the checkbox and its tooltip) removed: steps always show their own title (the author: not useful).
   * Merges (the step keeps its own rule in the solver, the page shows the title and text he names):
     Forced growth (Minimum) -> "Too small!"; Reach (Minimum) -> "Reach"; Roses: the way to a missing rose -> "Missing a rose";
     Solitude: the way to a symbol -> "Missing a symbol"; Mismatch: same shape, one piece -> "Never different";
     Loopy: poking-in corner -> "Can't have 3 walls" (its text made general, for walls and links); Closed-in area: whole pieces
     only and Match: closed-in area -> "Closed in" (the area-number one: the shape-bank "Closed in" names the bank).
   * Wally: two ends: the wall / link wordings go, his T0674 text is the step's text.
   * "Exactly two pieces": his T0669 text for palisades; Wally gets its own entry with his description (T0681).
   * Which piece each tile belongs to (T0711): his text for walls, and his second text for links.
   * Rules footer: "Combined rules" goes whole; Wally "Placements" and "Gemini lines", Heterogeneous "A size is used once" go;
     Loopy's second "Two colours" point goes and the first takes his new text.
   * Fast import: the "Set up once" paragraph, "Then choose ... below", the folder label, and the message for browsers that can't
     remember folders go; "The folder holds no puzzle files." takes the wording of T0837; the assumed-rules message for several
     puzzles follows T0818 in the plural; the bank note of an impossible puzzle goes.
Usage: python3 patch_ui_V1.0.64.py glimmith_solver_V1.0.63.html glimmith_solver_V1.0.64.html"""
import sys, os, json, re

here = os.path.dirname(os.path.abspath(__file__))
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

# ---- 1. the rewrites, by position (last first) ----
R = json.load(open(os.path.join(here, 'rewrites_V1.0.64.json'), encoding='utf8'))
for r in sorted(R, key=lambda r: -r['start']):
    if src[r['start']:r['end']] != r['old']: raise SystemExit(f"{r['id']}: the page has changed at {r['start']}: {src[r['start']:r['end']][:80]!r}")
    src = src[:r['start']] + r['new'] + src[r['end']:]

# ---- 2. notes ----
# the checkbox "Name steps by logic"
rep('''        <label class="subtle steps-families" title="Title each step by the shared logic it uses, and the rule that gave the fact"><input type="checkbox" id="stepsFamilies"> Name steps by logic</label>
''', '', 'checkbox')
rep("    const title = (stepFamilies && familyTitle(st.rule)) || (info ? info[0] : 'Rule: ' + st.rule);      // V1.0.32",
    "    const title = info ? info[0] : 'Rule: ' + st.rule;                 // V1.0.64: no more step families (the checkbox went)", 'title')
a = src.index("  // V1.0.32: step names that follow the logic (refactoring step 8)"); b = src.index("  const familyTitle = tag =>", a); b = src.index('\n', b) + 1
src = src[:a] + src[b:]
rep('''    { const cb = document.getElementById('stepsFamilies'); cb.checked = stepFamilies;                     // V1.0.32
      cb.addEventListener('change', () => { stepFamilies = cb.checked; try { localStorage.setItem('glimmith.stepFamilies', stepFamilies ? '1' : '0'); } catch(e){} stepsGo(stepsIdx); }); }
''', '', 'checkbox listener')

# STEP_INFO entries: whole lines by key
def entry_line(key):
    ls = [l for l in src.split('\n') if l.startswith(f'    "{key}": [')]
    if len(ls) != 1: raise SystemExit(f'STEP_INFO {key}: {len(ls)} lines')
    return ls[0]
def set_entry(key, arr):
    global src
    old = entry_line(key)
    src = src.replace(old, f'    "{key}": ' + json.dumps(arr, ensure_ascii=False) + ',', 1)
def entry(key):                                       # the entry may hold template strings (rewritten texts): let Node read it
    import subprocess
    l = entry_line(key); arr = l[l.index('['):].rstrip(',')
    return json.loads(subprocess.run(['node', '-e', 'process.stdout.write(JSON.stringify(eval(require("fs").readFileSync(0, "utf8"))))'],
                                     input=arr, capture_output=True, text=True, check=True).stdout)
MERGE = [('min-grow', 'grow'), ('min-reach', 'reach'), ('rose-reach', 'rose-grow'), ('solitude-reach', 'solitude-grow'), ('mismatch-link', 'mismatch-stamp'),
         ('loo-corner', 'loo-three'), ('range-region', 'area-region'), ('match-region', 'area-region')]
for k, _ in MERGE: src = src.replace(entry_line(k) + '\n', '', 1)
three = entry('loo-three'); set_entry('loo-three', [three[0], three[2], None, None])          # his text, for walls and links alike
ends = entry('wally-ends'); set_entry('wally-ends', [ends[0], ends[1], None, None])            # T0675 / T0676 go: his T0674 text
TWO = "There are exactly two pieces, this allows the palisade to have way more impact since now the other side of walls must be the other piece. With that in mind we only have one choice for this edge."
set_entry('pal-two', ["Exactly two pieces", TWO, None, None])
set_entry('wally-two', ["Exactly two pieces", "We know there is exactly two pieces, this means any wall has the other shape on the other side. This severely reduces possibilities and forces this edge state.", None, None])
LAB = "Every piece holds exactly one of each symbol here, that means we can assign each tile to one of these symbols, similarly to saying each symbol is a color and a certain tile must be one of them."
lab = entry('label')
set_entry('label', [lab[0], None, LAB + " No matter the arrangement, these two tiles can never hold the same symbol, so they are separate.",
                    LAB + " These two tiles are known to be part of the same symbol, so they must be linked."])
anchor = [l for l in src.split('\n') if l.startswith('  STEP_INFO["range-count"] = [')]
if len(anchor) != 1: raise SystemExit('range-count anchor')
rep(anchor[0] + '\n', anchor[0] + '\n' + "  for(const [k, to] of " + json.dumps(MERGE) + ") STEP_INFO[k] = STEP_INFO[to];   // V1.0.64: steps the author merged (title and text of the other)\n", 'merge line')

# rules footer
a = src.index('<section class="imp-group"><h3>Combined rules</h3>'); b = src.index('</section>', a) + len('</section>')
src = src[:a] + src[b:]
def drop_li(start, what):
    global src
    if src.count(start) != 1: raise SystemExit(f'{what}: {src.count(start)}')
    a = src.index(start); b = src.index('</li>', a) + len('</li>')
    src = src[:a] + src[b:]
drop_li('<li><b>Placements.</b> A polyomino, bank shape or rectangle that holds a T', 'wally placements')
drop_li('<li><b>Gemini lines.</b>', 'wally gemini lines')
drop_li('<li><b>A size is used once.</b>', 'hetero size once')
drop_li('<li><b>Two colours.</b> A chain of known edges', 'loopy second two colours')
rep('<li><b>Two colors.</b> Since no corner has exactly three walls (a T), so every corner has 0, 2 or 4 walls. This also makes the final puzzle 2 colorable, with the outside being one of them.</li>',
    "<li><b>Two colors.</b> Since no corner has exactly three walls (a T), every corner has 0, 2 or 4 walls. This also makes the final puzzle 2 colorable, with the outside being one of them. If a wall or link would force the usage of a 3rd color then it can't be used.</li>", 'loopy two colors')

# fast import
drop = [l for l in src.split('\n') if l.startswith('          <p><b>Set up once.</b> Fast import reads one folder')]
if len(drop) != 1: raise SystemExit('set up once')
src = src.replace(drop[0] + '\n', '', 1)
rep('          <p>Then choose the <code>Glimmith puzzles</code> folder below.</p>\n', '', 'then choose')
rep('<div><b>The folder the setup made</b> <code>Glimmith puzzles</code><span class="fast-status" id="fastStatus_both"></span></div>',
    '<div><span class="fast-status" id="fastStatus_both"></span></div>', 'folder label')
intro = [l for l in src.split('\n') if "document.getElementById('fastImportIntro').textContent = remember" in l]
if len(intro) != 1: raise SystemExit('fast intro')
a = src.index(intro[0]); b = src.index("`Your browser can't remember folders", a); b = src.index('\n', b) + 1
block = src[a:b]
m = re.search(r"\? (`[^`]*`)\n", block)
src = src[:a] + "    document.getElementById('fastImportIntro').textContent = " + m.group(1) + ";      // V1.0.64: one text for every browser (the author)\n" + src[b:]
rep("if(!inputs.length){ showImportReport('Fast import: nothing read', [{ text: 'The folder holds no puzzle files.', bad: true }]); return; }",
    "if(!inputs.length){ showImportReport('Fast import: nothing read', [{ text: 'The folders hold no puzzle files.', bad: true }]); return; }", 'no files')
rep("p.textContent = `${list.length} puzzles name a custom rule in their description, so we assumed they use it and turned it on:`;",
    "p.textContent = `${list.length} puzzles say a custom rule in their description, so we assumed they use it and turned it on:`;", 'assumed plural')
rep("        ? ' (No shape in your bank fits the grid under the current size rule(s).)'\n", "        ? ''\n", 'bank note')

for k in ['stepFamilies', 'familyTitle', 'FAMILY_NAMES', 'SOURCE_NAMES', 'stepsFamilies', 'Name steps by logic', 'Combined rules']:
    if k in src: raise SystemExit(f'{k} is still in the page')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
