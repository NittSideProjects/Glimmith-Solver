# Glimmith corpus run

* puzzles in this report: **1225**   (runs merged: 1; the latest record of each puzzle counts)
* solver core: `solver-core.v142.js` (sha1 ea8feca45a26), node v22.23.4, linux x64, 4 cores (Intel(R) Xeon(R) Processor @ 2.10GHz), jobs 1
* hard limit per puzzle: 300 s (worker killed 3 s after that); solver settings = the page's defaults: {"testMs":100,"restart":"continue","order":"clues","focusMode":"near","nearShare":0.4,"useWitness":true,"stopAtTwo":true,"nodeBudget":0}
* summed solver time: 11.3 min

How to read the edge columns: every edge that is not a hand-drawn wall is decided by exactly one of **instant** (first propagation, nothing assumed), **probe** (look-ahead: assume it, propagate, contradiction; still no search), **scan** ("wall per wall": a narrow exact search per edge, plus the edges that then follow by propagation; the column "proved by the search itself" counts only the edges the search settled directly) or is **left** for the final exact solver. The four shares are means over the puzzles of the row (percent of that puzzle's edges).

## Verdicts

| verdict | puzzles | meaning |
|---|---|---|
| UNIQUE | 1225 | the solver proved the stored solution is the only tiling |

## Time and edge split by zone and difficulty

| zone / difficulty | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 d1 | 55 | 25 | 62 | 90 | 111 | 3.5 | 98% | 2% | 0% | 0% | 0% |  |
| Zone1 d2 | 75 | 36 | 72 | 150 | 2686 | 9.8 | 85% | 12% | 1% | 0% | 3% |  |
| Zone1 d3 | 77 | 40 | 93 | 209 | 1726 | 12.1 | 72% | 21% | 0% | 0% | 7% |  |
| Zone1 d4 | 51 | 56 | 165 | 440 | 2558 | 13.2 | 60% | 31% | 0% | 0% | 9% |  |
| Zone1 d5 | 33 | 75 | 379 | 1724 | 13680 | 33.2 | 45% | 42% | 6% | 0% | 12% |  |
| Zone1 d6 | 15 | 98 | 441 | 6234 | 42081 | 63.0 | 46% | 26% | 12% | 0% | 27% |  |
| Zone1 d7 | 3 | 99 | 496 | 514 | 519 | 1.1 | 50% | 50% | 0% | 0% | 0% |  |
| Zone2 d1 | 48 | 21 | 58 | 85 | 106 | 2.9 | 94% | 6% | 0% | 0% | 0% |  |
| Zone2 d2 | 104 | 30 | 78 | 172 | 810 | 11.2 | 67% | 29% | 0% | 0% | 5% |  |
| Zone2 d3 | 119 | 37 | 105 | 241 | 876 | 16.6 | 51% | 40% | 0% | 0% | 9% |  |
| Zone2 d4 | 86 | 47 | 142 | 976 | 12817 | 58.9 | 43% | 45% | 0% | 0% | 12% |  |
| Zone2 d5 | 47 | 60 | 198 | 708 | 5743 | 24.3 | 44% | 44% | 0% | 0% | 11% |  |
| Zone2 d6 | 26 | 78 | 443 | 2737 | 8531 | 29.9 | 33% | 52% | 0% | 0% | 15% |  |
| Zone2 d7 | 8 | 90 | 1079 | 3891 | 6394 | 14.3 | 27% | 45% | 0% | 0% | 28% |  |
| Zone3 d1 | 45 | 17 | 54 | 85 | 266 | 2.9 | 94% | 6% | 0% | 0% | 0% |  |
| Zone3 d2 | 103 | 31 | 72 | 203 | 464 | 10.2 | 73% | 23% | 0% | 0% | 4% |  |
| Zone3 d3 | 114 | 43 | 104 | 469 | 8313 | 33.4 | 66% | 27% | 0% | 0% | 6% |  |
| Zone3 d4 | 84 | 55 | 194 | 2409 | 18744 | 83.7 | 48% | 38% | 0% | 0% | 14% |  |
| Zone3 d5 | 56 | 74 | 355 | 3908 | 15617 | 86.1 | 37% | 54% | 0% | 0% | 9% |  |
| Zone3 d6 | 46 | 91 | 523 | 3764 | 10441 | 70.2 | 32% | 58% | 1% | 0% | 10% |  |
| Zone3 d7 | 30 | 113 | 1547 | 6470 | 32459 | 99.1 | 23% | 50% | 3% | 0% | 27% |  |

## By zone

| zone | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 | 309 | 46 | 93 | 445 | 42081 | 136.1 | 74% | 20% | 1% | 0% | 6% |  |
| Zone2 | 438 | 42 | 103 | 478 | 12817 | 158.1 | 56% | 36% | 0% | 0% | 9% |  |
| Zone3 | 478 | 53 | 133 | 1412 | 32459 | 385.7 | 58% | 34% | 0% | 0% | 9% |  |

## By difficulty (all zones)

| difficulty | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| d1 | 148 | 21 | 57 | 87 | 266 | 9.3 | 95% | 5% | 0% | 0% | 0% |  |
| d2 | 282 | 32 | 73 | 168 | 2686 | 31.2 | 74% | 22% | 0% | 0% | 4% |  |
| d3 | 310 | 40 | 103 | 304 | 8313 | 62.2 | 62% | 31% | 0% | 0% | 8% |  |
| d4 | 221 | 52 | 165 | 994 | 18744 | 155.8 | 49% | 39% | 0% | 0% | 12% |  |
| d5 | 136 | 69 | 295 | 2007 | 15617 | 143.7 | 42% | 48% | 1% | 0% | 11% |  |
| d6 | 87 | 88 | 489 | 4326 | 42081 | 163.1 | 35% | 51% | 3% | 0% | 15% |  |
| d7 | 41 | 107 | 1360 | 6274 | 32459 | 114.5 | 26% | 49% | 2% | 0% | 25% |  |

## By mechanic (the game's category)

| category | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 1-single-shape | 11 | 17 | 45 | 64 | 69 | 0.5 | 91% | 9% | 0% | 0% | 0% |  |
| Zone1 2-shape-bank | 11 | 33 | 49 | 73 | 142 | 0.7 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 3-gemini-delta | 8 | 26 | 65 | 97 | 118 | 0.6 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 4-slash-pack | 5 | 25 | 55 | 89 | 91 | 0.3 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 5-shape-bank | 31 | 63 | 88 | 135 | 345 | 3.1 | 97% | 3% | 0% | 0% | 0% |  |
| Zone1 6-gemini-delta | 33 | 40 | 112 | 433 | 2686 | 8.4 | 74% | 20% | 3% | 0% | 6% |  |
| Zone1 7-slash-pack | 36 | 48 | 104 | 245 | 42081 | 46.9 | 89% | 10% | 0% | 0% | 1% |  |
| Zone1 8-poly | 39 | 42 | 77 | 119 | 519 | 3.5 | 87% | 13% | 0% | 0% | 0% |  |
| Zone1 9-region-size-x | 44 | 44 | 90 | 795 | 7590 | 23.0 | 58% | 31% | 6% | 0% | 11% |  |
| Zone1 10-same-shape-no-touch | 41 | 45 | 152 | 697 | 4199 | 17.5 | 47% | 38% | 2% | 0% | 15% |  |
| Zone1 11-mixed-rules | 50 | 60 | 182 | 860 | 13680 | 31.6 | 55% | 32% | 0% | 0% | 13% |  |
| Zone2 1-area-numbers | 43 | 43 | 91 | 764 | 6265 | 17.3 | 59% | 35% | 0% | 0% | 5% |  |
| Zone2 2-palisade | 60 | 41 | 72 | 148 | 408 | 5.7 | 74% | 24% | 0% | 0% | 1% |  |
| Zone2 3-all-regions-same | 28 | 41 | 155 | 968 | 1923 | 10.4 | 18% | 43% | 0% | 0% | 39% |  |
| Zone2 4-all-regions-different | 48 | 33 | 109 | 291 | 1918 | 9.0 | 72% | 23% | 0% | 0% | 5% |  |
| Zone2 5-minmax | 46 | 41 | 123 | 372 | 12817 | 21.5 | 57% | 32% | 0% | 0% | 11% |  |
| Zone2 6-same-size-no-touch | 45 | 43 | 93 | 338 | 10787 | 23.3 | 59% | 32% | 0% | 0% | 9% |  |
| Zone2 7-1SPR | 37 | 43 | 94 | 610 | 2177 | 9.7 | 46% | 45% | 0% | 0% | 8% |  |
| Zone2 8-all-rectangles | 40 | 46 | 112 | 533 | 6139 | 20.7 | 78% | 19% | 0% | 0% | 3% |  |
| Zone2 9-no-rectangles | 43 | 38 | 104 | 391 | 8531 | 17.8 | 26% | 66% | 0% | 0% | 8% |  |
| Zone2 10-zone2-mixed | 48 | 48 | 131 | 596 | 6394 | 22.7 | 45% | 45% | 0% | 0% | 10% |  |
| Zone3 1-tatami | 70 | 44 | 90 | 264 | 2731 | 15.3 | 60% | 31% | 1% | 0% | 8% |  |
| Zone3 2-loopy | 58 | 61 | 95 | 499 | 13102 | 24.7 | 62% | 34% | 0% | 0% | 5% |  |
| Zone3 3-vertex-radar | 59 | 44 | 103 | 481 | 8313 | 29.1 | 50% | 44% | 1% | 0% | 6% |  |
| Zone3 4-difference | 53 | 38 | 112 | 355 | 6261 | 17.4 | 45% | 36% | 0% | 0% | 19% |  |
| Zone3 5-inequality | 56 | 39 | 102 | 533 | 2546 | 14.7 | 52% | 41% | 1% | 0% | 6% |  |
| Zone3 6-compass | 34 | 29 | 63 | 107 | 15617 | 21.6 | 95% | 5% | 0% | 0% | 0% |  |
| Zone3 6-compass-main | 66 | 56 | 385 | 4461 | 13633 | 96.1 | 76% | 16% | 0% | 0% | 8% |  |
| Zone3 7-finalboss | 1 | 176 | 1242 | 1242 | 1242 | 1.2 | 51% | 49% | 0% | 0% | 0% |  |
| Zone3 7-zone3-mixed | 47 | 64 | 289 | 1939 | 18744 | 64.4 | 44% | 48% | 0% | 0% | 8% |  |
| Zone3 8-endgame | 34 | 113 | 992 | 7920 | 32459 | 101.0 | 33% | 49% | 3% | 0% | 18% |  |

## By feature tag (a puzzle counts once per tag it has)

| feature | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| area | 219 | 47 | 109 | 1465 | 12817 | 156.9 | 51% | 41% | 0% | 0% | 8% |  |
| bank | 235 | 49 | 92 | 433 | 3230 | 49.2 | 81% | 14% | 1% | 0% | 4% |  |
| compass | 128 | 52 | 271 | 3570 | 15617 | 163.6 | 77% | 17% | 0% | 0% | 6% |  |
| palisade | 169 | 51 | 89 | 382 | 32459 | 69.2 | 59% | 38% | 0% | 0% | 3% |  |
| rose | 179 | 56 | 175 | 1200 | 42081 | 148.6 | 60% | 29% | 0% | 0% | 11% |  |
| stamp | 171 | 53 | 118 | 1030 | 13680 | 90.8 | 58% | 33% | 0% | 0% | 9% |  |
| wall-delta | 98 | 49 | 148 | 954 | 8531 | 56.2 | 62% | 26% | 4% | 0% | 12% |  |
| wall-diff | 69 | 46 | 127 | 513 | 6261 | 22.9 | 41% | 43% | 0% | 0% | 16% |  |
| wall-gemini | 116 | 49 | 196 | 1596 | 32459 | 112.9 | 55% | 30% | 3% | 0% | 15% |  |
| wall-gt | 67 | 46 | 124 | 882 | 18744 | 37.2 | 45% | 49% | 1% | 0% | 6% |  |
| wall-lt | 64 | 46 | 127 | 838 | 18744 | 36.3 | 50% | 44% | 1% | 0% | 6% |  |
| wall-plain | 387 | 47 | 106 | 708 | 42081 | 260.0 | 58% | 31% | 1% | 0% | 11% |  |
| watchtower | 85 | 55 | 158 | 1322 | 18744 | 72.3 | 47% | 44% | 2% | 0% | 8% |  |

## The 30 slowest puzzles

| id | category | diff | size | tiles | total s | ctx / instant / probe / scan / final (s) | instant | probe | scan | left | tests | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1/1434 | 7-slash-pack | 6 | 15x15 | 172 | 42.1 | 0.02 / 0.34 / 6.77 / 0.00 / 34.9 | 17% | 35% | 0% | 48% | 0 | UNIQUE |
| Zone3/1248 | 8-endgame | 7 | 10x10 | 100 | 32.5 | 0.00 / 0.08 / 1.54 / 0.00 / 30.8 | 0% | 0% | 0% | 100% | 60 | UNIQUE |
| Zone3/1137 | 7-zone3-mixed | 4 | 11x9 | 99 | 18.7 | 0.01 / 0.08 / 2.02 / 0.00 / 16.6 | 27% | 2% | 0% | 71% | 0 | UNIQUE |
| Zone3/1395b | 6-compass | 5 | 14x16 | 138 | 15.6 | 0.14 / 0.82 / 14.6 / 0.00 / 0.02 | 7% | 93% | 0% | 0% | 0 | UNIQUE |
| Zone3/0631 | 7-zone3-mixed | 5 | 12x12 | 117 | 15.3 | 0.07 / 1.32 / 13.9 / 0.00 / 0.02 | 20% | 80% | 0% | 0% | 0 | UNIQUE |
| Zone1/1100 | 11-mixed-rules | 5 | 13x13 | 96 | 13.7 | 0.01 / 0.09 / 5.44 / 0.00 / 8.12 | 20% | 7% | 0% | 74% | 0 | UNIQUE |
| Zone3/1086 | 6-compass-main | 5 | 7x7 | 49 | 13.6 | 0.00 / 3.19 / 9.69 / 0.00 / 0.73 | 7% | 2% | 0% | 90% | 0 | UNIQUE |
| Zone3/0970 | 2-loopy | 4 | 16x13 | 115 | 13.1 | 0.00 / 0.04 / 0.54 / 0.00 / 12.5 | 19% | 2% | 0% | 79% | 61 | UNIQUE |
| Zone2/1346 | 5-minmax | 4 | 6x6 | 36 | 12.8 | 0.00 / 0.02 / 0.05 / 0.00 / 12.7 | 2% | 0% | 0% | 98% | 60 | UNIQUE |
| Zone2/1356 | 6-same-size-no-touch | 4 | 7x7 | 49 | 10.8 | 0.01 / 0.02 / 0.08 / 0.00 / 10.7 | 0% | 0% | 0% | 100% | 0 | UNIQUE |
| Zone3/1085a | 8-endgame | 6 | 12x12 | 144 | 10.4 | 0.01 / 0.08 / 9.34 / 0.00 / 0.99 | 3% | 66% | 0% | 31% | 0 | UNIQUE |
| Zone3/1322 | 8-endgame | 6 | 12x12 | 97 | 9.01 | 0.00 / 0.03 / 3.01 / 0.00 / 5.94 | 1% | 10% | 0% | 89% | 0 | UNIQUE |
| Zone3/1138 | 8-endgame | 7 | 11x11 | 121 | 8.62 | 0.00 / 0.04 / 2.16 / 0.00 / 6.41 | 2% | 0% | 98% | 98% | 0 | UNIQUE |
| Zone2/0850 | 9-no-rectangles | 6 | 7x7 | 49 | 8.53 | 0.01 / 0.02 / 0.40 / 0.00 / 8.06 | 0% | 25% | 0% | 75% | 60 | UNIQUE |
| Zone3/0312 | 6-compass-main | 6 | 7x7 | 49 | 8.38 | 0.01 / 0.22 / 2.27 / 0.00 / 5.85 | 20% | 4% | 0% | 76% | 0 | UNIQUE |
| Zone3/0999 | 3-vertex-radar | 3 | 14x14 | 196 | 8.31 | 0.02 / 0.08 / 1.19 / 0.00 / 7.00 | 55% | 0% | 45% | 45% | 0 | UNIQUE |
| Zone3/1258 | 6-compass-main | 7 | 13x13 | 169 | 8.23 | 0.07 / 0.42 / 7.69 / 0.00 / 0.03 | 19% | 81% | 0% | 0% | 0 | UNIQUE |
| Zone3/1110 | 7-zone3-mixed | 4 | 9x9 | 81 | 7.66 | 0.05 / 1.48 / 4.87 / 0.00 / 1.23 | 28% | 2% | 0% | 70% | 0 | UNIQUE |
| Zone1/0116 | 9-region-size-x | 6 | 9x9 | 81 | 7.59 | 0.00 / 0.06 / 0.40 / 0.00 / 7.10 | 2% | 20% | 78% | 78% | 49 | UNIQUE |
| Zone3/1082 | 6-compass-main | 5 | 7x8 | 56 | 6.59 | 0.01 / 0.87 / 5.68 / 0.00 / 0.01 | 9% | 91% | 0% | 0% | 0 | UNIQUE |
| Zone2/1114 | 10-zone2-mixed | 7 | 10x9 | 86 | 6.39 | 0.01 / 0.10 / 5.91 / 0.00 / 0.35 | 27% | 40% | 0% | 33% | 0 | UNIQUE |
| Zone3/0208 | 8-endgame | 7 | 13x14 | 90 | 6.27 | 0.01 / 0.19 / 4.06 / 0.00 / 1.99 | 0% | 1% | 0% | 99% | 0 | UNIQUE |
| Zone2/0745 | 1-area-numbers | 6 | 11x11 | 121 | 6.27 | 0.03 / 0.03 / 4.81 / 0.00 / 1.39 | 7% | 11% | 0% | 81% | 0 | UNIQUE |
| Zone3/0928 | 4-difference | 6 | 9x7 | 63 | 6.26 | 0.00 / 2.25 / 2.86 / 0.00 / 1.12 | 20% | 2% | 0% | 78% | 0 | UNIQUE |
| Zone3/0994 | 3-vertex-radar | 4 | 9x9 | 77 | 6.24 | 0.01 / 0.03 / 0.56 / 0.00 / 5.63 | 8% | 19% | 0% | 73% | 0 | UNIQUE |
| Zone2/1195 | 8-all-rectangles | 4 | 8x7 | 47 | 6.14 | 0.01 / 0.05 / 5.00 / 0.00 / 1.06 | 0% | 3% | 0% | 97% | 0 | UNIQUE |
| Zone2/0832 | 8-all-rectangles | 5 | 8x7 | 56 | 5.74 | 0.01 / 0.12 / 5.59 / 0.00 / 0.01 | 13% | 87% | 0% | 0% | 0 | UNIQUE |
| Zone3/0268 | 8-endgame | 7 | 15x15 | 200 | 5.46 | 0.00 / 0.13 / 3.49 / 0.00 / 1.81 | 20% | 38% | 0% | 42% | 0 | UNIQUE |
| Zone3/1084 | 6-compass-main | 5 | 9x8 | 48 | 5.10 | 0.01 / 0.09 / 0.54 / 0.00 / 4.44 | 8% | 16% | 0% | 76% | 0 | UNIQUE |
| Zone3/0374 | 6-compass-main | 5 | 9x7 | 57 | 5.04 | 0.01 / 1.21 / 3.79 / 0.00 / 0.01 | 40% | 60% | 0% | 0% | 0 | UNIQUE |

## Outliers: much slower per tile than their peers (same category and difficulty; at least 0.3 s, at least 4x the peer median)

| id | category | diff | tiles | total s | ms per tile | peer median ms per tile | x peers | left |
|---|---|---|---|---|---|---|---|---|
| Zone2/1356 | 6-same-size-no-touch | 4 | 49 | 10.8 | 220.1 | 2.3 | 94.9 | 100% |
| Zone1/1434 | 7-slash-pack | 6 | 172 | 42.1 | 244.7 | 2.6 | 93.3 | 48% |
| Zone2/1346 | 5-minmax | 4 | 36 | 12.8 | 356 | 4 | 88.6 | 98% |
| Zone3/0970 | 2-loopy | 4 | 115 | 13.1 | 113.9 | 2.1 | 55.1 | 79% |
| Zone3/1137 | 7-zone3-mixed | 4 | 99 | 18.7 | 189.3 | 3.4 | 55.1 | 71% |
| Zone2/0850 | 9-no-rectangles | 6 | 49 | 8.53 | 174.1 | 3.7 | 47.6 | 75% |
| Zone1/0116 | 9-region-size-x | 6 | 81 | 7.59 | 93.7 | 2.6 | 36.6 | 78% |
| Zone2/1352 | 6-same-size-no-touch | 5 | 40 | 3.65 | 91.2 | 2.6 | 35.1 | 94% |
| Zone2/0832 | 8-all-rectangles | 5 | 56 | 5.74 | 102.5 | 3 | 34 | 0% |
| Zone3/1086 | 6-compass-main | 5 | 49 | 13.6 | 278.2 | 8.8 | 31.6 | 90% |
| Zone3/1248 | 8-endgame | 7 | 100 | 32.5 | 324.6 | 11.3 | 28.7 | 100% |
| Zone1/1100 | 11-mixed-rules | 5 | 96 | 13.7 | 142.5 | 5 | 28.2 | 74% |
| Zone3/1395b | 6-compass | 5 | 138 | 15.6 | 113.2 | 4.1 | 27.5 | 0% |
| Zone3/1110 | 7-zone3-mixed | 4 | 81 | 7.66 | 94.5 | 3.4 | 27.5 | 70% |
| Zone3/0928 | 4-difference | 6 | 63 | 6.26 | 99.4 | 3.8 | 25.9 | 78% |
| Zone2/1195 | 8-all-rectangles | 4 | 47 | 6.14 | 130.6 | 5.3 | 24.5 | 97% |
| Zone3/0631 | 7-zone3-mixed | 5 | 117 | 15.3 | 130.8 | 5.5 | 23.7 | 0% |
| Zone2/1114 | 10-zone2-mixed | 7 | 86 | 6.39 | 74.4 | 3.2 | 23.3 | 33% |
| Zone1/0030 | 9-region-size-x | 6 | 60 | 3.49 | 58.1 | 2.6 | 22.7 | 96% |
| Zone3/0994 | 3-vertex-radar | 4 | 77 | 6.24 | 81.1 | 3.9 | 20.6 | 73% |
| Zone2/0864b | 10-zone2-mixed | 4 | 72 | 4.66 | 64.8 | 3.3 | 19.7 | 76% |
| Zone3/0312 | 6-compass-main | 6 | 49 | 8.38 | 171 | 9.1 | 18.8 | 76% |
| Zone2/0745 | 1-area-numbers | 6 | 121 | 6.27 | 51.8 | 3 | 17.3 | 81% |
| Zone3/1260 | 6-compass-main | 3 | 49 | 4.21 | 85.9 | 5.3 | 16.1 | 75% |
| Zone3/0999 | 3-vertex-radar | 3 | 196 | 8.31 | 42.4 | 2.9 | 14.7 | 45% |
| Zone2/0010 | 8-all-rectangles | 4 | 36 | 2.72 | 75.5 | 5.3 | 14.1 | 0% |
| Zone3/1082 | 6-compass-main | 5 | 56 | 6.59 | 117.7 | 8.8 | 13.4 | 0% |
| Zone3/1322 | 8-endgame | 6 | 97 | 9.01 | 92.9 | 7.1 | 13.1 | 89% |
| Zone3/1084 | 6-compass-main | 5 | 48 | 5.10 | 106.2 | 8.8 | 12.1 | 76% |
| Zone1/0099 | 6-gemini-delta | 2 | 50 | 2.69 | 53.7 | 4.5 | 11.8 | 100% |

## The 20 puzzles with the largest share of edges left to the final solver

| id | category | diff | tiles | spots | left | left % | total s | final s | verdict |
|---|---|---|---|---|---|---|---|---|---|
| Zone1/0099 | 6-gemini-delta | 2 | 50 | 73 | 73 | 100% | 2.69 | 2.35 | UNIQUE |
| Zone1/0276 | 10-same-shape-no-touch | 3 | 16 | 13 | 13 | 100% | 0.10 | 0.03 | UNIQUE |
| Zone1/1065 | 10-same-shape-no-touch | 3 | 25 | 40 | 40 | 100% | 0.17 | 0.07 | UNIQUE |
| Zone1/0130 | 9-region-size-x | 4 | 36 | 46 | 46 | 100% | 0.44 | 0.21 | UNIQUE |
| Zone1/0528 | 6-gemini-delta | 4 | 54 | 72 | 72 | 100% | 0.81 | 0.49 | UNIQUE |
| Zone2/1177 | 3-all-regions-same | 2 | 18 | 27 | 27 | 100% | 0.10 | 0.02 | UNIQUE |
| Zone2/0372 | 3-all-regions-same | 3 | 18 | 22 | 22 | 100% | 0.11 | 0.07 | UNIQUE |
| Zone2/1120 | 10-zone2-mixed | 3 | 18 | 23 | 23 | 100% | 0.13 | 0.04 | UNIQUE |
| Zone2/1345 | 5-minmax | 3 | 25 | 34 | 34 | 100% | 0.27 | 0.20 | UNIQUE |
| Zone2/1348 | 5-minmax | 4 | 25 | 37 | 37 | 100% | 0.61 | 0.49 | UNIQUE |
| Zone2/1351 | 5-minmax | 4 | 35 | 54 | 54 | 100% | 1.39 | 1.30 | UNIQUE |
| Zone2/1356 | 6-same-size-no-touch | 4 | 49 | 68 | 68 | 100% | 10.8 | 10.7 | UNIQUE |
| Zone2/1365 | 3-all-regions-same | 4 | 52 | 83 | 83 | 100% | 0.99 | 0.80 | UNIQUE |
| Zone3/0893 | 4-difference | 2 | 16 | 22 | 22 | 100% | 0.16 | 0.02 | UNIQUE |
| Zone3/0493 | 7-zone3-mixed | 3 | 64 | 108 | 108 | 100% | 2.11 | 1.57 | UNIQUE |
| Zone3/1385 | 4-difference | 3 | 26 | 25 | 25 | 100% | 0.12 | 0.04 | UNIQUE |
| Zone3/1401 | 4-difference | 3 | 20 | 27 | 27 | 100% | 0.19 | 0.11 | UNIQUE |
| Zone3/1039 | 4-difference | 4 | 20 | 26 | 26 | 100% | 0.14 | 0.08 | UNIQUE |
| Zone3/1248 | 8-endgame | 7 | 100 | 179 | 179 | 100% | 32.5 | 30.8 | UNIQUE |
| Zone2/0960 | 3-all-regions-same | 7 | 92 | 158 | 157 | 99% | 1.46 | 0.09 | UNIQUE |

## Decided without any search: 1087 of 1225 puzzles (every edge by instant propagation or look-ahead; scan tests = 0, left = 0)

## Which rules decided the edges (all puzzles, edges per phase; `search` = proved by a narrow search)

| rule | instant | probe | scan |
|---|---|---|---|
| basic | 4972 | 5886 | 258 |
| bank-place | 9147 | 1316 | 200 |
| grow | 4250 | 3200 | 61 |
| size | 2671 | 2370 | 28 |
| stamp-place | 2565 | 1670 | 0 |
| min-grow | 1724 | 973 | 0 |
| boxy-place | 2156 | 506 | 0 |
| rose-grow | 1531 | 569 | 0 |
| reach | 993 | 1068 | 38 |
| loo-outline | 1768 | 36 | 0 |
| cmp-wrap | 1322 | 443 | 0 |
| mismatch-hall | 1483 | 142 | 0 |
| pal-link | 1112 | 475 | 0 |
| size-range | 691 | 872 | 10 |
| rose-pair | 928 | 403 | 0 |
| tower-link | 952 | 289 | 68 |
| gemini-place | 590 | 486 | 112 |
| min-reach | 481 | 569 | 0 |
| tower-wall | 510 | 397 | 59 |
| pal-wall | 536 | 425 | 0 |
| compass | 710 | 215 | 0 |
| stamp-size | 429 | 386 | 0 |
| loo-color | 290 | 472 | 0 |
| loo-corner | 210 | 520 | 0 |
| rose-region | 355 | 370 | 0 |
| rose-reach | 370 | 329 | 0 |
| loo-pal | 404 | 290 | 0 |
| solitude-grow | 372 | 220 | 0 |
| cmp-box | 577 | 0 | 0 |
| bank-fit | 430 | 116 | 4 |
| bri-three | 320 | 218 | 0 |
| box-hall | 353 | 142 | 0 |
| mingle-area-merge | 276 | 214 | 0 |
| solitude-pair | 243 | 213 | 0 |
| boxy-corner | 240 | 144 | 0 |
| range-region | 150 | 231 | 0 |
| shape-range | 188 | 120 | 18 |
| solitude-region | 117 | 184 | 0 |
| mingle-area-place | 137 | 157 | 0 |
| rose-cut | 221 | 72 | 0 |

Files: the .jsonl has everything per puzzle (per-rule counts per phase, scan test counts, final-search progress, wrong-edge examples); the .csv is the flat version of the main numbers.
