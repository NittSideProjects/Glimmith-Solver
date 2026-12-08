<!-- node tools/mu_bench.js --multi 40 --add 15 --runs all --jobs 3 --limit-s 600 --seed 1, GLIMMITH_CORE = solver-core.v165.js; compared with the v164 run of make_unique_v164.md; the raw .jsonl holds clue positions and is not kept here -->
# Make unique: core v165 (V1.1.25) against core v164 (V1.1.24)

The same 195 base-game cases as dev/results/make_unique_v164.md (135 broken into several solutions). v165 adds two things:
roses can be added, and between versions of the same cost and the same kinds of changes, the one closest to the puzzle's known
solutions comes first (the "agreement": edge by edge, the share of the known solutions that agree with the version's solution).

## Summary

| | v164 | v165 |
|---|---|---|
| fewest changes: fewer or as many as broke it, every case | 110 | 111 |
| the original puzzle again: as fewest changes / among the three results | 22 / 25 | 24 / 31 |
| fewest changes has the original solution | 31 | 34 |
| edges kept (fewest changes), every case: mean / median | 87% / 92% | 88% / 93% |
| one clue removed: unique version found / in one change | 61 / 56 | 62 / 57 |
| one clue changed: the original puzzle again | 15 | 16 |
| two or three removed: edges kept, mean | 75% | 76% |
| time per run: mean / median / 90% / max | 64 s / 14 s / 166 s / 603 s | 73 s / 17 s / 215 s / 604 s |

Case by case: the fewest changes is never more in v165 (one better: Zone2/0838, a removed rose, now put back in one change).
Where the cost is the same, the version found keeps more of the original solution's edges in 12 cases and fewer in 1.

## Tried and left out

- Agreement placed before the kind of changes (an add with higher agreement beating a modify): it kept more edges where a clue
  was removed, but where a clue was changed the original puzzle came back in only 6 of 35 cases (v164: 15). The known solutions
  follow the wrong clue, so the versions that keep it agree with them more.
- The level's states kept by agreement: fewer different targets, versions lost (the page test board, 4x4 with two area numbers,
  found none within 3 compass changes).
- A set of roses, one of each type, added at once (the two puzzles that lost one rose of each type): no set placed from the known
  solutions made them unique. The lost piece lies across several pieces of every known solution; the original two tiles are one
  pair among hundreds.

## Still not fixed in as many changes as broke them (v165)

- Zone3/1380 broken by 1: 2 changes (remove area)
- Zone2/0294 broken by 1: 3 changes (remove palisade)
- Zone2/0850 broken by 1: 2 changes (remove delta)
- Zone3/1286 broken by 1: none found (remove gemini)
- Zone3/0586 broken by 1: none found (remove gemini)
- Zone3/0251 broken by 1: 3 changes (remove ineq)
- Zone3/1413 broken by 1: 2 changes (remove ineq)
- Zone3/0638 broken by 1: none found (remove diff)
- Zone3/0902 broken by 1: 2 changes (modify palisade)
- Zone3/0662 broken by 1: none found (modify watchtower)
- Zone3/0491 broken by 1: none found (modify watchtower)
- Zone3/1383 broken by 3: none found (remove diff; remove wall; remove diff)
- Zone2/0557 broken by 2: none found (remove rose; remove rose)
- Zone3/0969 broken by 2: none found (remove palisade; remove palisade)
- Zone2/1187 broken by 2: 3 changes (remove wall; remove wall)
- Zone2/0449 broken by 3: 4 changes (remove palisade; remove palisade; remove palisade)
- Zone2/0048 broken by 2: 4 changes (remove palisade; remove palisade)
- Zone3/0312 broken by 2: none found (remove compass; remove compass)
- Zone1/0833 broken by 3: none found (remove rose; remove rose; remove rose)
- Zone2/0241 broken by 2: none found (remove area; remove area)
- Zone2/0169 broken by 2: 3 changes (remove area; remove area)
- Zone3/0980 broken by 1: 5 changes (add area 12)
- Zone2/1321 broken by 1: 5 changes (add area 15)
- Zone2/0567 broken by 1: none found (add area 3)

## Report, core v165

195 cases: 135 broken into several solutions, 60 stayed unique or became impossible (skipped), 0 errors.

### Run "all", every case (135)

- Time: mean 73 s, median 17 s, 90% 215 s, max 604 s; ended {"done":131,"stopped":4}; versions solved mean 99, median 91, 90% 185, max 227
- A unique version found: 123 (91%); unique versions per run mean 30, median 29, 90% 56, max 90
- Fewest changes vs the changes that broke it: fewer 15, as many 96, more 12
- The original puzzle again: as fewest changes 24, among the three 31; the original solution (fewest changes) 34
- Edges as in the original solution: fewest changes mean 88%, median 93%, lowest 46%; fastest mean 83%, median 86%, lowest 25%; slowest mean 85%, median 90%, lowest 44%
- Fewest-changes versions: {"adds":116,"removes":0,"modifies":40}; clue types {"polyomino":15,"rose":1,"area":19,"palisade":18,"compass":20,"watchtower":5,"wall":17,"delta":6,"gemini":4,"ineq":12,"diff":12}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 9 s; slowest mean 1 s, median 0 s, 90% 4 s, max 15 s

### Run "all", remove (65)

- Time: mean 88 s, median 25 s, 90% 378 s, max 601 s; ended {"done":62,"stopped":3}; versions solved mean 106, median 101, 90% 193, max 227
- A unique version found: 62 (95%); unique versions per run mean 33, median 32, 90% 54, max 85
- Fewest changes vs the changes that broke it: fewer 0, as many 57, more 5
- The original puzzle again: as fewest changes 8, among the three 14; the original solution (fewest changes) 18
- Edges as in the original solution: fewest changes mean 89%, median 94%, lowest 50%; fastest mean 86%, median 90%, lowest 25%; slowest mean 89%, median 95%, lowest 50%
- Fewest-changes versions: {"adds":59,"removes":0,"modifies":10}; clue types {"polyomino":6,"rose":1,"area":9,"palisade":7,"compass":10,"watchtower":3,"wall":8,"delta":4,"gemini":4,"ineq":6,"diff":6}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 9 s; slowest mean 1 s, median 0 s, 90% 5 s, max 15 s

### Run "all", modify (35)

- Time: mean 46 s, median 11 s, 90% 172 s, max 340 s; ended {"done":35}; versions solved mean 89, median 75, 90% 170, max 204
- A unique version found: 33 (94%); unique versions per run mean 31, median 30, 90% 62, max 90
- Fewest changes vs the changes that broke it: fewer 0, as many 32, more 1
- The original puzzle again: as fewest changes 16, among the three 17; the original solution (fewest changes) 16
- Edges as in the original solution: fewest changes mean 93%, median 98%, lowest 59%; fastest mean 83%, median 87%, lowest 47%; slowest mean 88%, median 94%, lowest 49%
- Fewest-changes versions: {"adds":11,"removes":0,"modifies":23}; clue types {"polyomino":6,"area":7,"palisade":4,"ineq":6,"compass":6,"watchtower":1,"diff":4}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 1 s; slowest mean 1 s, median 0 s, 90% 4 s, max 9 s

### Run "all", multi (29)

- Time: mean 77 s, median 13 s, 90% 524 s, max 604 s; ended {"done":28,"stopped":1}; versions solved mean 98, median 97, 90% 185, max 189
- A unique version found: 23 (79%); unique versions per run mean 22, median 22, 90% 55, max 73
- Fewest changes vs the changes that broke it: fewer 15, as many 4, more 4
- The original puzzle again: as fewest changes 0, among the three 0; the original solution (fewest changes) 0
- Edges as in the original solution: fewest changes mean 76%, median 75%, lowest 46%; fastest mean 73%, median 75%, lowest 42%; slowest mean 73%, median 74%, lowest 44%
- Fewest-changes versions: {"adds":37,"removes":0,"modifies":3}; clue types {"compass":2,"area":3,"palisade":4,"watchtower":1,"polyomino":3,"wall":7,"delta":2,"diff":2}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 0 s, max 0 s; slowest mean 0 s, median 0 s, 90% 0 s, max 2 s

### Run "all", add (6)

- Time: mean 58 s, median 39 s, 90% 126 s, max 126 s; ended {"done":6}; versions solved mean 71, median 89, 90% 105, max 105
- A unique version found: 5 (83%); unique versions per run mean 26, median 27, 90% 65, max 65
- Fewest changes vs the changes that broke it: fewer 0, as many 3, more 2
- The original puzzle again: as fewest changes 0, among the three 0; the original solution (fewest changes) 0
- Edges as in the original solution: fewest changes mean 88%, median 93%, lowest 64%; fastest mean 89%, median 96%, lowest 64%; slowest mean 88%, median 94%, lowest 64%
- Fewest-changes versions: {"adds":9,"removes":0,"modifies":4}; clue types {"palisade":3,"compass":2,"wall":2}
- Solve time of the results: fastest mean 0 s, median 0 s, 90% 2 s, max 2 s; slowest mean 3 s, median 0 s, 90% 9 s, max 9 s

### Per kind

| mode | kind | cases | all: found / fewer-or-as-many / original back / edges kept (mean) / time mean, max |
|---|---|---|---|
| remove | polyominoes | 7 | 7 / 7 / 0 / 85% / 105 s, 600 s |
| remove | roses | 1 | 1 / 1 / 0 / 95% / 17 s, 17 s |
| remove | areaNumbers | 6 | 6 / 5 / 1 / 97% / 26 s, 60 s |
| remove | palisades | 6 | 6 / 5 / 0 / 86% / 113 s, 601 s |
| remove | compasses | 7 | 7 / 7 / 2 / 92% / 145 s, 494 s |
| remove | watchtowers | 7 | 7 / 7 / 1 / 94% / 28 s, 120 s |
| remove | wall | 4 | 4 / 4 / 1 / 83% / 5 s, 13 s |
| remove | delta | 7 | 7 / 6 / 1 / 90% / 174 s, 600 s |
| remove | gemini | 6 | 4 / 4 / 1 / 97% / 176 s, 430 s |
| remove | ltgt | 7 | 7 / 5 / 1 / 81% / 37 s, 82 s |
| remove | diff | 7 | 6 / 6 / 0 / 90% / 52 s, 215 s |
| modify | polyominoes | 5 | 5 / 5 / 0 / 81% / 16 s, 44 s |
| modify | areaNumbers | 5 | 5 / 5 / 5 / 100% / 135 s, 340 s |
| modify | palisades | 4 | 4 / 3 / 2 / 85% / 30 s, 62 s |
| modify | compasses | 6 | 6 / 6 / 0 / 88% / 89 s, 255 s |
| modify | watchtowers | 6 | 4 / 4 / 0 / 97% / 17 s, 42 s |
| modify | ltgt | 5 | 5 / 5 / 5 / 100% / 13 s, 31 s |
| modify | diff | 4 | 4 / 4 / 4 / 100% / 7 s, 14 s |
| multi | mixed | 29 | 23 / 19 / 0 / 76% / 77 s, 604 s |
| add | roses | 1 | 1 / 1 / 0 / 97% / 26 s, 26 s |
| add | solitude | 5 | 4 / 2 / 0 / 86% / 65 s, 126 s |
