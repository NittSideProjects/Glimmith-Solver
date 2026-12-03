# Rule order: which rule would a person use first?

**Replaced (3 Dec 2026)** by the rule order panel of the example review page (`dev/tools/examples/review/`); the old page is deleted, its 235 answers are in `answers_2026-11-26.json`.

Tools behind the author's "Which rule comes first?" page (a private claude.ai artifact). Needs the game puzzles (not in the repository).

1. `python3 patch_alt.py ../../reference/solver-core.v133.js core_alt.js`: an analysis-only core. At every top-level propagation pass that
   decides something, it rolls back and runs the pass again with that rule switched off, then the next one, and so on: the list of every
   rule that could have decided something at that same position (`opts.altLog`). Never used by the page.
2. `GLIMMITH_CORE=core_alt.js node run1.js <id> <puzzle file>` per puzzle (one JSON line each) -> `alt_all.jsonl`.
3. `node select.js` (`IN=`, `LIMIT=` default 200, `titles.json` = the page's step titles): one example per pair of step titles, the pairs met
   most often first, plus one pair for every title not met yet -> `comps.json` (holds game boards: keep it out of the repository).
4. `comps.json` and `info.json` (the page's STEP_INFO) are pasted into the two `<script type="application/json">` blocks of `rule_order.html` (empty here; fetching them beside the page did not load in the viewer) and the page is published; answers go to the page's database
   (collection `choices`: pair, a, b, first = a title | "equal" | "skip", note, solverFirst).

First run (core v133, all 1225 campaign puzzles): 204,837 positions where two rules could both fire, 1,605 pairs of step titles,
81 titles; the page shows 232 pairs.

**Known limit of the analysis core:** its trial passes roll back with the probes' snapshot, which does not hold every cache of every step
(Size Separation's two-size colouring above all). In 28 of the 1225 puzzles the run went wrong after that (positions or decisions that
disagree with the stored solution; `verify.js` counts them). `select.js` leaves those puzzles out entirely, and every example shown is
checked against the solution. The real solver is not affected (`tools/check_deductions.js`).
`rank.js` is the page's ordering (the author's method), runnable on a dump of the answers; `order_2026-11-26.md` is the result of his 235 answers.
