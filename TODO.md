# To do

## Rule order from a human point of view (done for V1.1)

The step-by-step (and maybe the solver) should fire the rules in the order a person would find them. How: the author goes through
the step-by-step of many puzzles; every time the solver takes a step A while he sees an easier step B, we note "B before A". Those
notes become a priority order for the rules (in the step-by-step, and in the solver's propagation if it does not cost speed).
Notes so far:
- Done in V1.0.43: "known to be different" before a watchtower wall (the watchtower took the credit); two equal area numbers that do
  not fit side by side in a closed-in area before trying the other way (new step "Two area numbers, one piece").
- Done in V1.0.44: Match puzzles get a SAT final search after the deduction steps (idea from https://github.com/ham883/glimmith-solver).
  The author's 12x12 Match puzzle (four pieces of 35 tiles, 8 solutions) went from more than 15 minutes to about 25 s.

- Done in V1.1.1 (core v146): far joins ("far away but one piece") come after every other rule, and the pair probes after the
  edge by edge scan (the author: "edge by edge is always faster / easier to see, so far away should be last").

The author's call (2 Dec 2026): the reordering done so far is enough for V1.1. If he notes more "B before A" cases, they go here.

## Rule examples and "Show cases": back in V1.1.1 (done)

Out of the page from V1.0.63 to V1.1 (the author's call), back in V1.1.1 as they were in V1.0.62 (`dev/build/restore_V1.1.1.json`),
the examples rebuilt for core v146, their texts back on the rewrite list.

## DLC rules (the author, 17 Dec 2026): after V1.2

All the DLC rules go in one by one, after V1.2 (V1.1.41 + the rewrites). First and hardest: **crossroads** (a corner whose diagonal
tiles are one piece, with four walls around it). Design and open questions: `docs/design/crossroads.md`. Waiting for the DLC puzzle
file from the author (kept out of git, like the base game).

## Rule examples: out of the page since V1.1.41, for a later update (the author, 17 Dec 2026)

The game's DLC is out and V1.2 comes first, so "Show example" and "Show all examples" left the page in V1.1.41 and their texts left
the rewrite list (his answers stay in the rewrite page's database). "Show cases" stays. To bring them back: the code is in
`glimmith_solver_V1.1.40.html` (git history; `dev/build/patch_ui_V1.1.41.py` lists what was cut), the boards are rebuilt with
`dev/tools/examples/`, the review page and its database are untouched, and `tests/page/ui_test_examples_V1.0.23.js` runs again
once the page has `RULE_EXAMPLES` (it skips until then). Everything below is for that update.

## Rule examples to review (the "Show example" / "Show all examples" pop-ups)

Since V1.1.1 the review happens on the example review page (https://claude.ai/artifact/9vbKepLaGPbH38V6zDnTAB): his verdicts, lines and boards are in its database. The list below is the older review state.

**A later page version:** the example lines in `dev/tools/examples/lines.json` are now the step view's text for each rule (the author,
3 Dec 2026: "the way I would write example text is very similar to the description the step by step uses"); the page still has the
old lines until a release rebuilds `RULE_EXAMPLES` (`curate.js` / `to_page.js`) and puts the changed texts on the rewrite list.

Numbers as the page shows them (`exampleNumber`: the order of `RULE_EXAMPLES` in the page; 92 examples in V1.0.40).
- **Approved by the author:** 1-9, 11-15.
- **To change:** 10 "Polyomino: size". Its board (a strip with a 2-tile and a 3-tile polyomino, step 2) only walls off a piece that
  is already finished, which the other checks do anyway. The rule's own case is a polyomino group that is NOT finished next to a group
  big enough that the two together would be bigger than the shape (a 3-tile polyomino whose group has 2 tiles, beside a group of 2
  tiles: joined they would be 4): a wall although neither piece is finished. Find such a board (`dev/tools/examples/find.js`).
- **Not reviewed yet:** 16-92.
- **No example yet:** "Turned copies" (half-turn, core v149, V1.1.10): a small rectangle cut into two congruent pieces (Match or a Gemini
  wall) would show it.
- **No example yet:** "Not enough room outside" (apart-cover, core v151, V1.1.12), as a rule and as a far link: a piece with a big
  area number and a few walls far apart, the tiles beside no wall joined to it.

When a rule gains or loses its example the numbers after it move: update this list then.

## Autosave in a browser: done in V1.1.4

The page now saves to the browser's own storage (IndexedDB, else localStorage) when it finds no `window.storage`.

- **No example yet:** "The bigger and the smaller piece" (two-sizes, core v152, V1.1.13), as a rule and as a far link: two roses
  of one type and an inequality wall, a tile on the bigger side joined to the other bigger sides.
- **No example yet:** "Two-piece sizes" (two-piece-size, core v153, V1.1.14): no step of its own, only a reason; two roses of
  one type and a difference wall, the sizes (board ± N) / 2 forcing growth or a wall.
- **No example yet:** "No wall or two" (loo-bri, core v154, V1.1.15): Loopy and Bricky, an inward corner of the outline whose two
  inner segments are links.
- **No example yet:** "Only some orientations" (gemini-iso, core v155, V1.1.16): two Gemini pieces of an asymmetric shape where
  only one orientation fits, so growing one grows the other. Its card replaces "Both contain same parts" (gemini-line, now off:
  its card stays on the review page, marked off, until the author removes it).
- **No example yet:** "Piece sizes from the board's area" (piece-sum, core v155, V1.1.16): no step of its own, only a reason;
  roses giving the piece count, known stamp sizes, and the last piece's size forcing growth or a wall.
- **No example yet:** "Wall budget of a closed in area" (region-budget, core v168, V1.1.29): a closed-in area of two pieces (two
  roses) where two walls already touch its border: every other edge touching the border is a link (the test board of
  dev/tests/solver/test_regionbudget168.js is a start). Its card is on the review page.
- **No example yet:** "Rectangles on both sides of a size wall" (rel-place, core v174, V1.1.39): Boxy with a Maximum and a
  difference wall whose sizes leave one rectangle pair (e.g. a diff 7 with a Maximum of 9 and a second size wall that rules out the
  other pairs). Its card is on the review page.
- **No example yet:** "Pieces on both sides of a size wall" (rel-shape, core v175, V1.1.40): no Boxy, a wall that compares sizes
  between two small closed-in spots (or a shape bank) where only one pair of shapes fits. Its card is on the review page.
- **No example yet:** "Compass side full" (cmp-full, core v173, V1.1.38): a compass with n 1 whose piece already has the tile
  above it, so the tile above that one is walled off (case 1 of dev/tests/solver/test_cmpfull173.js). Its card is on the review page.
- **No example yet:** "Wall ends on each border of a closed in area" (region-ends, core v170, V1.1.32): a closed-in area of at most
  two pieces with a hole (a missing tile) where two walls already touch its outside, so every other edge touching the outside is a
  link (case 1 of dev/tests/solver/test_regionends170.js). Its card is on the review page.
- **No example yet:** "Two colors in a closed in area" (region-colour, core v169, V1.1.31): a closed-in area of at most two pieces
  (e.g. 4x4 with a Minimum of 7) where a wall turns at an inner corner, so the two other edges there are links (case 1 of
  dev/tests/solver/test_regioncolour169.js). Its card is on the review page.
- **No example yet:** "Grouping the roses" (rose-join, core v156, V1.1.17): rose groups that are together in every way of
  splitting the roses into pieces with one rose of each type, e.g. a group with all types but one whose only possible partner is a
  lone rose of that type far away (a far link).
## Step by step: one step per decision (the author, 6 Dec 2026)

- Done in V1.1.20 (core v159, edge steps), made fast in V1.1.21 (core v160, no edge by edge scan): the full base-game corpus takes
  746 s against 865 s for V1.1.19, 684 s with V1.1.22 (0960: 13.6 to 1.6 s, solved by the deduction alone). Open: a few puzzles are
  still slower than with the scan (0928: 6.7 to 12.5 s, 0975a: 3.1 to 8.8 s, 0763: 2.4 to 7.4 s), mostly in the probes after each
  search step. A SAT search on edge variables with assumptions (as in lifthrasiir/aog, `dev/tools/sat_edges.py`) could speed up the
  verdict itself.

## Make unique (V1.1.23, the author, 7 Dec 2026)

- Done: the dialog, Add / Remove / Modify, the cost limit, the three results in the list (V1.1.23, core v163).
- Open: impossible puzzles (the author: "not if it's impossible, at least for now"). It is a search, not a proof: the version with
  the fewest changes is not always the true minimum (see `fuzz/fuzz_unique163.js`, which measures it on small boards). With
  Solitude, a new clue can only go in a piece without one, so most adds are ruled out and the search finds few versions.
- Done: every known solution a target, most central first (V1.1.24, core v164; dev/results/make_unique_v164.md).
- Done: roses can be added; ties go to the version closest to the known solutions (V1.1.25, core v165;
  dev/results/make_unique_v165.md).
- Open: a set of roses, one of each type, added at once (a puzzle that lost one rose of each type); Gemini removals often unfixed;
  two or three removed clues are fixed with fewer changes than removed and keep only 76% of the original edges.
- Planned for V1.2 by the author; it ships as V1.1.23 because the rewrite list is not done (CLAUDE.md).

## Two-piece Match: the wall budget (the author, 6 Dec 2026)

- Open (the author's idea, not done yet; V1.1.22 did the orientation probe): two congruent pieces have outlines of the same length,
  so each piece owns exactly half of the board's outline (holes included). Once one piece holds half of it, the rest of the outline
  belongs to the other piece.

## Rose passages (tried 6 Dec 2026, not released)

- `dev/build/patch_core161.py` (core v161 on v160, never made into a page): rose-cover drops the ways of grouping the roses that put
  more pieces through a narrow opening than it has tiles (the author's explanation of base-game 1434). Sound
  (`fuzz/fuzz_rosepass161.js`: 300 boards with holes, no mismatch), but on the 182 base-game puzzles with roses it took 383 s
  instead of 154 s and removed no search step (1352: 4 to 10). On 1434 the ways left are still 7,776: what decides it there is which
  entrance each piece uses (pieces cannot cross), not how many go through. Open: a rule on routes, if one can be made cheap.
