# Glimmith solver

Versions: V1.0.1 to V1.0.66, then V1.1 (stable, the public page); V1.1.1, V1.1.2, ... for each change after it; V1.2 and up only when the author says a version is a big step.

A single-page editor and uniqueness solver for Glimmith puzzles. Open `glimmith_solver_V1.1.23.html` in a browser; nothing to install, nothing
is sent anywhere.

* **Draw or import a puzzle**, press Solve, and the solver tells you whether it is unique, not unique or impossible.
* **Step by step**: after a solve, walk through what the solver proved, one deduction at a time.
* **Import puzzles…** takes a puzzle file, a zip of puzzles, or a file saved with Export.
* **Fast import** reads all your puzzles in one click. Set it up once: the Fast import box gives a small setup file (Windows or Linux)
  that makes a folder `Glimmith puzzles` of links to the game's puzzle folders; choose that folder once.
* **Make unique…**: when a puzzle has several solutions, the solver looks for versions of it with exactly one, within a number of
  changes you choose, and adds the best ones to your puzzle list.
* **Custom rules** (button at the bottom of the page): Omits, Wally, Heterogeneous and Links are not in the base game.

## V1.1.41

- **The rule examples are out for now** ("Show example" in the step view, "Show all examples" under the rules), to come back in a
  later update: the game's DLC is out and V1.2 comes first. Their texts left the rewrite list. "Show cases" stays. No solver change
  (core v175).

## V1.1.40

- **A new step, "Pieces on both sides of a size wall"** (core v175, tag rel-shape): the step of V1.1.39 without Boxy. For the two
  groups beside a wall that compares sizes, the solver lists every piece each group can grow into (whole groups joined by open edges,
  a size the walls and the rules allow, no wall inside, an allowed shape: the shape bank, banned shapes, stamps, Non-Boxy) and keeps
  the pairs that fit together, as in V1.1.39, also with gemini (same shape) and delta (different shapes) walls between them. It only
  lists what stays small (pieces of at most 12 tiles, at most 200 per group, 6000 pairs per wall, a work budget per call), so it
  costs little where it does not help. On the 136 base game puzzles with such walls: same verdicts, the same total time (61.6 s
  against 60.8 s), it decides edges in 72 of them, and 6 that needed the final search are now solved by the rules alone.
  Test: `dev/fuzz/fuzz_relshape175.js` (planted boards).

## V1.1.39

- **A new step, "Rectangles on both sides of a size wall"** (core v174, tag rel-place), for Boxy with walls that compare sizes
  (difference, smaller / bigger). The solver lists every rectangle each side of such a wall could be (a size the wall allows, no
  wall inside, no link on its outline) and keeps the pairs that fit together: the comparison holds, Size Separation / Mingle Shape /
  Heterogeneous / Mismatch hold between them, and every other size wall on their outlines leaves room for a rectangle across it
  (checked one level further). An edge that is the same in every pair left is decided. With a Maximum this narrows a diff wall a lot:
  diff 7 with a Maximum of 9 leaves sizes 1, 2, 8 or 9, and often a single shape. Pieces that could be bigger than 16 tiles are left
  alone. Test: `dev/fuzz/fuzz_relplace174.js` (planted boards).

## V1.1.38

- **A new step, "Compass side full"** (core v173, tag cmp-full). When a compass's piece already has as many tiles on one side as
  the compass's number for that side (none, for a 0), every tile on that side next to it is walled off under this name. These walls
  were made before too, but showed as "Already known" (a compass pair known apart from the start) or "Compass: reach"; only the name
  changes, the same walls in the same order.

## V1.1.37

- **"Solutions found so far" counts the held-back solution too** (core v172). The final search announces a solution it holds back
  for the step by step at once (event 'held'); the status line counts it, and a cancelled run keeps it.
- **Make unique's clock always counts up**: its status line ("Searching: ... · 12.3s") is redrawn every 100 ms, not only when a
  version gets solved.

## V1.1.36

- **The final search's status line counts the solutions found so far** ("· 3 solutions found so far ·", after the edges left open).
  With "Find all solutions" it counts every solution as it is found (V1.1.37 counts the held-back one of a normal run too).
- The rewrite list: that status line changed (you had kept it: it is back to check).

## V1.1.35

- **A cancelled run shows its solutions as the 200 cap does**: small cards "Solution 1", "Solution 2", ..., the only difference
  being a "Show more" button under the first two that shows all the others (instead of V1.1.34's large cards and 12 at a time).
- The rewrite list: the button's text changed ("Show {1} more"), its tooltip too.

## V1.1.34

- **A cancelled run shows every solution it found.** The first two stay large as before; a "Show more" button after them adds the
  others, 12 at a time, as small cards, until none is left (scroll down to see them).
- New texts on the rewrite list: the button and its tooltip (2 texts).

## V1.1.33

- **"Find all solutions" keeps what it found** (core v171). Since V1.1.20 the tilings of the final search were held back until that
  search ended (with one tiling, the steps that prove it come first). With "Find all solutions" the search goes on looking for every
  tiling, so a run cancelled before it ended said "0 solution(s) found" even when it had found many. Each tiling is now given as soon
  as it is found in that mode; the normal run (stop at two) is unchanged.

## V1.1.32

- **Areas of two pieces with a hole: each border has no wall end or two** (core v170). An area closed in by walls can have holes
  (inactive tiles, or a part closed in by walls). The wall budget of V1.1.29 counts each border (the outside and each hole), so
  one hole lets an area of two pieces have 4 wall ends, and two walls already touching its outside left 2 more: nothing was decided.
  With at most two pieces, going round a border the tiles change piece at each wall that touches it, so an even number of walls touch
  each border, and a border that no wall touches lies inside one piece and adds nothing to the budget. So each border has no wall end
  or exactly two (new step "Wall ends on each border of a closed in area"): with two, every other edge touching that border is a
  link; more than two is impossible. On the author's 15x15 puzzle (a 5x5 area with a missing tile in it, Minimum 11) the solver
  found nothing in 60 s before; it now finds the 14 border links at once and solves it in under 2 s.
- New texts on the rewrite list: the step's title, its explanation and its reason (3 texts). Its card is on the example review page
  (no example yet).

## V1.1.31

- **Areas of very few pieces: two colours and no lone corner walls** (core v169). The wall budget of V1.1.29 only counts walls; in
  an area closed in by walls that holds at most two pieces (e.g. 24 tiles with a Minimum of 11) much more is known, and the solver
  now uses it (new step "Two colors in a closed in area"):
  * each tile has one of two colours (its piece): two groups known apart from one same group are one piece, groups of different
    colours are different pieces (links and walls where they touch), and an odd ring of groups apart is impossible;
  * every inner corner of the area (four tiles of the area round it) has no wall or two: a wall never stops, branches or crosses
    another one inside the area. So two walls at an inner corner make its two other edges links.
  For an area of at most three pieces, the three-colour rule of "Color count" (a group apart from two groups that are apart from
  each other is the third one). Both were only used before when the whole board had two or three pieces.
  On 205 base-game puzzles: same verdicts, 43 more steps, time +1%.
- New texts on the rewrite list: the step's title, its explanation and its reason (3 texts). Its card is on the example review page
  (no example yet).
- Tests: dev/tests/solver/test_regioncolour169.js, dev/fuzz/fuzz_regioncolour169.js (oracle, boards of at most 2 or 3 pieces); the
  region-colour steps are also counted by fuzz_regionbudget168.js.

## V1.1.30

- **Solve links by dragging over the tiles.** In Solve marks mode, hold the left button on a tile and drag across the tiles: each
  wall spot crossed between two tiles gets a link mark. Hold the right button to take link marks off the same way. A fast move
  marks the tiles on the way; puzzle walls and wall marks are never replaced, and an inactive tile breaks the chain. The context
  menu is off on the grid in Solve marks mode. Clicking or dragging on wall spots works as before.
- One new text on the rewrite list (the hint line under the grid).
- Test: dev/tests/page/browser_test_celldrag_V1.1.30.js (real Chromium).

## V1.1.29

- **The wall budget of each closed-in area** (core v168). The wall budget ("Wall budget", euler-count) counted the walls of the whole
  board: the walls touching the border plus the branching points add up to at most 2*(pieces - 1). The same count holds for any
  area closed in by walls, with the most pieces that area can hold (roses or Solitude give it exactly; the sizes, Match, the
  board's count and the groups inside it bound it). So an area of two pieces has a single wall line across it, from border to
  border, and a trial wall that branches there fails at once. A wall that would go over an area's budget is a link (new step "Wall
  budget of a closed in area"); an area over its budget is impossible. The step also runs inside the trials and the search, which
  is where it saves the most time: a 10x10 test puzzle cut in four closed areas of two pieces each went from 69 s to 11 s.
  On 205 base-game puzzles (every 6th of the campaign): same verdicts, the step used 303 times on 63 of them, total time about 5%
  higher (the step's own cost, and a different solving order on a few puzzles).
- New texts on the rewrite list: the step's title, its explanation and its reason (3 texts). Its card is on the example review page
  (no example yet).
- Tests: dev/tests/solver/test_regionbudget168.js, dev/fuzz/fuzz_regionbudget168.js (planted tilings cut into closed areas, and the
  oracle on small boards).

## V1.1.28

- **Partial to solve marks.** After a cancelled run (Cancel or the time limit) or a "Not unique" verdict, a button "Partial to
  solve marks" adds a solve mark on every wall and link the solver proved during the run (the rule steps, the proofs by
  contradiction and the "Checked by search" steps: each holds in every solution, given the solve marks already there), and says how
  many. The next solve starts from them, so it does not prove them again. The tilings the search found are not used (they are
  examples, not proofs). The button shows only when there is at least one new mark to add, and goes away when the puzzle is edited.
  Solve marks are still never exported; "Clear solve marks" removes them all.
- New texts on the rewrite list: the button, its tooltip and the message (4 texts).
- Test: dev/tests/page/ui_test_partial_V1.1.28.js (Not unique and Cancel).

## V1.1.27

- **Fix: the same size-limit bug in Mingle Shape** (core v167). After the Mismatch fix of V1.1.26, every rule that compares the
  shapes or sizes of pieces was tested with finished pieces of 7 tiles (dev/tests/solver/test_mismatch166.js). Mingle Shape had the
  same bug: two neighbouring finished pieces of one shape of 7 tiles or more went through, and only the final search saw it. Mingle
  Area, Heterogeneous, Match, Gemini, Delta, polyomino clues, shape bans, the bank, Boxy, Non-boxy, Precision and Maximum were
  already right. The fix is at the root: a finished piece now has its own shape, whatever its size, in what every rule reads
  (it was "some shape of that size" above 6 tiles), so both rules say impossible at once.
- No change to the page's texts.

## V1.1.26

- **Fix: Mismatch now sees two finished pieces of the same shape, whatever their size** (core v166). Without a shape bank the
  solver lists the possible shapes of a group only up to 6 tiles; a bigger finished piece was never compared with the others, so
  on a 17x16 Mismatch puzzle a step closed a second 7-tile piece of a shape another finished piece already had, and the step by
  step went on. Now two finished pieces of one shape make the puzzle impossible at once ("a piece has no shape left that the other
  pieces do not already use", both pieces ringed). The final search was not affected (it checks every piece it places).
  Test: dev/tests/solver/test_mismatch166.js.
- No change to the page's texts.

## V1.1.25

- **Make unique can add a rose** (core v165). Every piece holds one rose of each type on the board, so an added rose makes one
  more piece: it is tried as a first change (like a modify) on the free tiles nearest to where the solutions differ. Only a type
  with fewer roses than another can take one (with a single type, that type). A puzzle that lost a rose now gets it back in one
  change. Not done: a set of roses, one of each type, added at once (dev/results/make_unique_v165.md).
- **Ties go to the version closest to your puzzle.** Between versions with the same number and kinds of changes, the one whose
  solution agrees most, edge by edge, with the puzzle's known solutions comes first (it was the one found first). On the 195
  base-game cases the fewest-changes version is the original puzzle again in 24 cases (V1.1.24: 22), has the original solution in
  34 (31), and keeps 88% of the original solution's edges on average (87%); it never needs more changes than in V1.1.24.
- No change to the dialog or its texts.

## V1.1.24

- **Make unique stays closer to the puzzle you meant** (core v164). Every version is built around one of the puzzle's solutions,
  and a one-change fix (putting back a removed clue, for one) is only found around a solution that agrees with yours at that clue.
  V1.1.23 used the first three solutions the solver found; a puzzle with hundreds of solutions rarely had the right one among them.
  Now every known solution is tried at the first level, the most central first (the one that shares the most edges with the others,
  the best guess of the author's), and the solutions that the non-unique one-change versions bring become new targets, round after
  round (up to 64, at most a quarter of the search on the first level). On 195 base-game cases (dev/results/make_unique_v164.md):
  a puzzle broken by one removed clue is fixed in one change in 56 of 61 cases (V1.1.23: 42 of 60), and the fix keeps 89% of the
  original solution's edges on average (86%); runs take a little longer (mean 64 s, median 14 s; 53 s and 10 s).
- No change to the dialog or its texts.

## V1.1.23

- **Make unique** (core v163). After a "Not unique" verdict, the button "Make unique…" opens a dialog: the clue types the solver may
  change (every clue, the four kinds of special walls, plain walls, links with custom rules, and the puzzle borders; "Use puzzle
  clues" takes the types the puzzle already has, borders excepted), whether it may Add, Remove and Modify (all three on), and the
  most changes it may make (5). Each add, remove or modify costs 1, a move costs 2; a modify keeps the clue type and changes its
  value (an area number, a polyomino's shape, a difference, a palisade's kind...), one direction at a time for a compass. A
  border change adds or removes one tile at the edge of the puzzle.
- How it searches: one of the puzzle's solutions is the target, the others are known rivals. An add whose value is read from the
  target keeps the target a solution and rules out the rivals that differ there; such changes are ranked by how many rivals they
  rule out and every version is solved for real (exactly one solution: kept; two: the second one joins the rivals). Modifies and
  border changes, which change what the solutions are, are tried as first changes. Level by level up to the limit, a few versions
  kept per level, then clues are removed from the unique versions while they stay unique. It ends with three versions, added to
  the list after the puzzle as "<name>-uniq1" (fewest changes), "-uniq2" (fastest to solve), "-uniq3" (slowest); ties go to fewer
  adds, then fewer removes, then the smallest modifies, then the first found. The same version is not added twice. Stop keeps what
  was found. Each version gets at least 10 s, or 3 times what the puzzle itself took; the search tries at most 400 versions.
  It runs in the solver's worker; it uses the puzzle as drawn, without the solve marks. Impossible puzzles are not handled yet.
- It is a search, not a proof of the fewest changes: on small boards with adds only, `fuzz/fuzz_unique163.js` also finds the true
  minimum by exact set cover and counts how often the search reaches it.
- **A solver fix** (core v163, wrong since core v138): two checks of the relation rules keep per-pass state (`relPassDom`,
  `derived`, `relRaised`), and a trial between them (a probe that propagates) replaced it; the snapshot did not keep it, so a
  later check could rule out a valid solution and call a puzzle with three solutions unique. The snapshot now keeps that state.
  Found by the make-unique fuzzer; test `tests/solver/test_reldom163.js` (fails on v162).
- Checks: `fuzz/fuzz_unique163.js` (planted boards with several solutions: every version returned has exactly one solution by an
  exact search, and by the oracle with plain walls, the changes replay to it, cost and types stay within the settings),
  `tests/page/ui_test_unique_V1.1.23.js` (the dialog, a run on the page thread, the new puzzles, Stop),
  `tests/page/browser_test_unique_V1.1.23.js` (the same in the worker, in Chromium), and the solver fuzzers on v163.

## V1.1.22

- **Match with two pieces: the orientation in the deduction** (core v162, rule "Exactly two pieces", match-iso). One piece is the
  other turned, mirrored and moved. The deduction now tries every such move the board allows, runs the rules in each, drops those
  that break, and decides the edges all the others agree on. Until now this was only done inside the exhaustive search. Base-game
  0960 (two roses, nothing else) is now solved by the deduction alone: 1.6 s instead of 13.6 s, no "Checked by search" step.
- **The two-piece search is a final search** (core v162). It lists every way to split the board in two connected parts; when one
  was left, it decided every edge at once, before the deduction had ended. It now runs once the deduction has nothing left, and its
  split comes back one edge per step like any final search (checked by the full rule checker first). It also no longer costs its
  8 s limit on puzzles it cannot help with (0960).
- Full base-game corpus: 684 s instead of 746 s for V1.1.21, every verdict unique, no wrong edge. 1138 (two pieces, area numbers
  and watchtowers): 7.3 to 10.2 s, its last edges are now steps instead of one decision.
- Checks: `fuzz/fuzz_matchcase162.js` (planted two-piece Match boards, every deduction against the oracle; with
  `FUZZ_OPTS='{"matchCaseFirst":true}'` the probe runs first: 366 match-iso decisions, none wrong), the two-piece fuzzers in the
  page's mode (`FUZZ_OPTS='{"edgeSteps":true,"noScan":true}'`), `fuzz_steps159.js`.

## V1.1.21

- **No more edge by edge scan** (core v160, `opts.noScan`; the author, 6 Dec 2026). Before the exhaustive search the solver used to
  try each open edge with a short search ("narrow searches"). Those proofs were "Checked by search" steps, the same kind the final
  search now gives one edge at a time since V1.1.20, so the scan is gone, and with it the "Skip to final solve" button. The status
  line while solving now says "rules and probes".
- **The edge steps are fast** (core v160):
  - The final search's proof is used even under a case split (common size, isometry, Gemini or shape cases): the search looked at
    every case and found one tiling.
  - What its path does not decide is not searched again: the search found exactly one tiling, so every open edge has that tiling's
    value. Each such edge is still its own step, in the scan's order, with the rules running again after it.
  - After each step the probes look only at the open edges next to what the step decided (V1.1.20 probed every open edge and ran
    the pair probes again: about 1 s per step on some puzzles).
  - The first clue search slice and, for Match, the first edge slice run early, as they did with the scan.
- Full base-game corpus (1,225 puzzles, 2 jobs, 120 s limit), against V1.1.19: 746 s in all instead of 865 s, median 0.13 s
  instead of 0.17 s, 8 puzzles over 10 s instead of 12, no time-out, every verdict unique and no wrong edge. 8 puzzles are slower
  (the worst: 1.6 to 13.6 s), 5 faster (the best: 23.7 to 5.5 s).
- "Show cases" is unchanged: it checks a step again from the position before it, however the step was found.

## V1.1.20

- **Every step, never the rest at once** (core v159, `opts.edgeSteps`; the author's rule, see CLAUDE.md). The step by step no longer
  ends with "The rest is found by search" deciding many edges in one go.
  - The deduction now always runs to its end before any exhaustive search (the search is a last resort): the checkbox "Ignore
    edge by edge if exhaustive would be faster" is gone. This is slower on some puzzles (in a sample of 50 base-game puzzles, three
    went from 1 to 10 s, 3 to 35 s and 6 to 45 s; the others did not change).
  - When the deduction has nothing left, the exhaustive search finds the verdict. Its proof then comes back one decision per step:
    on its way down to the tiling, the search tried the other value of each edge (or the other case of two clues: one piece or
    apart) and found nothing. Each of those is a "Checked by search" step (or a clue fact step), with the rules running again
    after each. When that proof cannot be reused (a case split above it), the open edges are tried one by one with a deeper search,
    whose time limit keeps growing.
  - "The rest is found by search" now only comes when the run is stopped (Skip to final solve, the time limit).
  - The replay of the steps goes on past the final stage.
  Checks: `fuzz_steps159.js` (oracle on planted boards, every decided edge and fact), and locally on the base game with the
  deduction weakened (95 puzzles, 301 steps, none wrong). Base-game 1434: its last 145 open edges are now 6 clue steps, 150 s in all.


- **The tap on an edge is taken out** (core v158 = v156 again). The author tried it: confusing and rarely useful. The page is
  V1.1.17 again with the new core number; the six texts it added left the rewrite list. `patch_core157.py`,
  `solver-core.v157.js` and `fuzz_focus157.js` (which now loads v157 itself) stay as a record.

## V1.1.18 (taken out in V1.1.19)

- **Tap an edge during the exhaustive search** (core v157, `opts.focusTest`). Once the solver is in the exhaustive search, a tap
  on an open edge marks it in dotted green and the solver looks at that edge alone for 2 seconds, in a second job, while the
  search goes on. It tries each value with the rules, then searches each way. If one way is impossible, the edge is decided (step "Checked at your request") and the solver goes back to its
  rules from there, out of the exhaustive search; if not, a note says so and the search goes on. For when the solver goes
  exhaustive too early and you can see the way in.
  Fuzz (`fuzz_focus157.js`): 900 boards, about 12,600 edges asked, no wrong answer. Tried in Chromium on base-game 0116: the
  edge proved in 0.7 s, the run left the exhaustive search and finished by logic (step 18 of 77 is the asked edge).

## V1.1.17

- **New rule: Grouping the roses, far links** (core v156, `rose-join`). The solver already listed every way to split the rose
  groups into pieces with one rose of each type, but used it only to wall off the groups that are never together. Now groups that
  are together in every way are one piece: a far link when they don't touch yet. The author's case: a group holding four of the
  five types whose only possible partner is a lone rose far away. On the author's "Where the water flows" (20x20) it puts every
  rose in its piece from the start.
  On the 182 campaign puzzles with roses: 145 s → 128 s in all, no verdict changed; base-game 0999 went from 9.4 s to 1.7 s.

## V1.1.16

- **New rule: Only some orientations** (core v155, `gemini-iso`). The two pieces of a Gemini wall have the same shape, so one is
  the other turned, flipped or moved. When the other steps find nothing more, the solver tries every such orientation that still
  fits (with propagation only) and decides the edges all the remaining ones agree on; when only one is left, the two pieces copy
  each other from then on: a tile added to one adds its twin to the other. It replaces "Both contain same parts" (gemini-line and
  gemini-anchor, now off), which only saw straight lines. The author's idea. Puzzles where two copies of one shape fill most of the
  board are now solved by logic: a workshop puzzle the solver could not finish in 90 s takes 5 s.
- **Piece sizes from the board's area** (core v155, `piece-sum`). When the number of pieces is known, their sizes add up to the
  board: the pieces of known size are taken off, and the rest goes to the others. One piece left takes all of it; two on both sides
  of a Gemini wall take half each (a difference wall N: (rest − N) / 2 and (rest + N) / 2); several linked by Gemini walls share it
  equally. No new step (the size rules use these sizes); a new reason: "the sizes of all the pieces add up to the whole board, and
  no size fits here". The author's idea. Base-game 1100 went from 15 s to 2.3 s, solved by logic alone.

## V1.1.15

- **New rule: No wall or two** (core v154, `loo-bri`). With Loopy and Bricky both on, every corner has no wall or exactly two (Loopy
  forbids one or three, Bricky forbids four), so the two colours of Loopy never alternate around a corner. Before, the two rules
  never met: at an inward corner of the outline Loopy knew "both inner segments alike" and Bricky "not both walls", and the "both
  links" in between was only found by the slow look-ahead. The author's idea. A 12x12 compass puzzle with both rules went from 15 s
  to 0.3 s; the 14 base-game puzzles with both rules from 29 s to 11 s together, two more of them now solved by logic alone.

## V1.1.14

- **Two-piece sizes** (core v153). With at most two pieces their sizes add up to the board (T tiles). A difference wall N then
  fixes both sizes: (T − N) / 2 and (T + N) / 2 (no fit: the puzzle is impossible); the bigger side of an inequality has more than
  T / 2 tiles and the smaller side fewer; a known size leaves T minus it to the tiles known to be in the other piece. These sizes
  feed the existing size rules (forced growth, reach, room). No new step; a new reason: "with two pieces, their sizes add up to
  the whole board, and no size fits here". The author's idea. Before, the solver only capped the bigger side of a difference wall.

## V1.1.13

- **New rule: The bigger and the smaller piece** (core v152, `two-sizes`). When there are at most two pieces (two roses of a type,
  ...) and the board has an inequality wall, one piece is the bigger one: every tile on the bigger side of an inequality is in it,
  every tile on the smaller side is in the other. The solver now uses the two-colour logic it had for palisades (each tile in piece
  A or B, a wall changes the colour) on any two-piece puzzle with inequalities, and joins far groups of the same colour. The author's
  idea. A base-game puzzle with two roses and seven inequality walls went from 7 s to 0.5 s, solved by logic.

## V1.1.12

- **New rule: Not enough room outside** (core v151, `apart-cover`). Two tiles known to be in different pieces (a wall, Gemini /
  Delta, two area numbers, ...) can't both be in one piece, so the tiles outside a piece hold one tile of every such pair. A piece that
  needs most of the board (an area number 26 on a 6x6) leaves only that many tiles outside: when they are only just enough, every
  other tile is in the piece (a far link), and a neighbour that would push more tiles out is behind a wall. The author's idea. A 6x6
  base-game puzzle with one area number and ten walls went from 14 s (exhaustive search) to 0.06 s, solved by logic; another
  (roses, watchtowers, Loopy) from 20 s to 7 s.

## V1.1.11

- **Faster switch to the exhaustive search** (core v150). The edge by edge scan tries each open edge in a short search and keeps
  it when that search fails. When none of its tests has proved anything yet, it now gives up after 12 tests in a row that run
  out of time (before: 60), and the exhaustive search takes over about 5 s sooner. Puzzles whose clues only fail once a whole piece is
  built (area numbers with Mingling, roses, watchtowers, Loopy, size walls) are the ones that gain; a scan that proves an edge early
  (Gemini, Delta, small Precision, a shape bank) runs as before. Base-game puzzles that reach the scan: 211 s -> 164 s in total, none
  slower, every answer the same. "Ignore edge by edge if exhaustive would be faster" off still runs the whole scan.

## V1.1.10

- **New rule: Turned copies** (core v149, `half-turn`). When the only pieces are two pieces of the same shape (Match, or a Gemini
  wall, with a Precision / Minimum / region limit that leaves room for two) and they fill a rectangle, one is the other turned half a
  turn around the centre (Theorem 28 of the author's notes on four congruent pieces in a square: a rectangle cut into two congruent
  pieces). So a tile and its turned copy are always in different pieces, and an edge is a wall exactly when its turned copy is one.
  The solver adds this to its two-colour reasoning for two-piece puzzles (the one palisades use). On a 10 x 10 Gemini + palisade
  puzzle it went from 49 s (nothing decided by logic, all exhaustive search) to 0.8 s with every edge decided by logic.
- Checked: new fuzzer `fuzz/fuzz_halfturn149.js` (1,500 planted rectangles, about 5,800 half-turn deductions, all against the brute-force
  oracle: none wrong, no verdict mismatch); solver tests 269/269; palisade, Match and Gemini fuzzers without mismatch.
- Three new texts on the rewrite list (the step's title and explanation, the failure reason). No example board yet (TODO.md).

## V1.1.9

- **The edge by edge scan is no longer cut off while it is making progress** (core v148). With "Ignore edge by edge if exhaustive
  would be faster" on (the default), the scan used to stop 18 s after it started, however well it was going, and the exhaustive
  search did the rest. A puzzle the logic solves at a steady pace in a bit more than that (a Precision 4 + Mingling puzzle: a
  decision at least every 2 s, the scan about 16 s here, longer on a slower machine) was handed to the brute force with a hundred
  edges open. The 18 s now count from the scan's last decision: it stops when it has gone 18 s without deciding an edge. On that
  puzzle the scan now finishes it every time (even with the limit cut to 5 s), where before a 12 s limit left 95 edges to the search.
  A scan that decides nothing stops as before; the 2 s exhaustive slice before the scan and the stop after 60 narrow tests in a row
  that time out are unchanged. No deduction change: solver tests 269/269, fuzz_edge40 / 41 and fuzz_planted120 no mismatch.
- To compare on the campaign: `GLIMMITH_CORE=dev/reference/solver-core.v147.js` against v148 with `tools/run_corpus.js`.

## V1.1.8

- **New puzzles are 6×6** (the New button, and the page opened with nothing saved), as in the game; Reset grid keeps the current size.
- **Dark mode:** the grid's + / − size buttons are dark on light. No text change, no solver change (core v147).

## V1.1.7

- **The grid keeps its place.** As in the game, the grid takes a fixed square space: a grid that is not square is scaled to fit it
  and centred, so the size buttons stay where they are when rows or columns are added or removed. No text change, no solver change
  (core v147).

## V1.1.6

- **Size buttons as in the game.** The eight size arrows of V1.1.5 are now small dark rectangles with + (add a row or column on that
  side) and − (remove it), wide and flat above and below the grid, tall and narrow beside it. Same places, tooltips and Ctrl+Z.
  No text change, no solver change (core v147).

## V1.1.5

- **Grid size by arrows.** The Width and Height boxes are gone: eight arrows around the grid, two per side, add a row or column on
  that side (outward arrow) or remove the one on that side (inward arrow). Every clue, wall and solve mark stays where it is on the
  board; only what sat on a removed row or column goes. Sizes stay within 1 to 20 (an arrow that would go past is greyed out). Each
  click is one Ctrl+Z step. The shape editor keeps its own size boxes.
- **Stored solution after a change.** A game file's own solution is kept when the puzzle is changed, but "Show the file's solution"
  then says "(the puzzle has been modified since)", and the status line no longer compares the solver's answer with it.
- Ten new texts on the rewrite list (the eight arrow tooltips and the two "modified since" texts).
- Browser test: `dev/tests/page/browser_test_resize_V1.1.5.js`. No solver change (core v147).

## V1.1.4

- **Autosave works in a browser.** The page saved through a storage that only existed where it was first made, so in a browser it said
  "Autosave unavailable" and a reload lost everything. It now uses the browser's own storage (IndexedDB, else localStorage): after a
  reload or a new visit the puzzle list comes back with every change, and the puzzle open last is open again (with its shape bank,
  Omits, rules, limits and solve marks). Saved data belongs to one browser and one page address: the public page and a copy opened
  from disk keep separate lists, and a private window forgets on closing. The undo history is not saved.
- Browser test: `dev/tests/page/browser_test_autosave_V1.1.4.js` (from disk and over http; also Ctrl+Z, Ctrl+Z, Ctrl+Y, Ctrl+Y ends
  exactly where it started). No solver change (core v147).

## V1.1.3

- **Ctrl+Z undoes** the last change of the puzzle, **Ctrl+Y (or Ctrl+Shift+Z) redoes** it (Cmd on a Mac): walls and wall rules, clues,
  empty tiles, solve marks, the Reset grid button, rules, the shape bank, Omits, the solver limits. A burst of changes (a drag, a typed
  number) is one step. Each puzzle of the list keeps its own history, every step, for as long as the page is open. In a text field
  Ctrl+Z is the field's own undo. The key list under the grid names both keys (two new texts on the rewrite list).
- Page test: `dev/tests/page/ui_test_undo_V1.1.3.js`. No solver change (core v147).

## V1.1.2

- **The "this might take longer than expected" note** (which asks to send the puzzle to nittneuk) now shows after **30 s of exhaustive
  search**, counting only the time actually spent in it (the author: a solver steadily going edge by edge is not missing a logic step;
  one stuck in exhaustive search may be). Before, it came after 15 s counted from the first exhaustive slice: the page's Solve starts
  with a 2 s exhaustive slice, then runs the edge by edge scan, and all of that scan was counted as final search. The same fix applies to
  the status line (it said "final exact solve" while the scan ran) and to the closing "It took ... with ... being the final search".
- Core v147 (`dev/build/patch_core147.py`): each exhaustive search slice is announced (`{ type: 'search', on }`); no deduction changes.
  Checked on a difficulty 7 campaign puzzle in Chromium: 31.5 s in all, 16.2 s of it exhaustive; with the threshold lowered to 5 s
  the note came 5 s into the search (at 20.7 s), not at 6.6 s.

## V1.1.1

- **Far joins come last** (core v146, the author: "edge by edge is always faster / easier to see"). A join of two groups that do
  not touch ("Far link": labels, two area numbers, the only path, shapes across Gemini walls, ...) waits until no other rule has
  anything left, and the pair probes run after the edge by edge scan (then the scan once more if they decided something). The
  deductions are the same, only their order changes: on the 1,225 campaign puzzles 0 wrong edges, the same time for the deductions,
  and the first far join comes later. The first clue search moves with the pair probes (they feed it). With the page's settings on
  the hardest campaign puzzles: difficulty 6 (87) 166 s -> 168 s, difficulty 7 (41) 149 s -> 165 s (one puzzle 31 s -> 49 s: its clue
  search now waits for the edge by edge scan), no verdict changed, 0 wrong edges. Every fuzzer: 0 problems.
- **Rule examples and "Show cases" are back** (out since V1.0.63): "Show example" / "Show all examples" (95 rules, 129 tiny boards,
  rebuilt for core v146; new lines for the rules added since) and "Show cases" on steps proved by trying the other way. Their texts
  are back on the rewrite list (137, in their own section "Rule examples and Show cases"); the example titles of far joins are the
  step titles ("Far link", "The only path").
- **Import**: a custom rule named in a puzzle's description is found for the player's own puzzles too (a friend of the author: Fast
  import missed the Wally of a puzzle he made). The same puzzle twice in one import passes its title, author and rules to the copy
  kept; a metadata file with another header is read; one that reads no way is searched for the rule names only.
- **Delete / Backspace** remove a plain wall too.

## V1.1 (stable)

V1.0.66, renamed: the author called it stable on 2 Dec 2026, with the rewrite done. It replaces V1 as the public page (`index.html` on
`main`, plus `glimmith_solver_V1.1.html` there); `glimmith_solver_V1.html` stays as the link to V1. Nothing in the file changed (the
solver core banner still names V1.0.66, core v145). Next versions: V1.1.1 (the rule examples and "Show cases" come back, see
`TODO.md`), V1.1.2, ...

## V1.0.66

The last 21 cards of the rewrite list, in the author's words (`dev/build/rewrites_V1.0.66.json`, `typos_V1.0.66.json`): the rewrite is
now done (`node dev/tools/rewrites/repo.js status rewrite`: nothing left). Core v145 (`dev/build/patch_core145.py`):
- Gemini / Delta placements are named for the wall that decided them (`delta-place` next to `gemini-place`), so each gets his wall
  and link texts.
- The Heterogeneous "never three walls at a corner" step goes: with two possible sizes there are at most two pieces, and the
  two-piece logic already covers corners (400 random Heterogeneous boards: the same results and deductions with and without it).
- The Solitude count reason is split into his two texts (two symbols in one piece / a piece with no symbol).

Page: "Checked by contradiction of the other way" on steps proved by trying the other value; a full stop for the dash in the slow
search notice. Holding L now places links like a wall drag (puzzle links and solve-mark links): the first spot is toggled as before,
then every wall spot the pointer passes gets the same (only empty spots, or only links when removing), and key repeat no longer
makes it flicker (`dev/tests/page/browser_test_linkdrag_V1.0.66.js`, Chromium). The time line no longer counts a final search when
the edge-by-edge stage had already decided every edge (it said "0.02s being the final search" when none ran).

## V1.0.65

The end of the author's rewrite pass: 179 more of his texts on the page (his wording, typos only fixed:
`dev/build/typos_V1.0.65.json`), the reason texts included (core v144: texts only, plus one reason no one could see removed), his
notes carried out (wall and link versions of several steps, "Gemini: the one line that can match" shown as the Gemini line step,
shorter setup files), a comma instead of a dash in the result line ("Unique, ...", "Impossible, ...", "Not unique, ..."). 21 cards
wait for his answer on the rewrite page (questions and "where is this shown").

## V1.0.64

The author's rewrites (145 texts, his wording; only his typos fixed, listed in `dev/build/typos_V1.0.64.json`) and his notes: steps
merged under the title and text he chose (the Minimum variants of growth and reach, the way to a rose / a symbol, Mismatch same
shape, the Loopy poking-in corner, the closed-in areas), Wally's own "Exactly two pieces", walls and links of "Which piece each tile
belongs to" told apart, "Combined rules" and a few points of the rules footer removed, a shorter Fast import box, and the "Name steps
by logic" checkbox gone (steps always show their own title). Five of his texts wait for his answer to a question (on the rewrite
page). No solver change (core v143).

## V1.0.63

The rule examples ("Show example", "Show all examples") and "Show cases" are out of the page until V1.1.1 (the author's call: they
are not part of V1.1). Everything that was removed is listed in `dev/build/patch_ui_V1.0.63.py` and kept in git history; `TODO.md`
says how to bring them back, their page tests wait in `dev/tests/page/parked_V1.1.1/`, and their 136 texts left the rewrite list.
No solver change (core v143).

## V1.0.62

Every text on the rewrite list is now one a user can see. A check of the 460 listed texts found 11 that could never reach the screen;
they are removed from the page (core v143): the step "Two groups, two pieces" (never produced), the step texts of "Heterogeneous: a
size is used once" (only ever a reason for a failure, which has its own text), and seven reason texts of steps that never fail and
always show their own text (Mismatch same polyomino / same shape, Size Separation and Mingle Shape same size / different sizes, the
pair probe). The lines-of-the-same-length step is now always "Gemini: lines of the same length", as the author asked (it is
Gemini logic; it still runs only with Wally on). No deduction changes.

## V1.0.61

* **Loopy and palisades** (core v142): with Loopy the tiles have two colours (a wall changes the colour, an open edge keeps it). A
  palisade tells which of its sides are walls, so it also tells the colours round it: across a straight 2 the same colour, across a
  corner 2 different colours. The Loopy colouring now follows these too, in its own step "Loopy: palisade colours". On the
  author's Divergence (19x19, Loopy and palisades) that step decides 216 edges, and the solve takes about half the time.
* **Compass walls** have their own explanation: before, a wall decided by a compass showed the sentence written for a link.

On the 1,225 campaign puzzles: all unique, no edge decided wrongly; "Loopy: palisade colours" decides 694 edges in the 16 puzzles
with Loopy and palisades, 78 more edges are decided at once, 680 s instead of 759 s (`dev/results/corpus_run_v142.*`).

## V1.0.60

What each clue says about the size of its piece is now gathered in one place, clue by clue (cores v136 to v141, the full list in
`dev/build/size_sources.md`):

* **The clue size table** (v137): every tile keeps the smallest and largest piece its clue allows. Palisades (k open sides: at least
  k + 1 tiles; a 4: one tile; a 3 whose open sides only lead to 3s: at most 2) and compasses (their exact minimum, and now their
  maximum from the board, v136) are written there once, and every step that reads sizes sees them.
* **Match** (v136, v137): every piece has the same size, so any tile's size range, or a clue anywhere (a palisade 0 means every piece
  has at least 5 tiles), narrows the common size.
* **Compass groups** (v138): once the group holds tiles, the tiles still missing north and south (and west and east) are all new
  tiles, so the piece needs at least that many more.
* **Roses** (v139): a group with a rose that still lacks a type needs the tiles of its shortest way to a rose of that type.
* **The reach cap** (v140): a group can only become as big as the tiles it can still reach; this now feeds Match, Heterogeneous and
  Size Separation for every group (it was only for groups on size-comparing walls).
* The steps say which clue asks for the tiles (v141): "Compass: the piece has to go this way" and "Roses: reach" rather than the
  plain forced growth / reach.

On the 1,225 campaign puzzles: all unique, no edge decided wrongly, 47 fewer edges left for the final search (Zone1/0227 is now
solved by the rules alone), 78 more edges decided at once, 759 s instead of 798 s (`dev/results/corpus_run_v141.*`).

## V1.0.59

Three steps the author found redundant are removed (core v135): "Palisades side by side", "Two polyominoes of the same shape, two
pieces" and "Must still fit the shape". Switched off on the 1,225 campaign puzzles, none of them decides an edge the other steps do
not decide anyway. (On hand-made boards with two palisades corner to corner, the first one decided a few edges before the probes;
the probes now find them.) Their step texts and "Show example" boards go with them, so the example numbers after them move up.

The two-colour step view of V1.0.58 now follows the author's wish: nothing is coloured before the solver knows something. A tile is
coloured once a link puts it in a group, as on every puzzle, and the group takes blue or orange as soon as known walls and links tie
it to the outline (Loopy) or to the first group (two pieces); until then it has a colour of its own. With Loopy most colours appear
at "the outline is linked".

## V1.0.58

Two colours in the step-by-step view (the author's idea). With Loopy the walls form loops, so every tile is one of two colours (the
outside being one of them); in a puzzle that can have only two pieces, each piece is a colour. A wall between two tiles changes the
colour and a link keeps it: that is how the solver reasons there (Loopy two colours, colour count). The step view now shows it: a tile
is coloured blue or orange as soon as a chain of known walls and links ties it to a tile of known colour (with Loopy the outline,
blue; with two pieces the first coloured group), instead of one colour per group. The start step says what the colours mean (two
new texts on the rewrite list). Test: `tests/page/ui_test_twocolours_V1.0.58.js` (two synthetic boards).

## V1.0.57

The solver's rules run in the author's order (core v134). When several rules could decide something at the same moment, the solver
used to take the first one in the order the code was written in (cheap rules first). The author compared 235 such moments from the
campaign on a comparison page and ranked the rules by which one a person would naturally see first (`dev/tools/rule_order/`,
`order_2026-11-26.md`). The rules are now numbered blocks run in a table order built from that ranking
(`dev/build/step_order_V1.0.57.json`): Bricky, the rose pairs, area numbers in closed-in areas, watchtowers and the size walls come
early; Forced growth and Reach in the middle; the wide searches (every place a shape fits, one connection between two sides, the
compass placements, Gemini / Delta, roses narrow passage, the walls that compare sizes, the wall budget) last. The step-by-step
view now follows that order. On the 1,225 campaign puzzles all are still unique, every step agrees with the stored solution, the
time is the same as V1.0.56 (680 s against 653 and 682 s in two V1.0.56 runs), and the probes leave 51 more edges (of 88,000) to
the final search. All fuzzers agree with the oracle. One fix during the work: the sizes that the walls comparing sizes leave each
group are now worked out before the area-number rules that read them (in the first build of this order 24 puzzles came out
impossible; the stress test in `dev/tools/rule_order/stress.js` moves every block to the front and to the back without a problem).

## V1.0.56

The proofs by contradiction try the most promising edges first (core v133). Before, every round tried the open edges by their
distance to a clue. Now each edge gets a score: a clue on one of its tiles, a special wall (palisade, gemini, size wall...), a tile
whose piece size is known, a decided wall or link beside it, or a watchtower at one of its ends all raise it, and a clue on both
tiles lowers it. The weights were tuned on 150 campaign puzzles (10 per zone and difficulty 1 to 5) and then checked on all 1,225:
the same answers, 5% fewer proofs by contradiction (4,314 to 4,108, most of the gain on difficulty 4 and 5), and about the same
time. The corpus run on core v133: all 1,225 unique, 13.9 min of solver time (13.7 min on v132). All fuzzers agree with the
oracle. Only the order changes: every edge is still tried until a round decides nothing, so the solver finds what it found before.

## V1.0.55

The V1.0.54 reach check now also tightens the size limit that walls comparing sizes (inequalities, differences, delta, gemini) give a
piece: the tiles a group can still reach no longer count groups that would make the piece too big (core v132). The fuzzers for those
walls agree with the oracle; the 1,225 campaign puzzles are all unique, in the same time.

## V1.0.54

Smarter reach (core v131). The reach rule (a group must still be able to reach enough tiles for its piece) walked through the tiles of
other groups as if they were free. A piece that holds a group and one tile of another group holds that whole group, so when the
group, the tiles on the way and that other group together are more than the piece may have, the walk now stops there. On the
author's "Dungoen" (precision 17) a group whose lower way out led through one free tile into finished pieces was proved by trying the
other way; reach now sees it directly: 21 s -> 1.3 s, 76 -> 34 edges proved by trying the other way, 9 -> 0 by search. All 46 fuzzers
agree with the oracle; the 1,225 campaign puzzles are all unique, in the same time.

## V1.0.53

Clearer "Show cases" (the pop-up of a step checked by trying the other way):
* the choice the solver tries is drawn as what it is, a red wall or a red link (it was a yellow outline of its two tiles with a dashed
  ghost on every frame);
* when the tried choice closes in an area that pieces of the allowed sizes can not cover, the red ring is now around the smallest such
  area, whole (core v130). It rang the first area in board order cut to 60 tiles, so on boards like a precision-17 "dungeon" it ringed
  the top-left corner, far from the tried wall.
Only the newest page is kept in the repository from now on (git history has the older ones); the tests find it on their own.

## V1.0.52

Solve marks. While making a puzzle you often already know some walls and links (a part you have checked, independent of the rest).
The **Solve marks** button (beside Clear all symbols) turns on a mode where a click on a wall spot puts a wall mark, L a link mark,
and a second click (or Backspace) removes it; tiles can not be changed by mistake in this mode. Marks are drawn in their own colour,
are not part of the puzzle (kept with it in the page, never exported) and **Clear solve marks** removes them all. Check Uniqueness,
the step-by-step and Show cases take them as given, so the solver only checks the rest; the result then says how many marks it took
as given (it holds only if they are right). New test: `dev/tests/page/browser_test_solvemarks_V1.0.52.js`.

## V1.0.51

The page no longer freezes while the solver works. The solver now runs in a Web Worker (its own thread), made from the page's own
solver code (still one file, nothing downloaded), and sends each thing it finds to the page at once. Before, one long solver step
(a propagation pass, the probes, a final-search node) blocked the page for seconds: no progress shown, Cancel only after the step.
Measured in Chromium with the page opened as a file: the longest freeze went from 3.1 s / 3.5 s to about 30 ms on the slow
campaign puzzles, at the same solve times; Cancel now takes under 0.1 s (was up to 5 s). Where a browser does not allow the worker,
the page solves as before. The solver itself does not change (core v129). New test: `dev/tests/page/browser_test_worker_V1.0.51.js`
(Playwright + Chromium).

## V1.0.50

Two more steps go (core v129): matchCover (a Match size is kept only if some shape of it can cover every tile) and reachCompass (the
reach count does not pass through a compass group that cannot join). Each decided a few edges on a single campaign puzzle (1 and 2
edges) and nothing elsewhere; without them both puzzles are still solved, unique and as fast. No page text changes.

## V1.0.49

Simpler solver (core v128): seven steps that the base game never needs are gone. A rule ablation (`dev/tools/rule_ablation.js`,
`dev/results/rule_ablation_v127.md`) turned each step off in turn on the 1,225 campaign puzzles. These seven never decided an edge
that the other steps miss, and none of them, alone or together, makes the final search slower: areaColourReach, boxAfterRel,
boxAllProbe, compassCap, reachParts, splitGrow, mingleConnect (its reason text goes with it). All 1,225 puzzles are still unique,
in the same time. Kept although they also decide nothing on their own: crossMark, regionMerge, matchIso, matchIsoK, matchShape,
matchSplit (without them the final search times out or is much slower on some puzzles), basicFirst, areaPair and sameLinksEarly
(they are there for the step-by-step: the author's rule order, and links shown at once), and the Wally steps (no base-game puzzle
uses Wally).

## V1.0.48

One more speed fix (core v127). The compass tile probes (join a tile to a compass's group, propagate, a contradiction = that tile
is not in the piece) may take 400 ms per propagation pass on small boards. With the rules added since, each trial goes further, so
they no longer finished in one pass: on a base-game compass puzzle they ran 400 ms on five passes and found nothing (6.5 s, core
v97 4.0 s). They now get 400 ms per solve in all. On the 54 small compass puzzles of the base game only that one changed (6.5 s ->
4.0 s, same edges decided).

## V1.0.47

More speed, from the puzzles that were still at least twice as slow as with core v97 on the same machine (core v126; the same
deductions, checked on the fuzzers and the full base-game run):
- The shape of a finished group beside a Delta or Gemini wall was worked out again on every propagation pass; it is now kept.
- The size count (which sizes are used up, run for every puzzle since the piece count of V1.0.24) worked out each group's one
  possible size again for every size; now once per group.
- The reach cap (V1.0.18) and the label-join (V1.0.6) still run in the steps and the probes, where they decide edges, but no longer
  inside the final search, where they made it visit more nodes (a base-game puzzle 9.9 s -> 2.0 s).

## V1.0.46

Speed fixes found by comparing the full base-game run with the author's last run (core v125). Checked on the fuzzers and the full
base-game run (1225 unique; on the same machine the median puzzle is 1.09x the time of core v97, `dev/results/timing_v125.md`).
- On compass puzzles, a check asks whether a piece can still reach a rose of each type it needs while adding no more tiles than
  its compass still allows on a side. It started from every tile of the piece at no cost. Since the label-join step of V1.0.6, a
  piece can be known to hold two tiles that do not touch yet, and the check let the far tile act as a free starting point, as if
  the tiles linking the two cost nothing. It now starts from one part, and every other part must be reached within the compass's
  count too (also when the far part already holds the rose that was needed). Not inside the final search, where it cost more than
  it saved. On a base-game compass puzzle the steps now decide every edge in 0.1 s instead of 15 s.
- On a puzzle with roses of one type, the clue search gets 20 s before the other searches take turns (it was 10 s). A base-game
  rose puzzle needs about 15 s of it on a slower machine and took 34 s; now 19 s.

## V1.0.45

A speed fix found by the full base-game run (core v124). Propagation runs passes until nothing changes. Since core v108, a trial
inside a pass (assume a join, propagate, undo it) could leave behind the flag that says "a tile's sizes or shapes changed", so the
pass looked changed although nothing outside the trial was, and propagation ran its cap of 1000 passes. On a base-game compass
puzzle the first propagation took 7.9 s instead of 0.08 s. The flag is now saved and restored with the rest of the state. Only
the passes that changed nothing are gone (checked on the fuzzers and the full base-game run).

## V1.0.44

A SAT final search for Match (core v123; the idea comes from ham's solver, https://github.com/ham883/glimmith-solver):
- The deduction steps run as before, so the step-by-step shows the same steps. When they stop on a Match puzzle, the exact final
  search is now a SAT search (a small solver written into the page, no library, no network) instead of the piece search, which had
  to guess a whole first piece. One case per piece size; every piece is the first piece moved by one of the 8 orientations; the
  proved walls and links, palisades and area numbers are part of the problem; every tiling found is checked by the full rule checker
  (one that breaks any rule is thrown out and the search goes on). On a Match puzzle the author sent (four pieces of 35 tiles,
  8 solutions) the final search takes about 25 s instead of more than 15 minutes.
- Boards cut into very many small pieces keep the old final search (the SAT problem would be too big).
- New credits.
Checked by `dev/tests/solver/test_matchsat123.js`, `dev/fuzz/fuzz_matchsat123.js` (every solution compared with the old final search,
the exact search and the independent oracle) and the Match fuzzers.

## V1.0.43

Two steps a person sees first (core v122; the author's rule-order notes in `TODO.md`):
- **Known to be different, first.** Two groups with a wall between two of their tiles are different pieces, so every other open edge
  between them is a wall. It is now checked at the start of every pass; before, another rule that also walled such an edge got the
  credit (a watchtower on a watchtower puzzle the author sent).
- **Two area numbers, one piece** (new step). In an area closed in by walls, two groups whose area numbers add up to more than the
  area's tiles can not be two pieces: equal numbers are one piece (shown even when they do not touch yet), different numbers are
  impossible. Before, the solver found this by trying the other way (two 8s in an area of 13 tiles).
Checked on every fuzzer that covers these rules and `dev/tests/solver/test_order122.js`.

## V1.0.42

**More colours in the step-by-step.** A new group took the first free colour; pieces finished fast free it again and again, so most of
a puzzle could end red (the starter example "Non Unique": red on 1146 of 1745 coloured tiles over its steps). The colours are now
handed out in turn (the one after the last given, skipping those still held by unfinished groups): the same example uses all 25
colours, the most used one on 162 tiles. Test: `dev/tests/page/ui_test_colorturn_V1.0.42.js`.

## V1.0.41

**"Show more" in the contradiction viewer.** Every case in the "Show cases" pop-up (what the solver tried, and why it fails) has a
"Show more" button. It opens, inside the case, a small step-by-step that leads to the impossible moment: first what was tried (marked
in red on the position before the step), then each rule that fired from there, in order, with its own title and explanation and the
edges it decides outlined, and last "Impossible here": why it fails, with the tiles ringed in red when the check knows them. Previous /
Next buttons and a counter, as in the main step-by-step; "Show less" folds it. Test: `dev/tests/page/ui_test_casewalk_V1.0.41.js`.

## V1.0.40

**The step-by-step numbers a run of the same rule as one deduction.** The solver applies a rule pass after pass, and each pass made its
own step; a step that finishes several pieces is shown in parts (V1.0.6), and each step numbered its parts on its own. So a puzzle
solved by one rule all along showed "part 1 of 6" .. "part 6 of 6", then "part 1 of 2" again, and so on. Now consecutive steps of the
same rule are one run, "part 1 of N" .. "part N of N"; only the first part explains the rule, the next ones say they continue it
("finishes this piece" only when that part does). Test: `dev/tests/page/ui_test_stepruns_V1.0.40.js`.

## V1.0.39

**Fast import has one way: the setup file.** The box gives a setup file for Windows (`glimmith-setup.bat`, junctions) and for Linux
(`glimmith-setup.sh`, symbolic links; run `sh glimmith-setup.sh`). Each makes a folder `Glimmith puzzles` next to itself with the
links `downloaded` (Steam workshop puzzles) and `made` (your own puzzles); nothing is copied or moved. Choose that folder once: Chrome
and Edge remember it (one click from then on); other browsers ask for it each time. The rows for the game's own folders, "Read once"
and the "Folder blocked?" help are gone. On Linux the game runs through Proton, so the script finds your own puzzles in the game's
Proton prefix (`steamapps/compatdata/4160210/pfx/.../AppData/Local/Geri/Saved/workshop`), in the usual Steam places (the Flatpak one
too). The Linux script was run here on test folders; whether Chrome on Linux follows the links when it reads the chosen folder is not
tested yet. Test: `dev/tests/page/ui_test_fastsetup_V1.0.39.js` (replaces `ui_test_fastimport.js`).

## V1.0.38

**Fast import in one click, also for the game's folders.** Chrome and Edge refuse to remember folders inside Program Files and AppData,
and both game folders are there, so Fast import asked for them every time. The Fast import box now has a **setup file**
(`glimmith-setup.bat`, made by the page): put it in any folder and double-click it. It makes a folder `Glimmith puzzles` next to
itself with two links (Windows junctions): `downloaded` to the Steam workshop puzzles and `made` to your own. Nothing is copied or
moved, deleting the folder deletes only the links, and no administrator rights are needed. Choose `Glimmith puzzles` once in the new
row of the box; from then on Fast import reads both in one click. Browsers that can not remember folders (Firefox, the VS Code
browser) do not see the setup and are told the folders are read each time. Test: `dev/tests/page/ui_test_fastsetup_V1.0.39.js`.

## V1.0.37

- **Colours in the step-by-step for every linked group** (the author's request). A group of tiles gets its own colour from the step
  that links two of its tiles (before, only when a fact joined tiles that do not touch); groups that meet keep the older colour, a
  finished piece keeps its colour.
- **"Far apart, but one piece" only when the groups really do not touch** (core v121). On a compass puzzle the step-by-step said two
  tiles were far apart while they touched through a compass tile already linked to one of them; such a join now shows as the plain
  link between the two groups, with the rule that found it.

## V1.0.36

**Bug fix: a valid puzzle could be called impossible** (core v120; the author's report). Since V1.0.25 each pass of the propagation
narrows the tile sizes with the bounds it found. A step that runs a nested propagation (a probe, for instance) must not hand its
own bounds to the outer pass: the fix for that (one frame of bounds per propagate call) went into the reference core of V1.0.25 but
not into the page, so from V1.0.25 to V1.0.35 the page could narrow sizes with the wrong bounds and say "impossible" (here with
compasses and Mismatch) about a puzzle whose solution is valid. The tests run the reference core, so none of them saw it.
- The page now has the fix; its solver core is the same code as `dev/reference/solver-core.v120.js`, which is now written from the
  page itself (`patch_ui_V1.0.36.py --reference ...`).
- `dev/tests/page/ui_test_core_sync.js` fails on any difference between the page's core and the newest reference core.
- Audit on core v120: every fuzzer (44) run; the only reports were fuzzer artefacts (`fuzz_oracle.js` compared with an oracle list cut at
  100000 tilings: fixed; `fuzz_area27.js` one planted board the oracle itself rejects, the same on v104). On the same planted boards the
  V1.0.35 page core failed 188 times in 1000 (false "impossible" and wrong deductions), v120 0 times in 1500.
- `dev/fuzz/fuzz_planted120.js` runs the whole solver with the page's settings on planted tilings that obey every clue and rule on
  the board, and fails on any "impossible", any rule or probe deduction that disagrees with the planted tiling, or a "unique" that
  is not the planted tiling.

## V1.0.35

Wally: the dead-end budget along the link counts (core v119; the author's idea). With Wally every piece is a path, so the board has
at most 2 dead ends per piece (a piece of one tile counts as 2). When the number of pieces is known or capped (maximum number of
pieces, Heterogeneous, roses ...) and that many dead ends are already known, the budget is spent: no new dead end is possible, so
every tile must get exactly as many links as it can still get (1 at a dead end, 2 elsewhere). Since V1.0.3 the solver only linked
a tile that needed all its open sides. Now it tries each open edge both ways on the link counts alone, following the chain of
forced links and walls: a wall that ends with a tile short of links (a dead end the budget can not pay for) is a link, and a link
that ends with a tile over its count is a wall. On the author's 12x12 Wally + Heterogeneous puzzle the deduction now decides all
173 edges (108 before, the rest by search). Checked by `dev/fuzz/fuzz_wallybudget119.js` (planted Wally boards, piece count given).

## V1.0.34

The author approved refactoring step 8: the step-by-step view now names each step of a shared step by that step and by the rule
that gave the fact ("Forced growth, from the roses"), by default. The "Name steps by logic" box starts ticked; unticking it brings
back each rule's own title and is remembered in the browser. The new names are on the rewrite list (V1.0.32).
Core v118: the author dropped step 3, so the Size Separation relation of v115 (off by default, no gain) is removed.

## V1.0.33

The rest of refactoring steps 2, 3 and 6 (cores v115 to v117); nothing the page shows changes.
- **Gemini shares the shape list** (v116, step 2). A Gemini wall means the same shape on both sides, so the shapes ruled out on one
  side are ruled out on the other, and the two sides keep only the sizes both can have. With this, the bank, polyominoes, Mismatch,
  Mingle Shape, Delta and Gemini all work on the one shape list of each tile (v108).
- **The box per tile cuts the placements** (v117, step 6). The shared placement decision drops the places that leave the group's box.
  With v116, the Gemini / Delta campaign puzzles decide 1365 -> 1428 edges before any search, in the same time.
- **Size Separation as a relation on the walls** (v115, step 3). Every wall between two groups can be fed to the size-comparison step
  as "sizes differ". It is sound but decides nothing new on 146 campaign puzzles and is 4 to 7% slower, so it is off by default
  (`opts.sizeSepRel`). The shape half (Mingle Shape as a Delta on every wall) was tried earlier, with the same result.

## V1.0.32

Refactoring step 8: step names that follow the logic, behind a switch that is off by default. The step-by-step view has a box
"Name steps by logic": ticked, a step of a shared step is titled by it and by the rule that gave the fact ("Forced growth, from the
roses", "Reach, from the compasses", "Closed-in area count, from Match", ...; from `RULE_FAMILY`, core v114). The explanation under
the title stays the rule's own. Unticked (the default), the page shows the step titles as before: the new names are on the author's
rewrite list, and he decides whether they become the default.

## V1.0.31

Refactoring steps 5 to 8 (cores v111 to v114); nothing the page shows changes.
- **One forced-growth step** (v111). Size, Minimum, roses, Solitude and now Non-boxy share one loop: one function says what a group
  still lacks (`growNeed`), and a group with one way out takes it. The reach look-ahead was already one loop; compasses keep their own
  region analysis (it works on whole groups with a budget per side).
- **A box per tile** (v112). Each tile keeps the columns and rows its piece must fit in, from the size cap, Boxy and the compasses;
  the reach searches skip the tiles outside it. Sound, but it decides almost nothing new on the campaign puzzles (compass
  categories: 5169 -> 5169 edges before any search, same time).
- **One corner-pattern checker** (v113). Bricky and Loopy had their own copies of the corner table and of three corner checks; now one
  table and one set of checks, each rule given as the numbers of walls it forbids at a grid point (4 for Bricky, odd for Loopy). Same
  steps as before on 300 random Bricky / Loopy boards. Palisades and Wally already shared their tile step.
- **Step families** (v114). `RULE_FAMILY` gives, for each step tag, its shared step (forced growth, reach, closed-in area count,
  placement, corner pattern) and the rule that supplied the fact. It is the groundwork for "one step name per shared step" ("Forced
  growth, from the roses"); the page keeps its current step names until the author approves the new ones, since they are on his
  rewrite list.

## V1.0.30

One count step for the areas closed in by walls (core v110, refactoring step 4). Roses, Solitude, Match, the allowed sizes and the
board's number of pieces each had their own closed-area step; they all ask how many pieces such an area holds, at least and at most.
Now each rule only gives its bounds, and one step combines them: none left is impossible, at most one means the area is one piece,
and as many as the area has groups means every group is a piece of its own (new for roses, Solitude and Match: "Closed-in area: one
piece per group", on the rewrite list). Same edges decided on 318 campaign puzzles (seven categories), 944 s -> 931 s.

## V1.0.29

One shared placement decision (core v109, refactoring step 2). The placement steps (polyomino, shape bank, Match, Mismatch, Boxy,
Gemini, area numbers, compass boxes) all list the places a piece can still take and keep what they all agree on: tiles every place
covers are in the piece, an edge on the border of every place is a wall. That second half had eight copies; it is now one function,
and each rule keeps only how it lists its places. The shape bank's places also skip the shapes ruled out for the group (V1.0.28).
Same steps as V1.0.28 on 600 random boards.

## V1.0.28

Every tile keeps the shapes its piece is known not to be (core v108, refactoring step 1: the shape rules share their facts). Mingle
Shape and Mismatch keep every shape they take away from a group, and start from what was taken away before; a Delta wall takes the
known shape of one side (a polyomino in it, or a finished piece) away from the other side, even before the two have the same size;
with a shape bank, the shapes ruled out leave the list a group must fit; and a size whose shapes are all ruled out leaves the size
set. Two groups that could only be one piece of a ruled-out shape are separated by a new step, "Shape ruled out". On 211 campaign
puzzles with shape rules: same verdicts, 67 more edges decided in the first pass (Mingle Shape +45, Gemini / Delta +22), 64.5 s ->
62.1 s. The new texts are on the rewrite list.

## V1.0.27

Two small changes in the solver (core v107), no new deduction. The tile size sets of V1.0.26 now keep sizes 1 to 15 one by one
(was 30); bigger sizes keep their range. And Non-boxy is written once as what it is, a Minimum of 3 (every piece of 1 or 2 tiles is
a rectangle): it raises the lowest size where Minimum, Maximum and Precision set it, so every size step reads it from there, and the
seven places that added the 3 again are gone. Same steps as V1.0.26 on 147 random Non-boxy boards.

## V1.0.26

Every tile keeps the exact set of sizes its piece can have, holes included (core v106, the third step of making the rules share
their facts). V1.0.25 kept a lowest and a highest size; now a tile can also know "1 or 5, but not 2, 3 or 4". The sets come from the
walls that compare sizes (a difference 2 from a piece of 3 leaves 1 or 5), from Size Separation and Mingle Shape (a pinned
neighbour across a wall takes its size away), from the shape bank (only the sizes of the bank shapes a group still fits), and from a
new Delta check: a side pinned to a size with a single shape (1 or 2 tiles; with Boxy any prime size; with a bank, the bank decides)
takes that size away from the other side. Each step starts from the sets found so far, and "Different sizes" now also separates two
groups whose ranges overlap but whose sets have no size in common. Sizes up to 30 are kept one by one, bigger sizes as a range. On
278 campaign puzzles with these rules: same verdicts, 336 more edges decided in the first pass (Difference +198, Mingle Shape +69,
Gemini / Delta +59); the time is about the same except one Size Separation puzzle whose final search takes 15% longer. New:
`tests/solver/test_sizeset106.js`. No new text on the page.

## V1.0.25

Every tile keeps the size range of its piece (core v105, the second step of making the rules share their facts). Until now each
group's lowest and highest size was worked out again at every pass from the clues alone (area numbers, polyominoes, compasses,
palisades, Precision / Minimum / Maximum, ...), and what the other steps found on top (the walls that compare sizes, the reach of a
group, the closed-in areas, the number of pieces, Match, Heterogeneous, Gemini / Delta) was forgotten at the end of the pass. Now
those bounds are kept on the tiles and a piece's range is the overlap of the ranges of its tiles, so forced growth, reach, "too big"
and the rest start from everything found so far. Two groups whose ranges have no size in common are separated by a new step,
"Different sizes". Probes and searches undo the ranges with the edges. On 374 campaign puzzles with size relations, compasses and
area numbers: same verdicts, 201 more edges decided in the first pass (147 of them in the Inequality puzzles), 397 s -> 368 s (the
Difference puzzles 62 s -> 40 s). New: `tests/solver/test_tilesize105.js`. The new texts are on the rewrite list.

## V1.0.24

The number of pieces, as one range shared by every rule (core v104, the first step of making the rules share their facts). The
solver now works out once the fewest and the most pieces any tiling can have, and for each size the fewest and most pieces of that
size, from everything that counts pieces: the roses, Solitude, the size rules and the shape bank, the pieces the area numbers and
polyominoes need (three tiles numbered 2 need at least two pieces of 2), Heterogeneous (one piece per size), Mismatch (no more pieces
of k tiles than shapes of k tiles) and the user's limit. Match is left to its own size check, which is already stricter. Having both ends lets them meet: area numbers that add up to the
board fix the count, and a Mismatch bank whose shapes fill the board exactly is used once each. A board with no possible count is
impossible at once ('no number of pieces fits all the rules and clues'), and during the solve the areas closed in by walls must add
up to the count: a new step, "Number of pieces in closed-in areas", makes an area one piece, or every group in it a piece of its own.
The Mismatch size count of v62 now uses these per-size limits for every rule. On 369 campaign puzzles of the counting categories:
same verdicts, 57 more edges decided in the first pass, 176 s -> 164 s. New: `fuzz/fuzz_count104.js` (every true tiling against the
bounds), `tests/solver/test_count104.js`. The new texts are on the rewrite list.

## V1.0.23

The never-shown solver texts leave the page (the author's [remove]); the solver logic behind them stays. The hidden solver-limit
inputs and every message about limits are gone (limits a puzzle file carries are still given to the solver as hints), as are the
hidden "Solver tuning" panel (the solver keeps the settings it had) with its "Exact solver only" run, and the "Search limit
reached" message (there is no node limit). `ui_test_limits.js`, which tested the removed inputs, is retired. Page only, core v103.

## V1.0.22

The author's rewrites (page only, core v103). 62 finished rewrites from the rewrite page are on the page, with only his typos fixed
(`dev/build/typos_V1.0.22.json` lists each fix). His notes: the one-line definitions at the top of 22 rule boxes of the footer, the
Bricky "Placements" point, the Omits hint, the "Rule" label of the rules panel, "and the Omits" in one message and two screen-reader
names are removed; two points are split in two (Inequality, Palisade) and the Loopy definition is now a point; the range chip's
remove button says "Remove rule". Left for him: one text he was still writing, three rewrites whose meaning differs from what the
solver does, and the notes that ask a question. Tools: `clean.js` takes a pins file (IDs stay with their answers), `applied.json`
(the list counts applied texts as done), and `extract.js` no longer drops a menu whose box has no label.

## V1.0.21

"Show cases", third round (page only, core v103). When the first try leaves cases open, the page asks the solver again with deeper
limits (8 splits, 40 cases). Only the cases that fail are listed; ways that break no rule within the limits get one sentence, and a
step with no failing case says it was proved by a longer search instead of listing open cases. More than four cases are folded,
one line each. A failure that is a count over the whole board says so (there is no place to ring). The reasons a check gives say
"polyomino" where they said "stamp" (8 texts).

## V1.0.20

"Show cases" says where a case fails far more often (core v103). Twenty more checks note the group or tiles at fault (no shape or
place left for a group, a closed-in area whole pieces can not cover, a rectangle that can not grow, sizes ruled out by the walls
that compare sizes, a watchtower count, ...). On a sample of 155 puzzles, 98% of the proofs by contradiction are explained by one
case and 77% of them now ring the place (16% before); the rest fail on a count over the whole board, which has no single place. The
cases of a "far apart, but one piece" step found by trying the tiles apart are now found too (the full rules run on that
assumption, as in the solver's own check). A normal solve is unchanged. Tests: `tests/solver/test_explain102.js`.

## V1.0.19

"Show cases" on the proofs by contradiction (core v102). A step "checked by trying the other way", a step "checked by search" and a
"far apart, but one piece" step found by trying the tiles apart have a "Show cases" button beside "Show example". Its pop-up shows
what the solver tried and why it fails: the board before the step with the tried value in red, every edge the rules then decide
outlined, the rules that decided them in order, the reason of the contradiction and, when the solver knows them, the tiles where
it happens ringed in red. When one try is not enough the case is split on the nearest open edge (up to four times) and every case
gets its board; if that still leaves cases open the pop-up says the solver's own proof was a longer search. The cases are worked
out when the button is clicked (`opts.explain` on a replay of the position). A normal solve is unchanged (v101 and v102 give the
same events on 3,700 random boards). Tests: `tests/solver/test_explain102.js`, `tests/page/ui_test_cases_V1.0.19.js`.

## V1.0.18

Reach cap (core v101). A group on a wall that compares sizes now has at most the tiles it can still reach (through edges that are
not walls, never into another piece). So "this piece has 3 or 4 tiles" is known, and the piece across a Difference wall gets its
size from it and grows by the rules. On the puzzle that showed the gap (sent by the author, not in the repository) a piece in a
pocket is now linked out through its neck by three rule steps, where the solver went to the final search before. On the page with its default settings that puzzle went from 9.0 s to 1.6 s (measured in a browser): with those
links known, the short exhaustive attempt that runs before the edge-by-edge tests finishes. With "Ignore edge by edge if exhaustive
would be faster" unticked it still takes about 25 s: every edge is then tested on its own first. A link a
group needs to reach a size asked by such a wall is tagged "Walls that compare sizes" (it showed as "Reach (Minimum)"). All 41
fuzzers at 120 puzzles: no mismatch. Tests: `tests/solver/test_reachcap101.js` (synthetic boards).

## V1.0.17

The experimental "buffer guess layer" for compass puzzles is removed (core v100). It dated from v38: random pieces drawn per compass,
turned into red "rough guesses" and searched with. The compass rules and the far joins added since do its job, and only its own
button used it. Gone from the solver: the sketch block (`cmpSampler`, `sketchRun`, `jointAttempt`, `guessSolve`, `guessLayerRun`),
the options `sketch`, `guessLayer` and `jointTest`, and the pass it kept (`lastPass`): about 330 lines. Gone from the page: the
button and its row, the three red legend entries, the red layers of the overlay and the code that drew them. A normal solve does
exactly what it did: v99 and v100 give the same decisions, in the same order, on 4,100 random small boards (1,300 with a compass),
and every fuzzer and test gives the same result. Tests: `tests/page/ui_test_noguess_V1.0.17.js`.

## V1.0.16

Second round of the author's remarks on the rule examples. "Forced growth (Minimum)" and "Reach (Minimum)" open the example of
"Forced growth" and "Reach" instead of having their own; "Polyomino: shape" has no example (none readable was found), so 92 rules
are numbered. "Too big for the size rules" uses the author's puzzle; "Roses: one of each type per piece" shows no piece colours.
The step "Polyominoes of the same shape, far apart" is now titled "Two polyominoes of the same shape, two pieces". Page only, core
v99. Tests: `ui_test_examples_V1.0.16.js`.

## V1.0.15

The author's first remarks on the rule examples (rules 1 to 16). His own puzzles for Forced growth, Reach, Roses: the way to a missing
rose and Must still fit a bank shape; bigger hand-made boards for Too big for the size rules, Roses: narrow passage (a passage two
tiles wide), Polyomino: size, Polyominoes of the same shape and Must still fit the shape. An example can show a chosen step of its
puzzle and leave out edges of earlier steps that are not its point (`dev/tools/examples/curated.json`, `curate.js`, `find.js`,
`show.js`). The step titles, step texts and example lines say "polyomino" where they said "stamp" (the "why" texts inside the solver
core still say "stamp": they change with the next core). Page only, core v99. Tests: `ui_test_examples_V1.0.16.js`.

## V1.0.14

The rule examples are numbered: every rule has its number in front of its title in both pop-ups, and every board its own number above
it (12.1, 12.2, ...). Page only, core v99. Tests: `ui_test_examples_V1.0.16.js`.

## V1.0.13

Rule examples made tiny. Every example now uses only the mechanic of its rule (one rule, one kind of clue or wall; two when the rule is
about two), helped by nothing but area numbers and plain walls, on a board of 2 to 11 tiles, one clue per tile as in the game. A rule
with several kinds of cases shows up to four boards side by side ("Walls that compare sizes": a Difference wall that joins, one that
cuts, a Gemini wall, an Inequality wall). The pop-up is a one-line explanation and the boards; under a board only what it cannot show
is named (rules that are on, shape bank, Omits). 95 rules, 125 boards, found by `dev/tools/examples/tiny.js` + `minimize.js`. Titles
for two steps that showed their internal name (ban-fit, range-count). Page only, core v99.
Tests: `ui_test_examples_V1.0.16.js`.

## V1.0.12

Rule examples. A rule step (and a "one piece" step) has a "Show example" button: a pop-up with the smallest puzzle found where the
solver uses that rule, at that step (the edges it decides outlined), with what is in the puzzle (the rules that are on, the shape bank
and Omits drawn, the kinds of clues and special walls, each with its one-line meaning) and the step's text. "Show all examples" in the
rules footer shows every one (78 rules). The puzzles are synthetic (from the fuzzers, see `dev/tools/examples/`); rules no short search
reached yet have no button. Steps that showed an internal name ("Rule: box-all") now have a title and a text, and rules that decide both
walls and links have one combined text.

## V1.0.11

Step by step, rewritten: every rule step says what the rule is (when it is needed), what the solver checked, and what that gives,
without double negatives. A rule text that does not end on its result gets it added by the page ("So the outlined edge is a wall.",
"So the outlined edge is open: the two tiles are in one piece.", or the counts when a step decides both). The start step says that each
step outlines the edges it decides. A first attempt for the author to check on the rewrite list.

## V1.0.10

New wording: the author's rewrites so far (header, credits, puzzle list and import, tools, shape bank and Omits, rules, solver
messages, reasons a puzzle is impossible). Step by step: every step now says what is true first ("These two tiles are in one piece",
"There is a wall here") and then why, instead of "No wall here is impossible" / "Suppose there were a wall ... so there is no wall";
rule texts that were double negatives say the same thing positively, and the clue-grouping walls have a title ("Two clues, two pieces").
The tools that list the page text for the rewrite are in `dev/tools/rewrites/`.

## V1.0.9

Step by step: two neighbouring tiles known to be in one piece are linked on the step that shows it. The solver (core v99) now links
every open edge inside a joined group at the start of the next propagation pass, before any other rule, and reports a far join right
before the decisions that followed it (before, those links came from the basic check after every other rule had nothing left, up to
twenty decisions later, and the step view drew them on unrelated steps). The step view also treats a link between tiles it already
showed to be in one piece as part of the current step, whatever rule the solver names for it. No verdict changes (the same links were
decided before, only later).

## V1.0.8

Delete / Backspace with the mouse on a wall spot removes the wall rule there (Delta, Gemini, Inequality, Difference, Link), the same
as pressing that rule's key again. A plain wall stays (it is drawn and removed with the mouse); on a tile, Delete still removes the symbol.

## V1.0.7

Fast import when the browser blocks the folder. Chrome and Edge do not let a page keep access to folders inside Program Files or
AppData, and both game folders are there, so choosing them can end with "can't open this folder because it contains system files"
and no way to go on. When the folder picker gives no folder, the Fast import box now shows a help block (a "Folder blocked?" link opens
it too) with a "Read once" button for each folder: it uses the classic folder upload, which asks for the folder each time but is not
held to that rule (the browser may call it an upload; the files are read on your computer). The help also gives the two ways that
always work: copy the folder somewhere else and choose the copy, or zip it and open the zip with Import puzzles….

## V1.0.6

Step by step: tiles the solver knows are in one piece share a colour from the step it knows it, also when they do not touch yet
(this replaces the letters). A group gets its colour when a step joins tiles that do not touch; every tile joined to it later takes the
same colour, two coloured groups that meet keep the older one, and a finished piece keeps its colour. The colours come from a pool of
25; a finished piece gives its colour back, so one is used twice only when 25 unfinished groups are coloured at once. Solver (core
v98, label-join): when every piece holds exactly one rose of each type (or one symbol, or one of the area numbers), a tile that can
only be in one of those pieces is joined to it even when they do not touch ("this rose can only go with that rose"); before, that was
only used for two neighbouring tiles. It is its own step ("Only one piece it can be in").

## V1.0.5

Gemini anchor: when both pieces of a Gemini wall have a closed straight line of the same length and one of them can not make a second
one, the copy must send line onto line; the solver tries those 4 ways and keeps what they agree on (Doubt & Certainty is now unique in
about 2 s). Import: custom rules named in a workshop description (Wally, Heterogeneous; not Links or Omits) are switched on, with a
pop-up saying so.

## V1.0.4

Workshop puzzles that name Wally in their title or description ("Special Rule: Wally") are imported with Wally on (the game files
have no line for it, so Fast import used to solve them without Wally). The edge under a narrow search is no longer drawn (it blinked).

## V1.0.3

Wally: two ends per piece. Every Wally piece is a path with two ends (a tile with 3 walls), a ring or a single tile: a piece never
gets a third end, a piece with both ends known goes through every other tile (and is whole once its tiles are linked end to end), and the
ends can not outnumber two per piece (two rose types with every rose a dead end: every piece starts and ends at its roses).

## V1.0.2

The propagation steps run fastest first inside each of their three blocks (Bricky and Loopy now come first among the rules that use
piece sizes). A third of the campaign at 5 s each: same verdicts except two puzzles near the limit (one gained, one lost), about 2 %
faster in total, no wrong edge.

## V1.0.1

Wally + Gemini lines: the two pieces of a Gemini wall have the same straight lines. When one side holds a line of 4 that can still grow
and the other side can not get a new line of 4 anywhere (every place is refuted), the line can only end with a length the other side
already has (next to a closed line of 5: it grows by exactly one tile). Step name: "Wally + Gemini: lines of the same length".

The solver has been run on the 1,225 base game puzzles: it took under 10 min to prove all of them were unique
(`dev/results/corpus_run_userpass5.summary.md`).

## Folder layout

| Path | What |
|---|---|
| `glimmith_solver_V1.1.4.html` | The whole application (editor, solver, importer) in one file. |
| `dev/reference/solver-core.v103.js` | The solver core as a Node module, used by the tests and tools: the same code as in the page (four comment lines differ). |
| `dev/reference/import-core.js` | The puzzle-file reader, same code as in the page. |
| `dev/tests/solver/`, `dev/fuzz/` | Solver tests and fuzzers. The fuzzers compare the solver with an independent brute force (`oracle.js`) on small boards. |
| `dev/tests/page/` | Page tests (jsdom). |
| `rewrite/` | The rewrite list: every text of the page, one file per part of the page, with the author's own wording (see `rewrite/README.md`). |
| `dev/tools/run_corpus.js` | Times the solver on every puzzle of a corpus and writes a report. |
| `dev/game_puzzles*`, `dev/user_puzzles`, `dev/puzzles` | Puzzles used by the tools and tests. |
| `dev/build/` | The changes since V1 as scripts: `patch_core94.py` + `patch_ui_V1.0.1.py` (V1 -> V1.0.1), `patch_core95.py` + `patch_ui_V1.0.2.py` (V1.0.1 -> V1.0.2), `patch_core96.py` + `patch_ui_V1.0.3.py` (V1.0.2 -> V1.0.3), `patch_ui_V1.0.4.py` (V1.0.3 -> V1.0.4, page only), `patch_core97.py` + `patch_ui_V1.0.5.py` (V1.0.4 -> V1.0.5), `patch_core98.py` + `patch_ui_V1.0.6.py` (V1.0.5 -> V1.0.6), `patch_ui_V1.0.7.py` (V1.0.6 -> V1.0.7, page only), `patch_ui_V1.0.8.py` (V1.0.7 -> V1.0.8, page only), `patch_core99.py` + `patch_ui_V1.0.9.py` (V1.0.8 -> V1.0.9), `patch_ui_V1.0.10.py` + `rewrites_V1.0.10.json` (V1.0.9 -> V1.0.10, page only), `patch_ui_V1.0.11.py` (V1.0.10 -> V1.0.11, page only), `patch_ui_V1.0.12.py` + `rule_examples_V1.0.12.json` + `step_info_extra_V1.0.12.json` (V1.0.11 -> V1.0.12, page only); `patch_ui_V1.0.13.py` + `rule_examples_V1.0.13.json` (V1.0.12 -> V1.0.13, page only); `patch_ui_V1.0.14.py` (V1.0.13 -> V1.0.14, page only); `patch_ui_V1.0.15.py` + `rule_examples_V1.0.15.json` (V1.0.14 -> V1.0.15, page only); `patch_ui_V1.0.16.py` + `rule_examples_V1.0.16.json` (V1.0.15 -> V1.0.16, page only); `patch_core100.py` + `patch_ui_V1.0.17.py` (V1.0.16 -> V1.0.17); `patch_core101.py` + `patch_ui_V1.0.18.py` (V1.0.17 -> V1.0.18); `patch_core102.py` + `patch_ui_V1.0.19.py` (V1.0.18 -> V1.0.19); `patch_core103.py` + `patch_ui_V1.0.20.py` (V1.0.19 -> V1.0.20); `patch_ui_V1.0.21.py` (V1.0.20 -> V1.0.21, page only); `patch_ui_V1.0.22.py` + `rewrites_V1.0.22.json` + `typos_V1.0.22.json` (V1.0.21 -> V1.0.22, page only); `patch_ui_V1.0.23.py` (V1.0.22 -> V1.0.23, page only); `patch_core104.py` + `patch_ui_V1.0.24.py` (V1.0.23 -> V1.0.24); `patch_core105.py` + `patch_ui_V1.0.25.py` (V1.0.24 -> V1.0.25); `patch_core106.py` + `patch_ui_V1.0.26.py` (V1.0.25 -> V1.0.26); `patch_core107.py` + `patch_ui_V1.0.27.py` (V1.0.26 -> V1.0.27); `patch_core108.py` + `patch_ui_V1.0.28.py` (V1.0.27 -> V1.0.28); `patch_core109.py` + `patch_ui_V1.0.29.py` (V1.0.28 -> V1.0.29); `patch_core110.py` + `patch_ui_V1.0.30.py` (V1.0.29 -> V1.0.30); `patch_core111.py` ... `patch_core114.py` + `patch_ui_V1.0.31.py` (V1.0.30 -> V1.0.31); `patch_ui_V1.0.32.py` (V1.0.31 -> V1.0.32, page only); `patch_core115.py` ... `patch_core117.py` + `patch_ui_V1.0.33.py` (V1.0.32 -> V1.0.33); `patch_core118.py` + `patch_ui_V1.0.34.py` (V1.0.33 -> V1.0.34); `patch_core119.py` + `patch_ui_V1.0.35.py` (V1.0.34 -> V1.0.35); `patch_core120.py` + `patch_ui_V1.0.36.py` (V1.0.35 -> V1.0.36); `patch_core121.py` + `patch_ui_V1.0.37.py` (V1.0.36 -> V1.0.37); `patch_ui_V1.0.38.py` (V1.0.37 -> V1.0.38, page only). |
| `dev/tools/steptiming/`, `dev/results/step_timing_v94.md` | Time of each propagation step over the campaign (what the V1.0.2 order is based on). |
| `dev/workshop_wally/` | The 21 Wally puzzles of the Steam workshop collection as one export file (Wally switched on: the game files can not say it), and their results. Run with `node tools/run_export.js workshop_wally/wally_workshop_21.glimmith.json 60 2`. |
| `docs/handoffs/` | Development notes, oldest to newest. `HANDOFF_V1.0.5.md` is the last summary. |

## Running the tests

```
cd dev
npm install                      # jsdom, for the page tests only
node tests/solver/test.js        # solver tests: node tests/solver/test_*.js
node fuzz/fuzz_clue92.js 300 1   # fuzzers: node fuzz/fuzz_*.js <puzzles> <seed>
node tests/page/ui_test.js       # page tests: node tests/page/ui_test_*.js [page.html]
node tools/run_corpus.js         # the campaign run (see the header of the file for options)
```

The page is the source of truth. If you change the solver inside it, copy the block between `SOLVER CORE` and the import core into
`dev/reference/solver-core.v103.js` (remove the two-space indent) so the tests run the same code.
