#!/usr/bin/env python3
"""Page V1.0.64 -> V1.0.65 (core v144: texts only): the author's rewrites of 2 Dec 2026 (the end of his rewrite pass).

1. 179 rewrites by position (rewrites_V1.0.65.json, gen_rewrites.js), his typos only fixed (typos_V1.0.65.json). The reason texts
   (WHY_TEXT, in the core) take his wording too, read inside a sentence: first letter lowercased, no final full stop.
   Included as he asked: his [use Txxxx] notes (the text he names), Claude's explanation for each [explain] (T0337, T0411, T0412,
   T0419), and the general texts of the steps that decide walls and links at once, made from his own wall / link texts
   (T0945, T0947-T0954, T1135). Left out and asked: T0395, T1015, T0406 (meaning differs), the Gemini / Delta placement texts,
   Heterogeneous placement / corner, Solitude count / region reasons, the "where" texts.
2. In the step entries:
   * wall and link texts told apart where he wrote one and asked for the other: size-cut ("Choke point"), Size of compasses,
     area-number placement, "All shapes are taken" (mismatch-hall);
   * Gemini: the one line that can match shows the Gemini line step's title and texts (his note: the same idea);
   * "Two colors in group" (loo-pal) with T0669 in colors (his answer);
   * the unused general texts of Match / Mismatch sizes go (those steps only ever decide walls);
   * "Checked by trying the other way" says "Far link" only on the far-link step (it also labels every step proved by trying
     the other value, where "Far link" would be wrong).
3. A comma for the dash in the result line: "Unique, ...", "Impossible, ...", "Not unique, ..." (his request); the far-link colour sentence goes; the
   setup files are cut to the commands and one comment line (his answer on T1198).
Usage: python3 patch_ui_V1.0.65.py glimmith_solver_V1.0.64.html glimmith_solver_V1.0.65.html --reference dev/reference/solver-core.v144.js"""
import sys, os, json, re, subprocess

here = os.path.dirname(os.path.abspath(__file__))
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

# ---- 1. the rewrites, by position (last first) ----
R = json.load(open(os.path.join(here, 'rewrites_V1.0.65.json'), encoding='utf8'))
for r in sorted(R, key=lambda r: -r['start']):
    if src[r['start']:r['end']] != r['old']: raise SystemExit(f"{r['id']}: the page has changed at {r['start']}: {src[r['start']:r['end']][:80]!r}")
    src = src[:r['start']] + r['new'] + src[r['end']:]

# core: banner, the reason no one sees
rep("// ================= SOLVER CORE (pure, unit-tested separately; v143 (V1.0.62)",
    "// ================= SOLVER CORE (pure, unit-tested separately; v144 (V1.0.65) = v143 with the author's reason texts (WHY_TEXT), and without the min-grow reason (never a failure); v143 (V1.0.62)", 'banner')
mg = [l for l in src.split('\n') if l.startswith("    'min-grow': ")]
if len(mg) != 1: raise SystemExit('min-grow reason')
src = src.replace(mg[0] + '\n', '', 1)

# ---- 2. step entries ----
def js_array(line):
    i = line.index(' = [') + 3 if ' = [' in line else line.index('[')
    arr = line[i:line.rindex(']') + 1]                               # (a line may end with a comment)
    return json.loads(subprocess.run(['node', '-e', 'process.stdout.write(JSON.stringify(eval(require("fs").readFileSync(0, "utf8"))))'],
                                     input=arr, capture_output=True, text=True, check=True).stdout)
def find_line(prefix, what):
    ls = [l for l in src.split('\n') if l.startswith(prefix)]
    if len(ls) != 1: raise SystemExit(f'{what}: {len(ls)} lines')
    return ls[0]
def set_lit(key, f):                                  # a "key": [...] line of the STEP_INFO literal
    global src
    l = find_line(f'    "{key}": [', key); src = src.replace(l, f'    "{key}": ' + json.dumps(f(js_array(l)), ensure_ascii=False) + ',', 1)
def set_over(key, f):                                 # a STEP_INFO["key"] = [...]; line after the literal
    global src
    l = find_line(f'  STEP_INFO["{key}"] = [', key); src = src.replace(l, f'  STEP_INFO["{key}"] = ' + json.dumps(f(js_array(l)), ensure_ascii=False) + ';' + l[l.rindex(']') + 2:], 1)
S = json.load(open(os.path.join(here, 'rewrite_struct_V1.0.65.json'), encoding='utf8'))
link_of = lambda t: t.replace('it has to be a wall.', 'it has to be a link.')
set_lit('size-cut', lambda e: [e[0], None, S['T0726'], link_of(S['T0726'])])
set_lit('cmp-crowd', lambda e: [e[0], None, S['T0733'].replace('Making this edge a wall would force the total size to overflow, it must be a link.',
                                                                'Making this edge a link would force the total size to overflow, it must be a wall.'), S['T0733']])
set_over('area-place', lambda e: [e[0], None, S['T0932'], S['T0932'].replace('this needs to be a wall.', 'this needs to be a link.')])
set_lit('mismatch-hall', lambda e: [e[0], None, S['T0715'].replace('If this edge was walled,', 'If this edge was linked,'), S['T0715']])
set_lit('loo-pal', lambda e: [e[0], S['T1239'], None, None])
set_over('match-size', lambda e: [e[0], None, e[2], e[3]])
set_over('mismatch-count', lambda e: [e[0], None, e[2], e[3]])
src = src.replace(find_line('    "gemini-anchor": [', 'gemini-anchor') + '\n', '', 1)
src = src.replace(find_line('  STEP_INFO["gemini-anchor"] = [', 'gemini-anchor 2') + '\n', '', 1)
rep('["match-region", "area-region"]]) STEP_INFO[k] = STEP_INFO[to];',
    '["match-region", "area-region"], ["gemini-anchor", "gemini-line"]]) STEP_INFO[k] = STEP_INFO[to];', 'merge list')
fl = find_line("      return { kicker: 'Checked by trying the other way', title: `Far link`", 'far-link kicker')
src = src.replace(fl, fl.replace("kicker: 'Checked by trying the other way'", "kicker: `Far link`"), 1)

# ---- 3. the rest ----
rep("setSolverStatus('Unique — exactly one tiling satisfies every rule.'", "setSolverStatus('Unique, exactly one tiling satisfies every rule.'", 'unique')
rep("setSolverStatus('Impossible — no tiling", "setSolverStatus('Impossible, no tiling", 'impossible')                 # the same for every result (the author)
rep("setSolverStatus('Not unique — found at least two", "setSolverStatus('Not unique, found at least two", 'not unique 1')
rep("setSolverStatus('Not unique — exactly 2 different", "setSolverStatus('Not unique, exactly 2 different", 'not unique 2')
rep("setSolverStatus(`Not unique — ${solutions.length}", "setSolverStatus(`Not unique, ${solutions.length}", 'not unique 3')
rep("      const mark = ' Every tile known to be in that piece now has the same colour.';           // V1.0.6 (was a letter)",
    "      const mark = '';                                                   // V1.0.65: the colour sentence removed (the author)", 'mark')
bat = find_line('  const FAST_SETUP_BAT = `', 'bat'); sh = find_line('  const FAST_SETUP_SH = `', 'sh')
NEW_BAT = ('  const FAST_SETUP_BAT = `@echo off\\r\\nrem Makes the folder "Glimmith puzzles" here, with links to the Glimmith puzzles you downloaded and the ones you made.\\r\\n'
           'mkdir "%~dp0Glimmith puzzles"\\r\\n'
           'mklink /J "%~dp0Glimmith puzzles\\\\downloaded" "C:\\\\Program Files (x86)\\\\Steam\\\\steamapps\\\\workshop\\\\content\\\\4160210"\\r\\n'
           'mklink /J "%~dp0Glimmith puzzles\\\\made" "%LOCALAPPDATA%\\\\Geri\\\\Saved\\\\workshop"\\r\\n`;      // V1.0.65: as short as it gets (the author)')
NEW_SH = ('  const FAST_SETUP_SH = `#!/bin/sh\\n# Makes the folder "Glimmith puzzles" here, with links to the Glimmith puzzles you downloaded and the ones you made.\\n'
          'S="$HOME/.local/share/Steam/steamapps"\\n'
          'mkdir -p "Glimmith puzzles"\\n'
          'ln -s "$S/workshop/content/4160210" "Glimmith puzzles/downloaded"\\n'
          'ln -s "$S/compatdata/4160210/pfx/drive_c/users/steamuser/AppData/Local/Geri/Saved/workshop" "Glimmith puzzles/made"\\n`;      // V1.0.65 (the author)')
src = src.replace(bat, NEW_BAT, 1).replace(sh, NEW_SH, 1)

open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
if '--reference' in sys.argv:
    a = src.index('  // ================= SOLVER CORE (pure'); b = src.index('  // ================= IMPORT CORE (pure')
    out = sys.argv[sys.argv.index('--reference') + 1]
    open(out, 'w', encoding='utf8').write(''.join(l[2:] if l.startswith('  ') else l for l in src[a:b].splitlines(True))); print('ok', out)
