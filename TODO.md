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

The author's call (2 Dec 2026): the reordering done so far is enough for V1.1. If he notes more "B before A" cases, they go here.

## For V1.1.1: bring back the rule examples and "Show cases"

The author's call (2 Dec 2026): both stay out of V1.1 and come back in V1.1.1. They were made and worked up to V1.0.62, then taken
out of the page in V1.0.63 (`dev/build/patch_ui_V1.0.63.py` lists everything removed):
- **Rule examples**: "Show example" in the step view and "Show all examples" in the rules footer, one pop-up of tiny boards per rule
  (`RULE_EXAMPLES`, 89 rules in V1.0.62). The tools that build them are still in `dev/tools/examples/` (`curated.json` keeps the
  author's choices) and the review state is below.
- **Show cases**: on a step proved by trying the other way, what the solver tried, what the rules then decided and where it fails
  (V1.0.19, the walk through the frames V1.0.41). The solver core still has what it needs (`opts.explain`, `preAssume` / `preJoin` /
  `preApart`, `markAt`, cores v102 / v103); only the page side went.
To bring them back: take the code from `git show <V1.0.62 commit>:glimmith_solver_V1.0.62.html` (the parts patch_ui_V1.0.63.py cut),
rebuild `RULE_EXAMPLES` with `dev/tools/examples/` for the solver of that day, put their texts back on the rewrite list, and run the
parked tests in `dev/tests/page/parked_V1.1.1/` (cases, casewalk, examples).

## Rule examples to review (the "Show example" / "Show all examples" pop-ups; out of the page until V1.1.1, see above)

Numbers as the page shows them (`exampleNumber`: the order of `RULE_EXAMPLES` in the page; 92 examples in V1.0.40).
- **Approved by the author:** 1-9, 11-15.
- **To change:** 10 "Polyomino: size". Its board (a strip with a 2-tile and a 3-tile polyomino, step 2) only walls off a piece that
  is already finished, which the other checks do anyway. The rule's own case is a polyomino group that is NOT finished next to a group
  big enough that the two together would be bigger than the shape (a 3-tile polyomino whose group has 2 tiles, beside a group of 2
  tiles: joined they would be 4): a wall although neither piece is finished. Find such a board (`dev/tools/examples/find.js`).
- **Not reviewed yet:** 16-92.

When a rule gains or loses its example the numbers after it move: update this list then.
