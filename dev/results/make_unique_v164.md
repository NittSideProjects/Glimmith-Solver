<!-- node tools/mu_bench.js --multi 40 --add 15 --runs all --jobs 3 --limit-s 600 --seed 1, GLIMMITH_CORE = solver-core.v163.js then v164.js; the raw .jsonl holds clue positions and is not kept here -->
# Make unique: core v163 (V1.1.23) against core v164 (V1.1.24)

The same 195 base-game cases on both cores (135 of them broken into several solutions; the others stayed unique and are skipped):
one clue removed (65), one clue changed (35), two or three clues of any types removed at once (29), and one clue added (6: a rose
of a type the puzzle has, or an area number in a Solitude puzzle). Make unique runs with every clue type of the puzzle, the
default settings (Add, Remove, Modify, at most 5 changes) and a 10 minute limit.

"Edges kept" is the share of the inner edges (wall, or two tiles of one piece) where the solution of the version found is the
same as the solution of the original puzzle: how close the fix stays to the puzzle the author meant.

## Summary

| | v163 | v164 |
|---|---|---|
| one clue removed: fixed in 1 change | 42 of 60 found | 56 of 61 found |
| one clue removed: edges kept (fewest changes), mean / median / lowest | 86% / 90% / 41% | 89% / 93% / 50% |
| one clue changed: fixed in 1 change | 30 of 33 | 32 of 33 |
| two or three removed: unique version found | 23 of 29 | 23 of 29 |
| two or three removed: as few changes as removed, or fewer | 16 | 19 |
| two or three removed: edges kept, mean | 79% | 75% |
| one clue added: fixed / edges kept | 5 of 6 / 88% | 5 of 6 / 88% |
| time per run, every case: mean / median / 90% / max | 53 s / 10 s / 186 s / 601 s | 64 s / 14 s / 166 s / 603 s |

Case by case (fewest changes): one clue removed, v164 better in 17, worse in 2 (Zone2/0294 2 -> 3, Zone3/1413 1 -> 2), same 46;
changed, better 2, worse 0; two or three removed, better 6, worse 1 (Zone3/1383 5 -> none).

## Cases still not fixed in as many changes as broke them (v164)

- One clue removed: Zone2/0838 (rose: Make unique cannot add a rose), Zone3/1286 and Zone3/0586 (Gemini), Zone3/0638 (difference:
  the puzzle's only clue), Zone3/1380, Zone2/0294, Zone2/0850, Zone3/0251, Zone3/1413.
- One clue changed: Zone3/0902 (palisade), Zone3/0662 and Zone3/0491 (watchtower: none found).
- Several removed: 10 of 29, mostly roses (cannot be added), palisades and area numbers.
- One clue added: Zone3/0980 and Zone2/1321 (5 changes), Zone2/0567 (none).

## Report, core v163

195 cases: 135 broken into several solutions, 60 stayed unique or became impossible (skipped), 0 errors.

### Run "all", every case (135)

- Time: mean 53 s, median 10 s, 90% 186 s, max 601 s; ended {"done":133,"stopped":2}; versions solved mean 75, median 75, 90% 127, max 155
- A unique version found: 121 (90%); unique versions per run mean 27, median 26, 90% 52, max 71
- Fewest changes vs the changes that broke it: fewer 12, as many 79, more 30
- The original puzzle again: as fewest changes 19, among the three 20; the original solution (fewest changes) 30
- Edges as in the original solution: fewest changes mean 86%, median 92%, lowest 41%; fastest mean 83%, median 87%, lowest 33%; slowest mean 84%, median 88%, lowest 41%
- Fewest-changes versions: {"adds":147,"removes":0,"modifies":38}; clue types {"polyomino":15,"area":20,"palisade":18,"compass":20,"watchtower":6,"wall":18,"delta":6,"ineq":11,"gemini":1,"diff":13}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 7 s; slowest mean 1 s, median 0 s, 90% 5 s, max 17 s

### Run "all", remove (65)

- Time: mean 64 s, median 14 s, 90% 188 s, max 601 s; ended {"done":63,"stopped":2}; versions solved mean 81, median 78, 90% 134, max 155
- A unique version found: 60 (92%); unique versions per run mean 30, median 30, 90% 53, max 71
- Fewest changes vs the changes that broke it: fewer 0, as many 42, more 18
- The original puzzle again: as fewest changes 4, among the three 4; the original solution (fewest changes) 14
- Edges as in the original solution: fewest changes mean 86%, median 90%, lowest 41%; fastest mean 85%, median 88%, lowest 33%; slowest mean 84%, median 88%, lowest 41%
- Fewest-changes versions: {"adds":75,"removes":0,"modifies":10}; clue types {"polyomino":7,"area":11,"palisade":7,"compass":10,"watchtower":4,"wall":7,"delta":4,"ineq":5,"gemini":1,"diff":6}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 7 s; slowest mean 2 s, median 0 s, 90% 8 s, max 17 s

### Run "all", modify (35)

- Time: mean 41 s, median 10 s, 90% 186 s, max 349 s; ended {"done":35}; versions solved mean 73, median 62, 90% 124, max 148
- A unique version found: 33 (94%); unique versions per run mean 28, median 29, 90% 57, max 70
- Fewest changes vs the changes that broke it: fewer 0, as many 30, more 3
- The original puzzle again: as fewest changes 15, among the three 16; the original solution (fewest changes) 15
- Edges as in the original solution: fewest changes mean 92%, median 98%, lowest 56%; fastest mean 82%, median 87%, lowest 42%; slowest mean 86%, median 92%, lowest 49%
- Fewest-changes versions: {"adds":13,"removes":0,"modifies":23}; clue types {"polyomino":6,"area":7,"palisade":4,"ineq":6,"compass":6,"watchtower":1,"diff":4}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 1 s; slowest mean 1 s, median 0 s, 90% 4 s, max 10 s

### Run "all", multi (29)

- Time: mean 42 s, median 7 s, 90% 271 s, max 392 s; ended {"done":29}; versions solved mean 69, median 75, 90% 128, max 136
- A unique version found: 23 (79%); unique versions per run mean 21, median 21, 90% 52, max 64
- Fewest changes vs the changes that broke it: fewer 12, as many 4, more 7
- The original puzzle again: as fewest changes 0, among the three 0; the original solution (fewest changes) 1
- Edges as in the original solution: fewest changes mean 79%, median 79%, lowest 50%; fastest mean 79%, median 78%, lowest 50%; slowest mean 81%, median 80%, lowest 46%
- Fewest-changes versions: {"adds":50,"removes":0,"modifies":1}; clue types {"diff":3,"wall":9,"compass":2,"palisade":4,"watchtower":1,"polyomino":2,"area":2,"delta":2}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 0 s; slowest mean 0 s, median 0 s, 90% 0 s, max 3 s

### Run "all", add (6)

- Time: mean 54 s, median 37 s, 90% 127 s, max 127 s; ended {"done":6}; versions solved mean 62, median 75, 90% 83, max 83
- A unique version found: 5 (83%); unique versions per run mean 21, median 27, 90% 51, max 51
- Fewest changes vs the changes that broke it: fewer 0, as many 3, more 2
- The original puzzle again: as fewest changes 0, among the three 0; the original solution (fewest changes) 0
- Edges as in the original solution: fewest changes mean 88%, median 93%, lowest 64%; fastest mean 89%, median 96%, lowest 64%; slowest mean 89%, median 94%, lowest 64%
- Fewest-changes versions: {"adds":9,"removes":0,"modifies":4}; clue types {"palisade":3,"compass":2,"wall":2}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 1 s, max 1 s; slowest mean 4 s, median 0 s, 90% 9 s, max 9 s

### Per kind

| mode | kind | cases | all: found / fewer-or-as-many / original back / edges kept (mean) / time mean, max |
|---|---|---|---|
| remove | roses | 1 | 0 / 0 / 0 / - / 3 s, 3 s |
| remove | polyominoes | 7 | 7 / 6 / 0 / 85% / 95 s, 600 s |
| remove | areaNumbers | 6 | 6 / 4 / 1 / 89% / 14 s, 29 s |
| remove | palisades | 6 | 6 / 3 / 0 / 87% / 59 s, 318 s |
| remove | compasses | 7 | 7 / 3 / 1 / 88% / 60 s, 188 s |
| remove | watchtowers | 7 | 7 / 6 / 1 / 85% / 21 s, 94 s |
| remove | wall | 4 | 4 / 4 / 1 / 80% / 4 s, 7 s |
| remove | delta | 7 | 7 / 5 / 0 / 87% / 179 s, 601 s |
| remove | gemini | 6 | 4 / 4 / 0 / 94% / 131 s, 356 s |
| remove | ltgt | 7 | 6 / 5 / 0 / 83% / 28 s, 70 s |
| remove | diff | 7 | 6 / 2 / 0 / 80% / 36 s, 160 s |
| modify | polyominoes | 5 | 5 / 5 / 0 / 80% / 11 s, 21 s |
| modify | areaNumbers | 5 | 5 / 5 / 5 / 100% / 140 s, 349 s |
| modify | palisades | 4 | 4 / 3 / 1 / 81% / 23 s, 49 s |
| modify | compasses | 6 | 6 / 4 / 0 / 88% / 75 s, 234 s |
| modify | watchtowers | 6 | 4 / 4 / 0 / 96% / 13 s, 27 s |
| modify | ltgt | 5 | 5 / 5 / 5 / 100% / 10 s, 28 s |
| modify | diff | 4 | 4 / 4 / 4 / 100% / 5 s, 7 s |
| multi | mixed | 29 | 23 / 16 / 0 / 79% / 42 s, 392 s |
| add | roses | 1 | 1 / 1 / 0 / 97% / 15 s, 15 s |
| add | solitude | 5 | 4 / 2 / 0 / 85% / 62 s, 127 s |

## Report, core v164

195 cases: 135 broken into several solutions, 60 stayed unique or became impossible (skipped), 0 errors.

### Run "all", every case (135)

- Time: mean 64 s, median 14 s, 90% 166 s, max 603 s; ended {"done":132,"stopped":3}; versions solved mean 98, median 91, 90% 187, max 227
- A unique version found: 122 (90%); unique versions per run mean 30, median 29, 90% 56, max 90
- Fewest changes vs the changes that broke it: fewer 15, as many 95, more 12
- The original puzzle again: as fewest changes 22, among the three 25; the original solution (fewest changes) 31
- Edges as in the original solution: fewest changes mean 87%, median 92%, lowest 43%; fastest mean 82%, median 86%, lowest 25%; slowest mean 84%, median 89%, lowest 42%
- Fewest-changes versions: {"adds":115,"removes":0,"modifies":40}; clue types {"polyomino":15,"area":21,"palisade":18,"compass":19,"watchtower":6,"wall":17,"delta":5,"gemini":3,"ineq":12,"diff":12}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 9 s; slowest mean 1 s, median 0 s, 90% 3 s, max 13 s

### Run "all", remove (65)

- Time: mean 77 s, median 21 s, 90% 321 s, max 600 s; ended {"done":63,"stopped":2}; versions solved mean 106, median 101, 90% 193, max 227
- A unique version found: 61 (94%); unique versions per run mean 33, median 32, 90% 56, max 85
- Fewest changes vs the changes that broke it: fewer 0, as many 56, more 5
- The original puzzle again: as fewest changes 7, among the three 9; the original solution (fewest changes) 16
- Edges as in the original solution: fewest changes mean 89%, median 93%, lowest 50%; fastest mean 85%, median 88%, lowest 25%; slowest mean 88%, median 93%, lowest 50%
- Fewest-changes versions: {"adds":58,"removes":0,"modifies":10}; clue types {"polyomino":6,"area":11,"palisade":7,"compass":10,"watchtower":3,"wall":8,"delta":3,"gemini":3,"ineq":6,"diff":6}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 9 s; slowest mean 1 s, median 0 s, 90% 4 s, max 13 s

### Run "all", modify (35)

- Time: mean 36 s, median 11 s, 90% 144 s, max 275 s; ended {"done":35}; versions solved mean 89, median 75, 90% 170, max 204
- A unique version found: 33 (94%); unique versions per run mean 31, median 30, 90% 62, max 90
- Fewest changes vs the changes that broke it: fewer 0, as many 32, more 1
- The original puzzle again: as fewest changes 15, among the three 16; the original solution (fewest changes) 15
- Edges as in the original solution: fewest changes mean 92%, median 98%, lowest 59%; fastest mean 83%, median 87%, lowest 42%; slowest mean 85%, median 92%, lowest 45%
- Fewest-changes versions: {"adds":11,"removes":0,"modifies":23}; clue types {"polyomino":6,"area":7,"palisade":4,"ineq":6,"compass":5,"watchtower":2,"diff":4}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 1 s; slowest mean 1 s, median 0 s, 90% 2 s, max 10 s

### Run "all", multi (29)

- Time: mean 71 s, median 13 s, 90% 454 s, max 603 s; ended {"done":28,"stopped":1}; versions solved mean 98, median 93, 90% 185, max 189
- A unique version found: 23 (79%); unique versions per run mean 22, median 22, 90% 55, max 72
- Fewest changes vs the changes that broke it: fewer 15, as many 4, more 4
- The original puzzle again: as fewest changes 0, among the three 0; the original solution (fewest changes) 0
- Edges as in the original solution: fewest changes mean 75%, median 75%, lowest 43%; fastest mean 74%, median 75%, lowest 43%; slowest mean 72%, median 75%, lowest 42%
- Fewest-changes versions: {"adds":37,"removes":0,"modifies":3}; clue types {"compass":2,"area":3,"palisade":4,"watchtower":1,"polyomino":3,"wall":7,"delta":2,"diff":2}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 0 s; slowest mean 0 s, median 0 s, 90% 0 s, max 2 s

### Run "all", add (6)

- Time: mean 56 s, median 37 s, 90% 130 s, max 130 s; ended {"done":6}; versions solved mean 69, median 89, 90% 103, max 103
- A unique version found: 5 (83%); unique versions per run mean 25, median 27, 90% 60, max 60
- Fewest changes vs the changes that broke it: fewer 0, as many 3, more 2
- The original puzzle again: as fewest changes 0, among the three 0; the original solution (fewest changes) 0
- Edges as in the original solution: fewest changes mean 88%, median 93%, lowest 64%; fastest mean 89%, median 96%, lowest 64%; slowest mean 88%, median 93%, lowest 64%
- Fewest-changes versions: {"adds":9,"removes":0,"modifies":4}; clue types {"palisade":3,"compass":2,"wall":2}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 1 s, max 1 s; slowest mean 4 s, median 0 s, 90% 10 s, max 10 s

### Per kind

| mode | kind | cases | all: found / fewer-or-as-many / original back / edges kept (mean) / time mean, max |
|---|---|---|---|
| remove | polyominoes | 7 | 7 / 7 / 0 / 85% / 103 s, 600 s |
| remove | roses | 1 | 0 / 0 / 0 / - / 10 s, 10 s |
| remove | areaNumbers | 6 | 6 / 5 / 1 / 97% / 24 s, 50 s |
| remove | palisades | 6 | 6 / 5 / 0 / 86% / 101 s, 539 s |
| remove | compasses | 7 | 7 / 7 / 2 / 92% / 121 s, 416 s |
| remove | watchtowers | 7 | 7 / 7 / 1 / 94% / 25 s, 112 s |
| remove | wall | 4 | 4 / 4 / 1 / 83% / 5 s, 13 s |
| remove | delta | 7 | 7 / 6 / 1 / 90% / 163 s, 600 s |
| remove | gemini | 6 | 4 / 4 / 0 / 92% / 146 s, 367 s |
| remove | ltgt | 7 | 7 / 5 / 1 / 81% / 29 s, 65 s |
| remove | diff | 7 | 6 / 6 / 0 / 86% / 39 s, 151 s |
| modify | polyominoes | 5 | 5 / 5 / 0 / 79% / 13 s, 35 s |
| modify | areaNumbers | 5 | 5 / 5 / 5 / 100% / 106 s, 275 s |
| modify | palisades | 4 | 4 / 3 / 1 / 81% / 23 s, 47 s |
| modify | compasses | 6 | 6 / 6 / 0 / 89% / 65 s, 195 s |
| modify | watchtowers | 6 | 4 / 4 / 0 / 96% / 16 s, 38 s |
| modify | ltgt | 5 | 5 / 5 / 5 / 100% / 13 s, 31 s |
| modify | diff | 4 | 4 / 4 / 4 / 100% / 7 s, 13 s |
| multi | mixed | 29 | 23 / 19 / 0 / 75% / 71 s, 603 s |
| add | roses | 1 | 1 / 1 / 0 / 97% / 21 s, 21 s |
| add | solitude | 5 | 4 / 2 / 0 / 85% / 63 s, 130 s |
