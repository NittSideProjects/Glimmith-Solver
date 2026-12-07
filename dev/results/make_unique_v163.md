<!-- node tools/mu_bench.js --jobs 3 --limit-s 600 --seed 1 (core v163, V1.1.23); the raw .jsonl holds clue positions and is not kept here -->
# Make unique on base-game puzzles

125 cases: 100 broken into several solutions, 25 stayed unique or became impossible (skipped), 0 errors.

## Run "kind" (only the clue type that was broken)

- Time: mean 34 s, median 9 s, 90% 97 s, max 600 s
- Ended: {"done":99,"stopped":1}; versions solved: mean 58, median 56, 90% 102, max 150
- A unique version found: 90 of 100 (90%); unique versions per run: mean 22, median 23, 90% 41, max 63
- Fewest changes = the original puzzle again: 21; one of the three results is the original: 24
- Fewest changes has the original solution: 30 of 90
- Fewest changes vs what was broken: cheaper 0, same 69, more 21
- Changes in the fewest-changes versions: {"adds":84,"removes":0,"modifies":35}; clue types used: {"polyomino":11,"area":11,"palisade":10,"compass":13,"watchtower":10,"wall":4,"delta":7,"gemini":3,"ineq":11,"diff":10}

## Run "all" (every clue type of the puzzle)

- Time: mean 53 s, median 10 s, 90% 185 s, max 600 s
- Ended: {"done":98,"stopped":2}; versions solved: mean 79, median 75, 90% 130, max 155
- A unique version found: 93 of 100 (93%); unique versions per run: mean 30, median 29, 90% 57, max 71
- Fewest changes = the original puzzle again: 19; one of the three results is the original: 22
- Fewest changes has the original solution: 29 of 93
- Fewest changes vs what was broken: cheaper 0, same 72, more 21
- Changes in the fewest-changes versions: {"adds":88,"removes":0,"modifies":33}; clue types used: {"polyomino":13,"area":18,"palisade":11,"compass":16,"watchtower":5,"wall":7,"delta":4,"ineq":11,"gemini":1,"diff":10}
- Uses the type that was broken: 75 of 93; uses another type only: 18

## "kind" against "all" (89 cases where both found one)

- Fewest changes: "all" cheaper 2, same 84, dearer 3
- Same fewest-changes version: 61; a different solution: 1
- Time: "all" / "kind": mean 1x, median 1x, 90% 2x, max 4x
- Only "kind" found one: 1; only "all": 4

## Per clue kind

| mode | kind | cases | found (kind / all) | original back (kind / all) | time kind: mean / max | time all: mean / max |
|---|---|---|---|---|---|---|
| remove | roses | 1 | 0 / 0 | 0 / 0 | 3 s / 3 s | 3 s / 3 s |
| remove | polyominoes | 7 | 6 / 7 | 0 / 0 | 13 s / 35 s | 97 s / 600 s |
| remove | areaNumbers | 6 | 6 / 6 | 1 / 1 | 14 s / 25 s | 15 s / 32 s |
| remove | palisades | 6 | 6 / 6 | 0 / 0 | 61 s / 327 s | 67 s / 360 s |
| remove | compasses | 7 | 7 / 7 | 1 / 1 | 59 s / 199 s | 66 s / 210 s |
| remove | watchtowers | 7 | 7 / 7 | 1 / 1 | 11 s / 48 s | 19 s / 81 s |
| remove | wall | 4 | 4 / 4 | 1 / 1 | 3 s / 7 s | 3 s / 6 s |
| remove | delta | 7 | 7 / 7 | 0 / 0 | 126 s / 600 s | 172 s / 600 s |
| remove | gemini | 6 | 3 / 4 | 0 / 0 | 42 s / 135 s | 127 s / 342 s |
| remove | ltgt | 7 | 6 / 6 | 1 / 0 | 17 s / 42 s | 22 s / 48 s |
| remove | diff | 7 | 6 / 6 | 0 / 0 | 19 s / 72 s | 29 s / 128 s |
| modify | polyominoes | 5 | 5 / 5 | 0 / 0 | 7 s / 13 s | 7 s / 14 s |
| modify | areaNumbers | 5 | 5 / 5 | 5 / 5 | 96 s / 316 s | 117 s / 293 s |
| modify | palisades | 4 | 4 / 4 | 2 / 1 | 18 s / 43 s | 18 s / 39 s |
| modify | compasses | 6 | 6 / 6 | 0 / 0 | 48 s / 198 s | 63 s / 202 s |
| modify | watchtowers | 6 | 3 / 4 | 0 / 0 | 7 s / 16 s | 11 s / 26 s |
| modify | ltgt | 5 | 5 / 5 | 5 / 5 | 8 s / 23 s | 7 s / 22 s |
| modify | diff | 4 | 4 / 4 | 4 / 4 | 4 s / 6 s | 4 s / 6 s |

## Notes

- Every case was broken by a single change, so a fix of cost 1 always exists (undo it). The search found cost 1 in 72 of 93
  "all" runs, cost 2 to 4 in 21, and nothing in 7. The cause: it builds every version around one target solution, taken from the
  first solutions the solver finds, and the undo only works when the target is the original solution (it was in about a third of
  the runs). Removes never appear in the fewest-changes versions (removing a clue rarely makes a puzzle more unique).
- Slowest cases: a removed delta wall (two runs hit the 600 s cap), a removed palisade (327 to 360 s), changed area numbers (up to
  316 s). Most runs end well below the 400-version limit: the time goes into solving versions that stay non-unique.
- Solve time of the results ("all"): fastest median 11 ms, slowest median 126 ms, slowest max 14.4 s.
- The puzzles were taken among those the solver proves in at most 5 s (corpus v148): slower puzzles make every version slower.
