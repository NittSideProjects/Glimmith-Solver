# Glimmith corpus run

* puzzles in this report: **1225**   (runs merged: 1; the latest record of each puzzle counts)
* solver core: `solver-core.v141.js` (sha1 0ea6f9353e3a), node v22.23.4, linux x64, 4 cores (Intel(R) Xeon(R) Processor @ 2.10GHz), jobs 1
* hard limit per puzzle: 300 s (worker killed 3 s after that); solver settings = the page's defaults: {"testMs":100,"restart":"continue","order":"clues","focusMode":"near","nearShare":0.4,"useWitness":true,"stopAtTwo":true,"nodeBudget":0}
* summed solver time: 12.6 min

How to read the edge columns: every edge that is not a hand-drawn wall is decided by exactly one of **instant** (first propagation, nothing assumed), **probe** (look-ahead: assume it, propagate, contradiction; still no search), **scan** ("wall per wall": a narrow exact search per edge, plus the edges that then follow by propagation; the column "proved by the search itself" counts only the edges the search settled directly) or is **left** for the final exact solver. The four shares are means over the puzzles of the row (percent of that puzzle's edges).

## Verdicts

| verdict | puzzles | meaning |
|---|---|---|
| UNIQUE | 1225 | the solver proved the stored solution is the only tiling |

## Time and edge split by zone and difficulty

| zone / difficulty | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 d1 | 55 | 25 | 64 | 103 | 137 | 3.8 | 98% | 2% | 0% | 0% | 0% |  |
| Zone1 d2 | 75 | 36 | 82 | 179 | 2658 | 10.9 | 85% | 12% | 1% | 0% | 3% |  |
| Zone1 d3 | 77 | 40 | 100 | 239 | 1715 | 13.2 | 72% | 21% | 0% | 0% | 7% |  |
| Zone1 d4 | 51 | 56 | 167 | 474 | 2414 | 13.6 | 60% | 31% | 0% | 0% | 9% |  |
| Zone1 d5 | 33 | 75 | 397 | 1866 | 14130 | 34.7 | 45% | 42% | 6% | 0% | 12% |  |
| Zone1 d6 | 15 | 98 | 441 | 6419 | 46815 | 68.6 | 46% | 26% | 12% | 0% | 27% |  |
| Zone1 d7 | 3 | 99 | 630 | 686 | 700 | 1.4 | 50% | 50% | 0% | 0% | 0% |  |
| Zone2 d1 | 48 | 21 | 60 | 88 | 110 | 3.0 | 94% | 6% | 0% | 0% | 0% |  |
| Zone2 d2 | 104 | 30 | 84 | 197 | 1115 | 13.1 | 67% | 29% | 0% | 0% | 5% |  |
| Zone2 d3 | 119 | 37 | 115 | 261 | 971 | 18.6 | 51% | 40% | 0% | 0% | 9% |  |
| Zone2 d4 | 86 | 47 | 138 | 915 | 28610 | 86.4 | 43% | 45% | 0% | 0% | 12% |  |
| Zone2 d5 | 47 | 60 | 245 | 869 | 5526 | 25.9 | 44% | 44% | 0% | 0% | 11% |  |
| Zone2 d6 | 26 | 78 | 388 | 2087 | 6178 | 23.1 | 33% | 52% | 0% | 0% | 15% |  |
| Zone2 d7 | 8 | 90 | 1296 | 4347 | 6469 | 15.6 | 27% | 45% | 0% | 0% | 28% |  |
| Zone3 d1 | 45 | 17 | 65 | 87 | 270 | 3.3 | 94% | 6% | 0% | 0% | 0% |  |
| Zone3 d2 | 103 | 31 | 76 | 183 | 449 | 10.7 | 73% | 23% | 0% | 0% | 4% |  |
| Zone3 d3 | 114 | 43 | 114 | 527 | 8629 | 36.4 | 66% | 27% | 0% | 0% | 6% |  |
| Zone3 d4 | 84 | 55 | 202 | 2563 | 20111 | 95.4 | 48% | 39% | 0% | 0% | 14% |  |
| Zone3 d5 | 56 | 74 | 392 | 3756 | 17037 | 90.4 | 37% | 54% | 0% | 0% | 9% |  |
| Zone3 d6 | 46 | 91 | 561 | 3958 | 10267 | 72.7 | 32% | 57% | 1% | 0% | 11% |  |
| Zone3 d7 | 30 | 113 | 1645 | 8843 | 32524 | 117.9 | 23% | 50% | 3% | 0% | 27% |  |

## By zone

| zone | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 | 309 | 46 | 103 | 505 | 46815 | 146.3 | 74% | 20% | 1% | 0% | 6% |  |
| Zone2 | 438 | 42 | 113 | 486 | 28610 | 185.7 | 56% | 36% | 0% | 0% | 9% |  |
| Zone3 | 478 | 53 | 146 | 1585 | 32524 | 426.7 | 58% | 34% | 0% | 0% | 9% |  |

## By difficulty (all zones)

| difficulty | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| d1 | 148 | 21 | 63 | 93 | 270 | 10.1 | 95% | 5% | 0% | 0% | 0% |  |
| d2 | 282 | 32 | 80 | 185 | 2658 | 34.7 | 74% | 22% | 0% | 0% | 4% |  |
| d3 | 310 | 40 | 113 | 353 | 8629 | 68.2 | 62% | 31% | 0% | 0% | 8% |  |
| d4 | 221 | 52 | 170 | 982 | 28610 | 195.4 | 49% | 39% | 0% | 0% | 12% |  |
| d5 | 136 | 69 | 315 | 2198 | 17037 | 151.0 | 42% | 48% | 1% | 0% | 11% |  |
| d6 | 87 | 88 | 465 | 4041 | 46815 | 164.4 | 35% | 51% | 3% | 0% | 15% |  |
| d7 | 41 | 107 | 1373 | 8643 | 32524 | 135.0 | 26% | 49% | 2% | 0% | 25% |  |

## By mechanic (the game's category)

| category | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 1-single-shape | 11 | 17 | 50 | 73 | 75 | 0.6 | 91% | 9% | 0% | 0% | 0% |  |
| Zone1 2-shape-bank | 11 | 33 | 52 | 75 | 193 | 0.7 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 3-gemini-delta | 8 | 26 | 72 | 101 | 123 | 0.6 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 4-slash-pack | 5 | 25 | 80 | 97 | 108 | 0.4 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 5-shape-bank | 31 | 63 | 98 | 175 | 277 | 3.4 | 97% | 3% | 0% | 0% | 0% |  |
| Zone1 6-gemini-delta | 33 | 40 | 107 | 436 | 2658 | 8.8 | 74% | 20% | 3% | 0% | 6% |  |
| Zone1 7-slash-pack | 36 | 48 | 122 | 245 | 46815 | 52.1 | 89% | 10% | 0% | 0% | 1% |  |
| Zone1 8-poly | 39 | 42 | 81 | 128 | 630 | 3.9 | 87% | 13% | 0% | 0% | 0% |  |
| Zone1 9-region-size-x | 44 | 44 | 100 | 878 | 7585 | 23.5 | 58% | 31% | 6% | 0% | 11% |  |
| Zone1 10-same-shape-no-touch | 41 | 45 | 167 | 910 | 4670 | 19.1 | 47% | 38% | 2% | 0% | 15% |  |
| Zone1 11-mixed-rules | 50 | 60 | 213 | 809 | 14130 | 33.3 | 55% | 32% | 0% | 0% | 13% |  |
| Zone2 1-area-numbers | 43 | 43 | 107 | 876 | 6178 | 17.8 | 59% | 35% | 0% | 0% | 5% |  |
| Zone2 2-palisade | 60 | 41 | 79 | 169 | 357 | 5.9 | 74% | 24% | 0% | 0% | 1% |  |
| Zone2 3-all-regions-same | 28 | 41 | 184 | 926 | 1870 | 11.4 | 18% | 43% | 0% | 0% | 39% |  |
| Zone2 4-all-regions-different | 48 | 33 | 132 | 284 | 1968 | 9.7 | 72% | 23% | 0% | 0% | 5% |  |
| Zone2 5-minmax | 46 | 41 | 141 | 483 | 13542 | 23.3 | 57% | 32% | 0% | 0% | 11% |  |
| Zone2 6-same-size-no-touch | 45 | 43 | 105 | 477 | 11797 | 25.2 | 59% | 32% | 0% | 0% | 9% |  |
| Zone2 7-1SPR | 37 | 43 | 113 | 542 | 2189 | 10.3 | 46% | 45% | 0% | 0% | 8% |  |
| Zone2 8-all-rectangles | 40 | 46 | 115 | 470 | 6484 | 21.4 | 78% | 19% | 0% | 0% | 3% |  |
| Zone2 9-no-rectangles | 43 | 38 | 129 | 465 | 3437 | 12.8 | 26% | 66% | 0% | 0% | 8% |  |
| Zone2 10-zone2-mixed | 48 | 48 | 128 | 622 | 28610 | 47.7 | 45% | 45% | 0% | 0% | 10% |  |
| Zone3 1-tatami | 70 | 44 | 96 | 294 | 2734 | 16.9 | 60% | 31% | 1% | 0% | 8% |  |
| Zone3 2-loopy | 58 | 61 | 107 | 486 | 14807 | 26.7 | 61% | 34% | 0% | 0% | 5% |  |
| Zone3 3-vertex-radar | 59 | 44 | 112 | 592 | 8629 | 31.9 | 50% | 44% | 1% | 0% | 6% |  |
| Zone3 4-difference | 53 | 38 | 121 | 492 | 8641 | 25.3 | 45% | 36% | 0% | 0% | 19% |  |
| Zone3 5-inequality | 56 | 39 | 113 | 675 | 2589 | 16.4 | 52% | 41% | 1% | 0% | 6% |  |
| Zone3 6-compass | 34 | 29 | 69 | 129 | 14450 | 20.5 | 95% | 5% | 0% | 0% | 0% |  |
| Zone3 6-compass-main | 66 | 56 | 448 | 4843 | 13334 | 103.3 | 76% | 16% | 0% | 0% | 8% |  |
| Zone3 7-finalboss | 1 | 176 | 1417 | 1417 | 1417 | 1.4 | 51% | 49% | 0% | 0% | 0% |  |
| Zone3 7-zone3-mixed | 47 | 64 | 343 | 1963 | 20111 | 70.8 | 44% | 48% | 0% | 0% | 8% |  |
| Zone3 8-endgame | 34 | 113 | 1057 | 9594 | 32524 | 113.6 | 33% | 49% | 3% | 0% | 18% |  |

## By feature tag (a puzzle counts once per tag it has)

| feature | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| area | 219 | 47 | 113 | 1670 | 13542 | 167.9 | 51% | 41% | 0% | 0% | 8% |  |
| bank | 235 | 49 | 100 | 465 | 3489 | 53.1 | 81% | 14% | 1% | 0% | 4% |  |
| compass | 128 | 52 | 326 | 4122 | 17037 | 174.3 | 77% | 17% | 0% | 0% | 6% |  |
| palisade | 169 | 51 | 99 | 346 | 32524 | 96.4 | 58% | 38% | 0% | 0% | 3% |  |
| rose | 179 | 56 | 185 | 1371 | 46815 | 160.3 | 60% | 29% | 0% | 0% | 11% |  |
| stamp | 171 | 53 | 129 | 1106 | 14130 | 100.1 | 58% | 33% | 0% | 0% | 9% |  |
| wall-delta | 98 | 49 | 153 | 1081 | 7585 | 52.6 | 62% | 26% | 4% | 0% | 12% |  |
| wall-diff | 69 | 46 | 153 | 599 | 8641 | 31.8 | 41% | 43% | 0% | 0% | 16% |  |
| wall-gemini | 116 | 49 | 203 | 1626 | 32524 | 111.0 | 55% | 30% | 3% | 0% | 15% |  |
| wall-gt | 67 | 46 | 138 | 737 | 20111 | 40.4 | 45% | 49% | 1% | 0% | 6% |  |
| wall-lt | 64 | 46 | 130 | 778 | 20111 | 39.7 | 50% | 44% | 1% | 0% | 6% |  |
| wall-plain | 387 | 47 | 115 | 783 | 46815 | 280.2 | 58% | 31% | 1% | 0% | 11% |  |
| watchtower | 85 | 55 | 150 | 1557 | 20111 | 78.8 | 47% | 44% | 2% | 0% | 8% |  |

## The 30 slowest puzzles

| id | category | diff | size | tiles | total s | ctx / instant / probe / scan / final (s) | instant | probe | scan | left | tests | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1/1434 | 7-slash-pack | 6 | 15x15 | 172 | 46.8 | 0.02 / 0.36 / 7.69 / 0.00 / 38.7 | 17% | 35% | 0% | 48% | 0 | UNIQUE |
| Zone3/1248 | 8-endgame | 7 | 10x10 | 100 | 32.5 | 0.00 / 0.07 / 1.48 / 0.00 / 31.0 | 0% | 0% | 0% | 100% | 60 | UNIQUE |
| Zone2/0864b | 10-zone2-mixed | 4 | 10x10 | 72 | 28.6 | 0.00 / 2.27 / 0.28 / 0.00 / 26.0 | 13% | 11% | 0% | 76% | 60 | UNIQUE |
| Zone3/1137 | 7-zone3-mixed | 4 | 11x9 | 99 | 20.1 | 0.01 / 0.08 / 2.50 / 0.00 / 17.5 | 27% | 2% | 0% | 71% | 0 | UNIQUE |
| Zone3/0631 | 7-zone3-mixed | 5 | 12x12 | 117 | 17.0 | 0.11 / 1.55 / 15.3 / 0.00 / 0.02 | 20% | 80% | 0% | 0% | 0 | UNIQUE |
| Zone3/0970 | 2-loopy | 4 | 16x13 | 115 | 14.8 | 0.00 / 0.04 / 0.58 / 0.00 / 14.2 | 19% | 2% | 0% | 79% | 61 | UNIQUE |
| Zone3/1395b | 6-compass | 5 | 14x16 | 138 | 14.5 | 0.13 / 0.63 / 13.6 / 0.00 / 0.02 | 7% | 93% | 0% | 0% | 0 | UNIQUE |
| Zone1/1100 | 11-mixed-rules | 5 | 13x13 | 96 | 14.1 | 0.01 / 0.14 / 5.50 / 0.00 / 8.45 | 20% | 7% | 0% | 74% | 0 | UNIQUE |
| Zone2/1346 | 5-minmax | 4 | 6x6 | 36 | 13.5 | 0.00 / 0.02 / 0.07 / 0.00 / 13.4 | 2% | 0% | 0% | 98% | 60 | UNIQUE |
| Zone3/1086 | 6-compass-main | 5 | 7x7 | 49 | 13.3 | 0.00 / 3.34 / 9.18 / 0.00 / 0.78 | 7% | 2% | 0% | 90% | 0 | UNIQUE |
| Zone3/0208 | 8-endgame | 7 | 13x14 | 90 | 12.9 | 0.02 / 0.17 / 4.08 / 0.00 / 8.57 | 0% | 1% | 0% | 99% | 60 | UNIQUE |
| Zone2/1356 | 6-same-size-no-touch | 4 | 7x7 | 49 | 11.8 | 0.01 / 0.02 / 0.08 / 0.00 / 11.7 | 0% | 0% | 0% | 100% | 0 | UNIQUE |
| Zone3/1085a | 8-endgame | 6 | 12x12 | 144 | 10.3 | 0.02 / 0.10 / 8.87 / 0.00 / 1.25 | 3% | 65% | 0% | 31% | 0 | UNIQUE |
| Zone3/1322 | 8-endgame | 6 | 12x12 | 97 | 9.74 | 0.00 / 0.04 / 3.51 / 0.00 / 6.17 | 1% | 10% | 0% | 89% | 0 | UNIQUE |
| Zone3/1138 | 8-endgame | 7 | 11x11 | 121 | 9.25 | 0.00 / 0.04 / 2.52 / 0.00 / 6.67 | 2% | 0% | 98% | 98% | 0 | UNIQUE |
| Zone3/1258 | 6-compass-main | 7 | 13x13 | 169 | 8.80 | 0.05 / 0.41 / 8.30 / 0.00 / 0.03 | 19% | 81% | 0% | 0% | 0 | UNIQUE |
| Zone3/0268 | 8-endgame | 7 | 15x15 | 200 | 8.64 | 0.00 / 0.13 / 4.10 / 0.00 / 4.40 | 20% | 38% | 0% | 42% | 0 | UNIQUE |
| Zone3/0930d-real | 4-difference | 7 | 13x13 | 91 | 8.64 | 0.02 / 0.06 / 0.34 / 0.00 / 8.20 | 10% | 0% | 0% | 90% | 60 | UNIQUE |
| Zone3/0999 | 3-vertex-radar | 3 | 14x14 | 196 | 8.63 | 0.03 / 0.11 / 1.46 / 0.00 / 7.00 | 55% | 0% | 45% | 45% | 0 | UNIQUE |
| Zone3/0312 | 6-compass-main | 6 | 7x7 | 49 | 8.15 | 0.00 / 0.17 / 1.96 / 0.00 / 6.00 | 20% | 4% | 0% | 76% | 0 | UNIQUE |
| Zone3/1110 | 7-zone3-mixed | 4 | 9x9 | 81 | 8.09 | 0.03 / 1.57 / 5.12 / 0.00 / 1.34 | 28% | 2% | 0% | 70% | 0 | UNIQUE |
| Zone1/0116 | 9-region-size-x | 6 | 9x9 | 81 | 7.59 | 0.00 / 0.05 / 0.45 / 0.00 / 7.06 | 2% | 20% | 78% | 78% | 49 | UNIQUE |
| Zone3/0994 | 3-vertex-radar | 4 | 9x9 | 77 | 7.28 | 0.01 / 0.04 / 0.75 / 0.00 / 6.44 | 8% | 19% | 0% | 73% | 0 | UNIQUE |
| Zone3/1082 | 6-compass-main | 5 | 7x8 | 56 | 6.66 | 0.01 / 1.10 / 5.52 / 0.00 / 0.01 | 9% | 91% | 0% | 0% | 0 | UNIQUE |
| Zone2/1195 | 8-all-rectangles | 4 | 8x7 | 47 | 6.48 | 0.01 / 0.05 / 5.33 / 0.00 / 1.08 | 0% | 3% | 0% | 97% | 0 | UNIQUE |
| Zone2/1114 | 10-zone2-mixed | 7 | 10x9 | 86 | 6.47 | 0.01 / 0.10 / 5.98 / 0.00 / 0.36 | 27% | 40% | 0% | 33% | 0 | UNIQUE |
| Zone3/0928 | 4-difference | 6 | 9x7 | 63 | 6.33 | 0.00 / 2.24 / 2.74 / 0.00 / 1.32 | 20% | 2% | 0% | 78% | 0 | UNIQUE |
| Zone2/0745 | 1-area-numbers | 6 | 11x11 | 121 | 6.18 | 0.03 / 0.03 / 4.74 / 0.00 / 1.36 | 7% | 11% | 0% | 81% | 0 | UNIQUE |
| Zone3/0374 | 6-compass-main | 5 | 9x7 | 57 | 6.13 | 0.03 / 1.61 / 4.46 / 0.00 / 0.01 | 40% | 60% | 0% | 0% | 0 | UNIQUE |
| Zone3/1093 | 6-compass-main | 4 | 11x10 | 110 | 5.68 | 0.02 / 0.64 / 4.97 / 0.00 / 0.01 | 27% | 73% | 0% | 0% | 0 | UNIQUE |

## Outliers: much slower per tile than their peers (same category and difficulty; at least 0.3 s, at least 4x the peer median)

| id | category | diff | tiles | total s | ms per tile | peer median ms per tile | x peers | left |
|---|---|---|---|---|---|---|---|---|
| Zone2/0864b | 10-zone2-mixed | 4 | 72 | 28.6 | 397.4 | 3.3 | 120.3 | 76% |
| Zone2/1356 | 6-same-size-no-touch | 4 | 49 | 11.8 | 240.8 | 2.4 | 98.4 | 100% |
| Zone1/1434 | 7-slash-pack | 6 | 172 | 46.8 | 272.2 | 2.9 | 95 | 48% |
| Zone2/1346 | 5-minmax | 4 | 36 | 13.5 | 376.2 | 4.5 | 84.4 | 98% |
| Zone3/1137 | 7-zone3-mixed | 4 | 99 | 20.1 | 203.1 | 3.3 | 62.5 | 71% |
| Zone3/0970 | 2-loopy | 4 | 115 | 14.8 | 128.8 | 2.4 | 52.8 | 79% |
| Zone1/0116 | 9-region-size-x | 6 | 81 | 7.59 | 93.6 | 2.6 | 36.7 | 78% |
| Zone2/1352 | 6-same-size-no-touch | 5 | 40 | 3.78 | 94.6 | 3 | 31.9 | 94% |
| Zone3/1110 | 7-zone3-mixed | 4 | 81 | 8.09 | 99.8 | 3.3 | 30.7 | 70% |
| Zone2/0832 | 8-all-rectangles | 5 | 56 | 5.53 | 98.7 | 3.4 | 28.7 | 0% |
| Zone3/1248 | 8-endgame | 7 | 100 | 32.5 | 325.2 | 11.7 | 27.8 | 100% |
| Zone1/1100 | 11-mixed-rules | 5 | 96 | 14.1 | 147.2 | 5.5 | 27 | 74% |
| Zone3/1086 | 6-compass-main | 5 | 49 | 13.3 | 272.1 | 10.4 | 26.2 | 90% |
| Zone3/0631 | 7-zone3-mixed | 5 | 117 | 17.0 | 145.6 | 5.8 | 25.3 | 0% |
| Zone3/0994 | 3-vertex-radar | 4 | 77 | 7.28 | 94.5 | 3.8 | 24.7 | 73% |
| Zone2/1114 | 10-zone2-mixed | 7 | 86 | 6.47 | 75.2 | 3.1 | 24.1 | 33% |
| Zone1/0030 | 9-region-size-x | 6 | 60 | 3.62 | 60.4 | 2.6 | 23.7 | 96% |
| Zone3/0928 | 4-difference | 6 | 63 | 6.33 | 100.4 | 4.3 | 23.1 | 78% |
| Zone3/1395b | 6-compass | 5 | 138 | 14.5 | 104.7 | 4.6 | 22.8 | 0% |
| Zone3/0930d-real | 4-difference | 7 | 91 | 8.64 | 95 | 4.3 | 21.8 | 90% |
| Zone2/1195 | 8-all-rectangles | 4 | 47 | 6.48 | 138 | 6.4 | 21.4 | 97% |
| Zone2/0745 | 1-area-numbers | 6 | 121 | 6.18 | 51.1 | 3.1 | 16.2 | 81% |
| Zone3/0312 | 6-compass-main | 6 | 49 | 8.15 | 166.4 | 10.4 | 16 | 76% |
| Zone3/0999 | 3-vertex-radar | 3 | 196 | 8.63 | 44 | 3.2 | 13.9 | 45% |
| Zone3/1322 | 8-endgame | 6 | 97 | 9.74 | 100.4 | 7.3 | 13.8 | 89% |
| Zone2/0010 | 8-all-rectangles | 4 | 36 | 2.98 | 82.7 | 6.4 | 12.8 | 0% |
| Zone3/1260 | 6-compass-main | 3 | 49 | 4.43 | 90.4 | 7.2 | 12.5 | 75% |
| Zone3/0208 | 8-endgame | 7 | 90 | 12.9 | 142.8 | 11.7 | 12.2 | 99% |
| Zone3/1003 | 3-vertex-radar | 6 | 100 | 4.77 | 47.7 | 4 | 12 | 0% |
| Zone2/0850 | 9-no-rectangles | 6 | 49 | 2.30 | 47 | 4 | 11.9 | 75% |

## The 20 puzzles with the largest share of edges left to the final solver

| id | category | diff | tiles | spots | left | left % | total s | final s | verdict |
|---|---|---|---|---|---|---|---|---|---|
| Zone1/0099 | 6-gemini-delta | 2 | 50 | 73 | 73 | 100% | 2.66 | 2.27 | UNIQUE |
| Zone1/0276 | 10-same-shape-no-touch | 3 | 16 | 13 | 13 | 100% | 0.09 | 0.03 | UNIQUE |
| Zone1/1065 | 10-same-shape-no-touch | 3 | 25 | 40 | 40 | 100% | 0.17 | 0.04 | UNIQUE |
| Zone1/0130 | 9-region-size-x | 4 | 36 | 46 | 46 | 100% | 0.47 | 0.19 | UNIQUE |
| Zone1/0528 | 6-gemini-delta | 4 | 54 | 72 | 72 | 100% | 0.92 | 0.57 | UNIQUE |
| Zone2/1177 | 3-all-regions-same | 2 | 18 | 27 | 27 | 100% | 0.10 | 0.02 | UNIQUE |
| Zone2/0372 | 3-all-regions-same | 3 | 18 | 22 | 22 | 100% | 0.15 | 0.10 | UNIQUE |
| Zone2/1120 | 10-zone2-mixed | 3 | 18 | 23 | 23 | 100% | 0.11 | 0.03 | UNIQUE |
| Zone2/1345 | 5-minmax | 3 | 25 | 34 | 34 | 100% | 0.32 | 0.21 | UNIQUE |
| Zone2/1348 | 5-minmax | 4 | 25 | 37 | 37 | 100% | 0.92 | 0.73 | UNIQUE |
| Zone2/1351 | 5-minmax | 4 | 35 | 54 | 54 | 100% | 1.43 | 1.29 | UNIQUE |
| Zone2/1356 | 6-same-size-no-touch | 4 | 49 | 68 | 68 | 100% | 11.8 | 11.7 | UNIQUE |
| Zone2/1365 | 3-all-regions-same | 4 | 52 | 83 | 83 | 100% | 0.98 | 0.77 | UNIQUE |
| Zone3/0893 | 4-difference | 2 | 16 | 22 | 22 | 100% | 0.12 | 0.02 | UNIQUE |
| Zone3/0493 | 7-zone3-mixed | 3 | 64 | 108 | 108 | 100% | 1.80 | 1.36 | UNIQUE |
| Zone3/1385 | 4-difference | 3 | 26 | 25 | 25 | 100% | 0.13 | 0.06 | UNIQUE |
| Zone3/1401 | 4-difference | 3 | 20 | 27 | 27 | 100% | 0.23 | 0.13 | UNIQUE |
| Zone3/1039 | 4-difference | 4 | 20 | 26 | 26 | 100% | 0.17 | 0.08 | UNIQUE |
| Zone3/1248 | 8-endgame | 7 | 100 | 179 | 179 | 100% | 32.5 | 31.0 | UNIQUE |
| Zone2/0960 | 3-all-regions-same | 7 | 92 | 158 | 157 | 99% | 1.78 | 0.13 | UNIQUE |

## Decided without any search: 1087 of 1225 puzzles (every edge by instant propagation or look-ahead; scan tests = 0, left = 0)

## Which rules decided the edges (all puzzles, edges per phase; `search` = proved by a narrow search)

| rule | instant | probe | scan |
|---|---|---|---|
| basic | 5033 | 5973 | 253 |
| bank-place | 9147 | 1316 | 198 |
| grow | 4253 | 3203 | 60 |
| size | 2671 | 2370 | 28 |
| stamp-place | 2565 | 1670 | 0 |
| min-grow | 1723 | 972 | 0 |
| boxy-place | 2156 | 506 | 0 |
| rose-grow | 1536 | 571 | 0 |
| reach | 993 | 1068 | 39 |
| loo-outline | 1769 | 36 | 0 |
| cmp-wrap | 1322 | 443 | 0 |
| pal-link | 1139 | 540 | 0 |
| mismatch-hall | 1483 | 142 | 0 |
| size-range | 691 | 872 | 10 |
| rose-pair | 928 | 403 | 0 |
| tower-link | 952 | 299 | 68 |
| gemini-place | 590 | 486 | 119 |
| pal-wall | 560 | 497 | 0 |
| min-reach | 480 | 572 | 0 |
| tower-wall | 510 | 394 | 59 |
| compass | 710 | 219 | 0 |
| loo-color | 336 | 491 | 0 |
| stamp-size | 429 | 386 | 0 |
| loo-corner | 246 | 566 | 0 |
| rose-region | 355 | 371 | 0 |
| rose-reach | 370 | 329 | 0 |
| solitude-grow | 369 | 223 | 0 |
| cmp-box | 577 | 0 | 0 |
| bank-fit | 430 | 116 | 4 |
| bri-three | 320 | 218 | 0 |
| box-hall | 353 | 142 | 0 |
| mingle-area-merge | 276 | 214 | 0 |
| solitude-pair | 238 | 217 | 0 |
| boxy-corner | 240 | 144 | 0 |
| range-region | 150 | 231 | 0 |
| shape-range | 188 | 120 | 18 |
| solitude-region | 117 | 185 | 0 |
| mingle-area-place | 137 | 157 | 0 |
| rose-cut | 221 | 72 | 0 |
| area-region | 130 | 122 | 14 |

Files: the .jsonl has everything per puzzle (per-rule counts per phase, scan test counts, final-search progress, wrong-edge examples); the .csv is the flat version of the main numbers.
