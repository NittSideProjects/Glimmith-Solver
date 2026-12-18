# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page editor and uniqueness solver for puzzles from the game *The Artisan of Glimmith*. The whole app (editor, solver, importer, UI) is one
self-contained HTML file, `glimmith_solver_V1.1.41.html` (the stable V1.1 is on `main`), with no build step and no network use. `dev/` holds the Node test suite and tools.

## This repository is public: keep game and third-party data out

`.gitignore` excludes data that must never be committed: the base game puzzles (`dev/game_puzzles/`, `dev/game_puzzles_converted/`),
the tools that extract them from the game, Steam workshop and player-submitted puzzles (`dev/workshop_wally/`, `dev/user_puzzles/`,
`dev/puzzles/user_*`, `dev/user_puzzle.js`, `dev/user_compass.js`) and `docs/handoffs/`. Do not add these back, and do not paste puzzle
grids or solutions taken from them into code, tests, comments or commit messages. Test cases must use synthetic or planted boards.

Because of this, a fresh clone lacks those files: tests and tools that read them (`ui_test_game_import39.js`, `ui_test_edge40.js`,
`ui_test_wally*.js`, `test_*_user.js`, `tools/run_corpus.js`, `tools/exact_one.js`, `tools/run_export.js` on workshop files, ...) only work
on the author's machine.

In a cloud session the converted base game puzzles can be got back from a private claude.ai page of the author's,
https://claude.ai/artifact/Utc8AFMjBNUQuJgM9Joxu2 (its file `game_puzzles_converted.zip.b64.txt`: Artifact `read` with that `path`,
`base64 -d` it, check the zip's SHA-256 against the one the page shows, unzip into `dev/`). Never commit them or copy them elsewhere.
The DLC puzzles (`DLC1/<category>/*.puz` in the game's `pakchunk100-WindowsNoEditor.pak`; 801 files, 14 categories) follow the
same rules: kept in `dev/game_puzzles_dlc/` (gitignored), never committed, never pasted; the same private page holds them (file
`game_puzzles_dlc.zip.b64.txt`, the game's .puz files as they are; unzip into `dev/game_puzzles_dlc/`). Some are Oodle-compressed in
the pak: they were read with the open-source `ooz` decompressor, built in the scratchpad. **The game's artwork** (its textures and
symbols, e.g. the crossroads drawings) may be looked at to know roughly what a clue looks like, **never copied one to one** (the
author, 18 Dec 2026): the page draws its own.

## Commands (run from `dev/`)

```
npm install                                # jsdom, only needed by the page tests
node tests/solver/test.js                  # main solver test suite (269 checks); the others: node tests/solver/test_<name>.js
node fuzz/fuzz_<name>.js <N> <seed>        # fuzzer, e.g. node fuzz/fuzz_clue92.js 300 1 (fuzz_count104.js: the piece count)
node tests/page/ui_test.js [page.html]     # page tests in jsdom; every tests/page/ui_test_*.js takes the page path as argv[2]
node tools/run_corpus.js ...               # timing run over the campaign corpus (options in the file header; needs the game puzzles)
```

Layout of `dev/`: `fuzz/` (the fuzzers), `tests/solver/` and `tests/page/` (the tests), `tools/`, `build/` (the patch scripts),
`reference/` (the cores), `fixtures/`, and at its root only the shared modules (`fuzzlib.js`, `oracle.js`, `corepath.js`, `loadpz.js`,
`pal_refuter.js`). Scripts are still run **from `dev/`**: their default page path (the newest `../glimmith_solver_V1.x.html`, through `pagepath.js`) is relative to it.
A new test or fuzzer goes in its folder, never back at the root of `dev/`.

There is no test runner, linter or bundler: each script is standalone and prints its own pass/fail counts. Known baseline failures
inherited from V1: `ui_test_import.js` 17/27 and `ui_test_export32.js` 14/24 (and `ui_test_deduce.js` 26/28 in this cloud
environment: two checks on the live solving animation).

`GLIMMITH_CORE=<path>` makes the shared scripts load another solver core. Without it, `corepath.js` picks the highest
`dev/reference/solver-core.vNN.js`. Some fuzzers `require` a fixed core version directly instead.

## Architecture

- **The page is the source of truth.** Inside `glimmith_solver_V1.1.41.html` the main `<script>` contains, in order: the `SOLVER CORE`
  block (pure functions; its banner comment is the full core version history), the deduction solver (`deduceSolve`: propagation steps,
  probes, narrow per-edge searches, then an exact final search; for Match that final search is a SAT search since core v123,
  `satNew` / `satMatchCases`, every tiling it finds re-checked by the full rule checker), the import core (puzzle file, zip and workshop folder parsing), then the
  UI code. Since V1.0.51 the UI runs the solver in a Web Worker made from that same `SOLVER CORE` text (`solverSource`, `solverWorkerMain`;
  each event is posted at once), and on the page thread where no worker can be made (jsdom: the page tests run that path;
  `tests/page/browser_test_worker_V1.0.51.js` checks the worker in a real Chromium). Since V1.0.52 the author's solve marks
  (`solveMarks`, walls / links he has checked, not part of the puzzle, never exported) go to the solver through `solverPuzzle()`:
  anything that hands the puzzle to the solver must use it, not `puzzle`. Since V1.1.28 "Partial to solve marks" turns the edges a
  cancelled or non-unique run proved (its 'deduce' events, `partialMarks`) into solve marks. Since V1.1.29 (core v168) the wall budget (euler-count) also holds for each area closed in by walls,
  with the most pieces that area can hold (`regionBudget` in `areaCountStep`, tag `region-budget`; test `fuzz/fuzz_regionbudget168.js`); since V1.1.31 (core v169) an area of at most two (three) pieces is
  also coloured, and its inner corners have no wall or two (`regionColour`, tag `region-colour`); since V1.1.32 (core v170) each border of an area of at most two pieces (the outside, each hole) has no wall end or two (`regionEnds`, tag `region-ends`, test `fuzz/fuzz_regionends170.js`). Since V1.1.38 (core v173) a wall next to a compass group that already has its number on that side is named `cmp-full` ("Compass side full"; `cmpFull` in propagate, a name only: those walls came out as "basic" or "compass" before; test `tests/solver/test_cmpfull173.js`). Since V1.1.39 (core v174) Boxy pieces on both sides of a wall that compares sizes are placed as rectangle pairs (`relPlaceStep` in the 'rel' block, tag `rel-place`, deduction only; test `fuzz/fuzz_relplace174.js`). Since V1.1.40 (core v175) the same without Boxy, with any shape (`relShapeStep`, tag `rel-shape`, only what stays small: pieces up to 12 tiles, 200 per group, a work budget; test `fuzz/fuzz_relshape175.js`). Since V1.1.4 autosave uses the browser's own storage
  (`browserStorage()`: IndexedDB, else localStorage) when the page finds no `window.storage` (the page tests set their own).
  Since V1.1.23 (core v163) "Make unique" (`makeUnique` in the core, written in `dev/build/make_unique_core163.js` and inserted by
  `patch_core163.py`; the dialog `uniqueDialog` in the UI) runs in the same worker (`job.mode === 'unique'`). It is the one solver
  call that takes `puzzle`, not `solverPuzzle()`: its versions become puzzles of their own, and solve marks are not part of them.
  Every version it returns has been solved to exactly one solution; test with `fuzz/fuzz_unique163.js`. Since V1.1.24 (core v164,
  `patch_core164.py`) every known solution is a target; since V1.1.25 (core v165) roses can be added and ties go to the
  version closest to the known solutions; `tools/mu_bench.js` measures it on base-game puzzles (reports in `dev/results/`).
- **`dev/reference/` mirrors the page** as Node modules: `solver-core.vNN.js` is the page's `SOLVER CORE` block with the two-space indent
  removed, **character for character** (since V1.0.36 the reference core is written from the page: `patch_ui_V1.x.y.py ... --reference
  dev/reference/solver-core.vNN.js`), and `import-core.js` is the importer. Never patch the reference core on its own: a fix that lived
  only there (V1.0.25 to V1.0.35) let the page call valid puzzles impossible while every test passed. `tests/page/ui_test_core_sync.js`
  must pass after every release.
- **Testing strategy:** `fuzz/fuzz_*.js` compare the full solver with a brute-force oracle (`oracle.js`, plus `fuzzlib.js` for planted random
  boards) on small boards. A deduction is only accepted if it never disagrees with the oracle. `tests/solver/test.js` holds hand-built cases.
- **Puzzle model:** edges are keyed `v:c,r` / `h:c,r` in a `Map` of edge types (`wall`, `delta`, `gemini`, `lt`/`gt`, `diffN`, ...). The
  solver decides for each open edge whether it is a wall or joins two tiles of the same piece. Clues (roses, area numbers, compasses,
  palisades, watchtowers, polyomino bank) and the base-game and custom rules (Wally, Links, Omits, Heterogeneous) constrain the pieces.

## Page text: always add it to the rewrite list

The author rewrites every text the page shows **on the rewrite page**, a private claude.ai page with its own database:
https://claude.ai/artifact/8zkhz8jRG1qYJM5ET2k6e2. He prefers it to editing files (it shows where each text is and is easier to
use), so that page is where his answers are. The folder `rewrite/` in the repository is a copy of them, kept by Claude.

**Habit: fetch his answers.** Before any work that touches page text, and whenever he mentions the rewrite, read the page's database
(ArtifactData tool: `list`, collection `rewrites`, limit 1000, with `out_dir`), then refresh `rewrite/` from it
(`node dev/tools/rewrites/repo.js write ... <that dump> rewrite`) and commit it. Never answer questions about what is left, and never
apply rewrites, from an old dump or from the files alone: he may have written more since.

**Every time a change adds or changes text a user can see** (labels, buttons, tooltips, messages, step titles and explanations, rule
explanations), in the same piece of work: run `extract.js` + `clean.js` (IDs stay stable through `dev/tools/rewrites/texts_ids.json`),
fetch the database, rebuild the page with `build_list.js` (only what is still to write, plus the new or changed texts) and republish
it **to the same URL**, then refresh `rewrite/`. See `dev/tools/rewrites/README.md`. Apply his finished rewrites (not `[...]` notes)
with `gen_rewrites.js` in a patch script, as in `dev/build/patch_ui_V1.0.22.py`. His rules for that: fix his typos only (spelling, a
missing plural, a capital, a final full stop: list each fix in `dev/build/typos_V1.x.y.json`), never his phrasing; `[remove]` = the
text goes; `[explain]` = explain the logic to him before he rewrites; a note you are unsure of, or a rewrite whose meaning differs
from what the solver does, is left alone and asked about. A text he is still typing (cut off mid-sentence) is left alone and put
back on his list. Applied texts go in `dev/tools/rewrites/applied.json` (so the list counts them as done) and keep their IDs
through a pins file given to `clean.js` (`dev/build/rewrite_pins_V1.x.y.json`).

### Open ideas: `TODO.md`

`TODO.md` lists what the author wants done later. When he asks what could be added next, remind him of what is open there; when he
wants a new minor version (V1.2...), also tell him what is open there for it.

### The rewrite is done (V1.1)

The full rewrite was finished in V1.0.66 and V1.1 was made from it (2 Dec 2026). Texts added or changed since still go on the rewrite
list as above. The author's rule stays for the next minor version (V1.2 and up): **do not make one, even when asked, while the rewrite
list has anything left.** Run
`node dev/tools/rewrites/repo.js status rewrite` first, on a `rewrite/` just refreshed from the page's database: it must say that nothing is left, meaning every text is written or kept, no
text is waiting to be checked again, no `[...]` note is open, and every rewrite is on the page. If something is left, say so with
the counts, remind the author that he set this rule so that he would not forget the rewrite, and keep numbering patch versions (V1.1.x). Only the
author lifting this rule in so many words changes that.

## Step by step: every step, never the rest at once

The author's rule (6 Dec 2026): **the step by step shows every single decision, and never stops early.** No step may decide the
rest of the puzzle (or a large part of it) at once. The solver may use SAT, an exhaustive search, or any logic that cannot be
explained better than "we tried everything here", but only as **one step for one decision** (an edge, a join or a separation):
the "not pretty but it works" step ("Checked by search"), after which the solver goes back to its rules. A SAT solver is welcome
under that condition only: it proves single steps with a weaker, exhaustive proof; it never solves the whole puzzle in the step by
step. The exhaustive search only comes once the deduction has nothing left (a last resort). Since V1.1.20 (core v159, `opts.edgeSteps`,
see `dev/build/patch_core159.py`) the page works this way: the deduction runs to its end, then the final search finds the verdict,
then its proof comes back one edge (or one clue pair) per step, the rules running again after each. "The rest is found by search"
is only left when the run is stopped (the time limit, Cancel). Since V1.1.21 (core v160, `opts.noScan`) there is no edge by edge
scan before the final search: what the final search proves comes back as "Checked by search" steps, and after each step the probes
look at the edges next to it (`opts.esRadius`). Since V1.1.22 (core v162) the two-piece DP, which decided the whole puzzle at once,
is a final search like the others (its one split comes back one edge per step). Test: `fuzz/fuzz_steps159.js`.

Step-by-step text states what is true first (a link, a wall, one piece), then why; avoid double negatives ("no wall here is impossible").

## Rule examples

Out of the page from V1.0.63 to V1.1, back from V1.1.1 to V1.1.40, **out again since V1.1.41** (the author, 17 Dec 2026: pushed to a
later update, V1.2 and the DLC rules come first; their texts left the rewrite list, "Show cases" stays). The code is in
`glimmith_solver_V1.1.40.html` (git history; `dev/build/patch_ui_V1.1.41.py` lists what was cut); `ui_test_examples_V1.0.23.js`
skips while the page has no `RULE_EXAMPLES`. The rest of this section is how they work when they are on the page. New rules still get
a card on the example review page.

Rule steps have a "Show example" pop-up (and the rules footer a "Show all examples"), fed by `RULE_EXAMPLES`: per rule a one-line
explanation and up to four tiny synthetic boards. The author's rules for them: an example uses **only the mechanic its rule needs**
(area numbers and plain walls are the only helpers), is as small as possible, is possible in the game (one clue per tile), and a rule
with several kinds of cases gets several tiny boards rather than one big one. The pop-up names only what the board cannot show (rules
that are on, shape bank, Omits). Rules and boards are numbered (rule 12, boards 12.1, 12.2): the author refers to them
by number, and the number is the rule's place in the page's `RULE_EXAMPLES` (`exampleNumber`; not the line in `dev/tools/examples/lines.json`), so it moves when a rule gains or loses its examples. Which ones he approved, and which are left to review, is kept in `TODO.md`. Since V1.1.1 he reviews them on the **example review page** (https://claude.ai/artifact/9vbKepLaGPbH38V6zDnTAB, see `dev/tools/examples/review/README.md`): its database (collection `rules`) holds his board verdicts, lines and the boards he exported from the solver. **Do not read that page or its database unless he asks** (his call, 3 Dec 2026: he says when his edits there are ready). Its side panel holds **the rule order** he wants the solver to use (collection `order`, doc `main`, read it too only when he asks); it replaces the old rule order page. 
**Every rule added to the solver gets a card on the example review page, in the same piece of work** (the author, 3 Dec 2026: he needs
every rule there to know it exists, even with no example yet). That is every new step tag the step view can show: read the page's live
`rules.json` (Artifact `read` with `path`, not its database), add `{ key, num: null, title, text, boards: [] }` (title and text as the
step view shows them) before the `fact:` entries, and republish `dev/tools/examples/review/index.html` with that `rules.json` to the
same URL. The page puts a rule his saved order does not hold at its end. Note the missing example in `TODO.md`.
The author reviews the examples by number and sends remarks ("12.1: too small", "use my puzzle, step 2"). Those choices live in
`dev/tools/examples/curated.json` (a hand-made or author-sent puzzle with the step to show, or edges of earlier steps to leave out of
the picture) and win over the generated boards; `find.js` searches for a board under such conditions (bigger board, polyominoes of
2+ tiles, no area number, ...). What the author asked for so far: boards of 2 tiles are too small to show the logic, 1x1 polyominoes
are too simple, earlier decisions that are not the point of the example are left out, and the page says "polyomino", never "stamp".
A variant of a rule shares the plain rule's example ("Forced growth (Minimum)" opens "Forced growth": `_alias` in `curated.json`),
and a rule whose only example nobody can read gets none (`_remove`) rather than a confusing one.
When a solver change can move when rules fire, refresh them with `dev/tools/examples/` (see its README)
and check with `tests/page/ui_test_examples_V1.0.23.js`. Since core v146 far joins come last, so a solver change can also
move them.

## "Show cases" on proofs by contradiction

Out of the page from V1.0.63 to V1.1, back since V1.1.1 (as the examples).

A step "checked by trying the other way" (or "by search", or a far join found by a probe) has a "Show cases" button beside "Show
example". The page replays the position before the step into the solver (`opts.preAssume` / `preJoin` / `preApart`, from the
recorded events up to `st.at`) and asks for the cases (`opts.explain`, core v102 / v103): what was tried, what the rules then decide, why
it fails, and the tiles where it fails when a check noted them (`markAt(tag, tiles)` in the core). A new contradiction check
should call `markAt` when it knows the group or tiles at fault, so the pop-up can ring them. Tests:
`tests/solver/test_explain102.js`, `tests/page/ui_test_cases_V1.0.19.js`.

## The public site: only the stable version

GitHub Pages serves the `main` branch. `https://nittsideprojects.github.io/Glimmith-Solver/` is `index.html` on `main`: always a copy of
the current **stable** version: since 2 Dec 2026 V1.1, the same file as `glimmith_solver_V1.1.html` on `main`
(`glimmith_solver_V1.html` stays there as the permanent link to V1). The pages on `Dev/unstable` after it (V1.1.1, ...) are not
stable and never go on `main`: **only V1.x versions (V1.2, V1.3, ...) are stable**, never a V1.x.y patch (the author, 3 Dec 2026). Only when the author calls a version stable does it replace `index.html` on `main` (and get its own
`glimmith_solver_V1.x.html` there, next to the older stable ones). **No GitHub Releases** (the author's call, 2 Dec 2026: the
page is the use, there is no CLI to ship). When a Pages build fails (GitHub's own `pages build and deployment` run), a new commit on
`main` starts a fresh one.

## How a new version is made

Releases are not edited by hand. Each release is a pair of Python patch scripts in `dev/build/` that turn the previous page into the next one:

- `patch_coreNN.py <in.js> <out.js> [indent]` patches the solver core. Its docstring explains the new deduction.
- `patch_ui_V1.x.y.py <old.html> <new.html>` imports the core patch, applies it to the page's embedded core, and makes the UI changes.
  `--import-core dev/reference/import-core.js` patches the reference importer in place.

Each replacement anchors on an exact substring and aborts if it is not found exactly once. A release produces the new
`glimmith_solver_V1.x.y.html`, a new `dev/reference/solver-core.vNN.js` and a README section.

**Only the newest page is kept in the repository** (the author's rule): a release that adds `glimmith_solver_V1.x.y.html` removes the
previous one (`git rm`) in the same commit. Git history keeps every version (`git show <commit>:glimmith_solver_V1.0.66.html > old.html`
to get one back, e.g. as the input of a patch script or to compare). The tests default to the newest page through `dev/pagepath.js`,
so a new version needs no test edits. `glimmith_solver_V1.html` (the stable V1) stays; V1.1 is on `main` as its own file. The reference cores in `dev/reference/` all
stay: fuzzers and tests pin some of them. Version names went V1.0.1 to V1.0.66, then V1.1 (V1.0.66 renamed when the
author called it stable); each change now gets V1.1.1, V1.1.2, and so on. Use V1.2 and up only when the author says a version is a big
step, and never before the rewrite list is done (see above). The core number (`vNN`) increments independently.

**V1.1.41 is frozen as the base of V1.2** (the author, 17 Dec 2026): V1.2 = V1.1.41 + his finished rewrites, nothing else. New work
(the DLC rules, starting with crossroads: `docs/design/crossroads.md`) does not go into it; if a V1.1.x comes before V1.2 is out,
V1.2 is still built from V1.1.41.
