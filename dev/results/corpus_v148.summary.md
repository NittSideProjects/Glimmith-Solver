# Glimmith corpus run

* puzzles in this report: **1225**   (runs merged: 1; the latest record of each puzzle counts)
* solver core: `solver-core.v148.js` (sha1 bde598b18442), node v26.13.0, win32 x64, 12 cores (11th Gen Intel(R) Core(TM) i5-11400F @ 2.60GHz), jobs 1
* hard limit per puzzle: 60 s (worker killed 3 s after that); solver settings = the page's defaults: {"testMs":100,"restart":"continue","order":"clues","focusMode":"near","nearShare":0.4,"useWitness":true,"stopAtTwo":true,"nodeBudget":0}
* summed solver time: 8.5 min

How to read the edge columns: every edge that is not a hand-drawn wall is decided by exactly one of **instant** (first propagation, nothing assumed), **probe** (look-ahead: assume it, propagate, contradiction; still no search), **scan** ("wall per wall": a narrow exact search per edge, plus the edges that then follow by propagation; the column "proved by the search itself" counts only the edges the search settled directly) or is **left** for the final exact solver. The four shares are means over the puzzles of the row (percent of that puzzle's edges).

## Verdicts

| verdict | puzzles | meaning |
|---|---|---|
| UNIQUE | 1225 | the solver proved the stored solution is the only tiling |

## Time and edge split by zone and difficulty

| zone / difficulty | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 d1 | 55 | 25 | 45 | 62 | 77 | 2.6 | 98% | 2% | 0% | 0% | 0% |  |
| Zone1 d2 | 75 | 36 | 44 | 84 | 2339 | 6.7 | 85% | 12% | 1% | 0% | 3% |  |
| Zone1 d3 | 77 | 40 | 58 | 118 | 989 | 7.2 | 72% | 21% | 0% | 0% | 7% |  |
| Zone1 d4 | 51 | 56 | 94 | 242 | 1636 | 7.7 | 60% | 31% | 0% | 0% | 9% |  |
| Zone1 d5 | 33 | 75 | 202 | 1036 | 5967 | 16.7 | 45% | 42% | 3% | 0% | 12% |  |
| Zone1 d6 | 15 | 98 | 235 | 4711 | 34508 | 48.4 | 46% | 26% | 12% | 0% | 27% |  |
| Zone1 d7 | 3 | 99 | 256 | 272 | 276 | 0.6 | 50% | 50% | 0% | 0% | 0% |  |
| Zone2 d1 | 48 | 21 | 37 | 51 | 57 | 1.9 | 94% | 6% | 0% | 0% | 0% |  |
| Zone2 d2 | 104 | 30 | 44 | 95 | 491 | 6.6 | 67% | 29% | 0% | 0% | 5% |  |
| Zone2 d3 | 119 | 37 | 60 | 125 | 436 | 9.1 | 51% | 40% | 0% | 0% | 9% |  |
| Zone2 d4 | 86 | 47 | 75 | 547 | 15185 | 52.1 | 43% | 45% | 0% | 0% | 12% |  |
| Zone2 d5 | 47 | 60 | 119 | 524 | 9296 | 22.4 | 44% | 44% | 0% | 0% | 11% |  |
| Zone2 d6 | 26 | 78 | 237 | 1179 | 6021 | 16.4 | 33% | 52% | 0% | 0% | 15% |  |
| Zone2 d7 | 8 | 90 | 636 | 2752 | 3951 | 9.2 | 27% | 49% | 0% | 0% | 24% |  |
| Zone3 d1 | 45 | 17 | 40 | 49 | 131 | 2.0 | 94% | 6% | 0% | 0% | 0% |  |
| Zone3 d2 | 103 | 31 | 48 | 109 | 250 | 6.5 | 73% | 23% | 0% | 0% | 4% |  |
| Zone3 d3 | 114 | 43 | 68 | 276 | 13472 | 29.6 | 66% | 27% | 0% | 0% | 6% |  |
| Zone3 d4 | 84 | 55 | 118 | 1897 | 20219 | 85.0 | 48% | 38% | 0% | 0% | 14% |  |
| Zone3 d5 | 56 | 74 | 204 | 1802 | 9944 | 53.5 | 37% | 54% | 0% | 0% | 9% |  |
| Zone3 d6 | 46 | 91 | 296 | 2476 | 12620 | 50.5 | 32% | 58% | 1% | 0% | 10% |  |
| Zone3 d7 | 30 | 113 | 1081 | 3735 | 29120 | 74.0 | 23% | 50% | 3% | 0% | 27% |  |

## By zone

| zone | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 | 309 | 46 | 59 | 244 | 34508 | 90.0 | 74% | 20% | 1% | 0% | 6% |  |
| Zone2 | 438 | 42 | 60 | 294 | 15185 | 117.7 | 56% | 36% | 0% | 0% | 8% |  |
| Zone3 | 478 | 53 | 85 | 1051 | 29120 | 301.1 | 58% | 34% | 0% | 0% | 9% |  |

## By difficulty (all zones)

| difficulty | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| d1 | 148 | 21 | 40 | 58 | 131 | 6.5 | 95% | 5% | 0% | 0% | 0% |  |
| d2 | 282 | 32 | 45 | 98 | 2339 | 19.9 | 74% | 22% | 0% | 0% | 4% |  |
| d3 | 310 | 40 | 64 | 174 | 13472 | 45.9 | 62% | 31% | 0% | 0% | 8% |  |
| d4 | 221 | 52 | 103 | 582 | 20219 | 144.9 | 49% | 39% | 0% | 0% | 12% |  |
| d5 | 136 | 69 | 172 | 1235 | 9944 | 92.5 | 42% | 48% | 1% | 0% | 11% |  |
| d6 | 87 | 88 | 256 | 2445 | 34508 | 115.3 | 35% | 51% | 3% | 0% | 15% |  |
| d7 | 41 | 107 | 898 | 3634 | 29120 | 83.9 | 26% | 50% | 2% | 0% | 24% |  |

## By mechanic (the game's category)

| category | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1 1-single-shape | 11 | 17 | 36 | 45 | 45 | 0.4 | 91% | 9% | 0% | 0% | 0% |  |
| Zone1 2-shape-bank | 11 | 33 | 38 | 43 | 77 | 0.5 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 3-gemini-delta | 8 | 26 | 48 | 72 | 72 | 0.4 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 4-slash-pack | 5 | 25 | 38 | 49 | 54 | 0.2 | 100% | 0% | 0% | 0% | 0% |  |
| Zone1 5-shape-bank | 31 | 63 | 52 | 85 | 155 | 1.8 | 97% | 3% | 0% | 0% | 0% |  |
| Zone1 6-gemini-delta | 33 | 40 | 63 | 227 | 2339 | 5.6 | 74% | 20% | 3% | 0% | 6% |  |
| Zone1 7-slash-pack | 36 | 48 | 65 | 142 | 34508 | 37.4 | 89% | 10% | 0% | 0% | 1% |  |
| Zone1 8-poly | 39 | 42 | 48 | 71 | 256 | 2.1 | 87% | 13% | 0% | 0% | 0% |  |
| Zone1 9-region-size-x | 44 | 44 | 51 | 427 | 5781 | 14.7 | 58% | 31% | 4% | 0% | 11% |  |
| Zone1 10-same-shape-no-touch | 41 | 45 | 83 | 434 | 2635 | 10.3 | 47% | 38% | 2% | 0% | 15% |  |
| Zone1 11-mixed-rules | 50 | 60 | 105 | 438 | 5967 | 16.5 | 55% | 32% | 0% | 0% | 13% |  |
| Zone2 1-area-numbers | 43 | 43 | 53 | 564 | 6021 | 12.8 | 59% | 36% | 0% | 0% | 5% |  |
| Zone2 2-palisade | 60 | 41 | 45 | 111 | 235 | 3.5 | 74% | 24% | 0% | 0% | 1% |  |
| Zone2 3-all-regions-same | 28 | 41 | 92 | 554 | 1075 | 6.1 | 18% | 43% | 0% | 0% | 39% |  |
| Zone2 4-all-regions-different | 48 | 33 | 66 | 186 | 1182 | 5.4 | 72% | 23% | 0% | 0% | 5% |  |
| Zone2 5-minmax | 46 | 41 | 72 | 206 | 15185 | 20.3 | 57% | 32% | 0% | 0% | 11% |  |
| Zone2 6-same-size-no-touch | 45 | 43 | 57 | 281 | 14001 | 28.8 | 59% | 32% | 0% | 0% | 9% |  |
| Zone2 7-1SPR | 37 | 43 | 54 | 328 | 1275 | 5.5 | 46% | 45% | 0% | 0% | 8% |  |
| Zone2 8-all-rectangles | 40 | 46 | 62 | 273 | 4916 | 13.8 | 78% | 19% | 0% | 0% | 3% |  |
| Zone2 9-no-rectangles | 43 | 38 | 64 | 267 | 2239 | 7.3 | 26% | 66% | 0% | 0% | 8% |  |
| Zone2 10-zone2-mixed | 48 | 48 | 74 | 353 | 3951 | 14.1 | 45% | 46% | 0% | 0% | 9% |  |
| Zone3 1-tatami | 70 | 44 | 60 | 153 | 2318 | 10.6 | 60% | 31% | 1% | 0% | 8% |  |
| Zone3 2-loopy | 58 | 61 | 64 | 299 | 15850 | 23.1 | 62% | 34% | 0% | 0% | 5% |  |
| Zone3 3-vertex-radar | 59 | 44 | 70 | 293 | 13472 | 32.8 | 50% | 44% | 1% | 0% | 6% |  |
| Zone3 4-difference | 53 | 38 | 79 | 254 | 3908 | 11.4 | 45% | 36% | 0% | 0% | 19% |  |
| Zone3 5-inequality | 56 | 39 | 65 | 335 | 8396 | 16.6 | 52% | 41% | 1% | 0% | 6% |  |
| Zone3 6-compass | 34 | 29 | 45 | 78 | 8963 | 12.8 | 95% | 5% | 0% | 0% | 0% |  |
| Zone3 6-compass-main | 66 | 56 | 226 | 2825 | 9053 | 60.5 | 76% | 16% | 0% | 0% | 8% |  |
| Zone3 7-finalboss | 1 | 176 | 868 | 868 | 868 | 0.9 | 51% | 49% | 0% | 0% | 0% |  |
| Zone3 7-zone3-mixed | 47 | 64 | 175 | 1115 | 20219 | 49.8 | 44% | 48% | 0% | 0% | 8% |  |
| Zone3 8-endgame | 34 | 113 | 595 | 6094 | 29120 | 82.6 | 33% | 49% | 3% | 0% | 18% |  |

## By feature tag (a puzzle counts once per tag it has)

| feature | puzzles | avg tiles | median ms | p90 ms | max ms | total s | instant | probe | scan | of which proved by the search itself | left | not UNIQUE |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| area | 219 | 47 | 64 | 1017 | 15185 | 134.4 | 51% | 41% | 0% | 0% | 8% |  |
| bank | 235 | 49 | 58 | 234 | 2635 | 31.6 | 81% | 14% | 1% | 0% | 4% |  |
| compass | 128 | 52 | 168 | 2394 | 9944 | 104.5 | 77% | 17% | 0% | 0% | 6% |  |
| palisade | 169 | 51 | 54 | 232 | 29120 | 51.9 | 59% | 38% | 0% | 0% | 3% |  |
| rose | 179 | 56 | 105 | 682 | 34508 | 121.1 | 60% | 29% | 0% | 0% | 11% |  |
| stamp | 171 | 53 | 70 | 658 | 10591 | 62.6 | 58% | 33% | 0% | 0% | 9% |  |
| wall-delta | 98 | 49 | 92 | 495 | 5781 | 31.8 | 62% | 26% | 3% | 0% | 12% |  |
| wall-diff | 69 | 46 | 91 | 394 | 3908 | 15.2 | 41% | 43% | 0% | 0% | 16% |  |
| wall-gemini | 116 | 49 | 114 | 944 | 29120 | 73.2 | 55% | 30% | 2% | 0% | 15% |  |
| wall-gt | 67 | 46 | 81 | 544 | 20219 | 39.2 | 45% | 49% | 1% | 0% | 6% |  |
| wall-lt | 64 | 46 | 79 | 520 | 20219 | 38.7 | 50% | 44% | 1% | 0% | 6% |  |
| wall-plain | 387 | 47 | 65 | 453 | 34508 | 200.6 | 58% | 31% | 0% | 0% | 11% |  |
| watchtower | 85 | 55 | 95 | 864 | 20219 | 69.8 | 47% | 44% | 2% | 0% | 8% |  |

## The 30 slowest puzzles

| id | category | diff | size | tiles | total s | ctx / instant / probe / scan / final (s) | instant | probe | scan | left | tests | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Zone1/1434 | 7-slash-pack | 6 | 15x15 | 172 | 34.5 | 0.01 / 0.16 / 4.25 / 0.00 / 30.1 | 17% | 35% | 0% | 48% | 60 | UNIQUE |
| Zone3/1248 | 8-endgame | 7 | 10x10 | 100 | 29.1 | 0.00 / 0.04 / 0.90 / 0.00 / 28.2 | 0% | 0% | 0% | 100% | 60 | UNIQUE |
| Zone3/1137 | 7-zone3-mixed | 4 | 11x9 | 99 | 20.2 | 0.00 / 0.05 / 1.68 / 0.00 / 18.4 | 27% | 2% | 0% | 71% | 60 | UNIQUE |
| Zone3/0970 | 2-loopy | 4 | 16x13 | 115 | 15.9 | 0.00 / 0.02 / 0.40 / 0.00 / 15.4 | 19% | 2% | 0% | 79% | 61 | UNIQUE |
| Zone2/1346 | 5-minmax | 4 | 6x6 | 36 | 15.2 | 0.00 / 0.01 / 0.02 / 0.00 / 15.1 | 2% | 0% | 0% | 98% | 60 | UNIQUE |
| Zone2/1356 | 6-same-size-no-touch | 4 | 7x7 | 49 | 14.0 | 0.00 / 0.02 / 0.05 / 0.00 / 13.9 | 0% | 0% | 0% | 100% | 60 | UNIQUE |
| Zone3/0999 | 3-vertex-radar | 3 | 14x14 | 196 | 13.5 | 0.01 / 0.04 / 0.83 / 0.00 / 12.6 | 55% | 0% | 45% | 45% | 60 | UNIQUE |
| Zone3/1322 | 8-endgame | 6 | 12x12 | 97 | 12.6 | 0.00 / 0.05 / 2.07 / 0.00 / 10.5 | 1% | 10% | 0% | 89% | 60 | UNIQUE |
| Zone3/0994 | 3-vertex-radar | 4 | 9x9 | 77 | 10.6 | 0.01 / 0.02 / 0.37 / 0.00 / 10.2 | 8% | 19% | 0% | 73% | 60 | UNIQUE |
| Zone3/0631 | 7-zone3-mixed | 5 | 12x12 | 117 | 9.94 | 0.05 / 0.81 / 9.05 / 0.00 / 0.01 | 20% | 80% | 0% | 0% | 0 | UNIQUE |
| Zone2/1352 | 6-same-size-no-touch | 5 | 8x8 | 40 | 9.30 | 0.00 / 0.03 / 0.10 / 0.00 / 9.15 | 6% | 0% | 0% | 94% | 60 | UNIQUE |
| Zone3/1086 | 6-compass-main | 5 | 7x7 | 49 | 9.05 | 0.00 / 2.15 / 6.40 / 0.00 / 0.48 | 7% | 2% | 0% | 90% | 0 | UNIQUE |
| Zone3/1395b | 6-compass | 5 | 14x16 | 138 | 8.96 | 0.14 / 0.46 / 8.33 / 0.00 / 0.01 | 7% | 93% | 0% | 0% | 0 | UNIQUE |
| Zone3/1407a | 5-inequality | 4 | 12x13 | 127 | 8.40 | 0.10 / 0.05 / 0.10 / 0.00 / 8.13 | 31% | 32% | 37% | 37% | 60 | UNIQUE |
| Zone3/1085a | 8-endgame | 6 | 12x12 | 144 | 7.49 | 0.01 / 0.04 / 7.11 / 0.00 / 0.32 | 3% | 67% | 0% | 30% | 0 | UNIQUE |
| Zone3/1138 | 8-endgame | 7 | 11x11 | 121 | 7.15 | 0.00 / 0.03 / 1.73 / 0.00 / 5.37 | 2% | 0% | 98% | 98% | 0 | UNIQUE |
| Zone2/0745 | 1-area-numbers | 6 | 11x11 | 121 | 6.02 | 0.02 / 0.02 / 4.44 / 0.00 / 1.53 | 7% | 15% | 0% | 78% | 0 | UNIQUE |
| Zone1/1100 | 11-mixed-rules | 5 | 13x13 | 96 | 5.97 | 0.00 / 0.06 / 3.93 / 0.00 / 1.96 | 20% | 7% | 0% | 74% | 0 | UNIQUE |
| Zone1/0116 | 9-region-size-x | 6 | 9x9 | 81 | 5.78 | 0.00 / 0.02 / 0.20 / 0.00 / 5.54 | 2% | 20% | 78% | 78% | 35 | UNIQUE |
| Zone3/1110 | 7-zone3-mixed | 4 | 9x9 | 81 | 5.35 | 0.03 / 0.96 / 3.48 / 0.00 / 0.85 | 28% | 2% | 0% | 70% | 0 | UNIQUE |
| Zone2/1195 | 8-all-rectangles | 4 | 8x7 | 47 | 4.92 | 0.00 / 0.03 / 4.65 / 0.00 / 0.22 | 0% | 4% | 0% | 96% | 0 | UNIQUE |
| Zone3/1258 | 6-compass-main | 7 | 13x13 | 169 | 4.64 | 0.04 / 0.22 / 4.36 / 0.00 / 0.01 | 19% | 81% | 0% | 0% | 0 | UNIQUE |
| Zone3/1082 | 6-compass-main | 5 | 7x8 | 56 | 4.29 | 0.00 / 0.48 / 3.77 / 0.00 / 0.01 | 9% | 91% | 0% | 0% | 0 | UNIQUE |
| Zone2/1114 | 10-zone2-mixed | 7 | 10x9 | 86 | 3.95 | 0.01 / 0.08 / 3.83 / 0.00 / 0.01 | 27% | 73% | 0% | 0% | 0 | UNIQUE |
| Zone3/0928 | 4-difference | 6 | 9x7 | 63 | 3.91 | 0.00 / 1.21 / 1.98 / 0.00 / 0.70 | 20% | 2% | 0% | 78% | 0 | UNIQUE |
| Zone3/0374 | 6-compass-main | 5 | 9x7 | 57 | 3.75 | 0.01 / 0.76 / 2.96 / 0.00 / 0.00 | 40% | 60% | 0% | 0% | 0 | UNIQUE |
| Zone3/0268 | 8-endgame | 7 | 15x15 | 200 | 3.63 | 0.00 / 0.08 / 2.48 / 0.00 / 1.05 | 20% | 38% | 0% | 42% | 0 | UNIQUE |
| Zone3/1093 | 6-compass-main | 4 | 11x10 | 110 | 3.60 | 0.02 / 0.32 / 3.23 / 0.00 / 0.01 | 27% | 73% | 0% | 0% | 0 | UNIQUE |
| Zone3/1080 | 6-compass-main | 7 | 10x10 | 100 | 3.60 | 0.01 / 0.12 / 3.44 / 0.00 / 0.01 | 11% | 89% | 0% | 0% | 0 | UNIQUE |
| Zone2/0832 | 8-all-rectangles | 5 | 8x7 | 56 | 3.59 | 0.01 / 0.10 / 3.45 / 0.00 / 0.01 | 13% | 87% | 0% | 0% | 0 | UNIQUE |

## Outliers: much slower per tile than their peers (same category and difficulty; at least 0.3 s, at least 4x the peer median)

| id | category | diff | tiles | total s | ms per tile | peer median ms per tile | x peers | left |
|---|---|---|---|---|---|---|---|---|
| Zone2/1356 | 6-same-size-no-touch | 4 | 49 | 14.0 | 285.7 | 1.2 | 242.6 | 100% |
| Zone2/1346 | 5-minmax | 4 | 36 | 15.2 | 421.8 | 2.8 | 151.2 | 98% |
| Zone2/1352 | 6-same-size-no-touch | 5 | 40 | 9.30 | 232.4 | 1.7 | 135 | 94% |
| Zone1/1434 | 7-slash-pack | 6 | 172 | 34.5 | 200.6 | 1.7 | 120.9 | 48% |
| Zone3/1137 | 7-zone3-mixed | 4 | 99 | 20.2 | 204.2 | 1.9 | 105.8 | 71% |
| Zone3/0970 | 2-loopy | 4 | 115 | 15.9 | 137.8 | 1.5 | 94.2 | 79% |
| Zone3/0994 | 3-vertex-radar | 4 | 77 | 10.6 | 137.5 | 2.3 | 60.4 | 73% |
| Zone1/0116 | 9-region-size-x | 6 | 81 | 5.78 | 71.4 | 1.5 | 47.3 | 78% |
| Zone2/0832 | 8-all-rectangles | 5 | 56 | 3.59 | 64 | 1.8 | 34.8 | 0% |
| Zone1/0030 | 9-region-size-x | 6 | 60 | 3.11 | 51.8 | 1.5 | 34.3 | 96% |
| Zone3/1110 | 7-zone3-mixed | 4 | 81 | 5.35 | 66.1 | 1.9 | 34.2 | 70% |
| Zone3/1322 | 8-endgame | 6 | 97 | 12.6 | 130.1 | 3.8 | 34.2 | 89% |
| Zone2/1195 | 8-all-rectangles | 4 | 47 | 4.92 | 104.6 | 3.1 | 34.1 | 96% |
| Zone3/1248 | 8-endgame | 7 | 100 | 29.1 | 291.2 | 8.8 | 33 | 100% |
| Zone3/1086 | 6-compass-main | 5 | 49 | 9.05 | 184.8 | 5.7 | 32.5 | 90% |
| Zone2/0745 | 1-area-numbers | 6 | 121 | 6.02 | 49.8 | 1.5 | 32.4 | 78% |
| Zone3/0999 | 3-vertex-radar | 3 | 196 | 13.5 | 68.7 | 2.3 | 29.6 | 45% |
| Zone3/0928 | 4-difference | 6 | 63 | 3.91 | 62 | 2.4 | 25.7 | 78% |
| Zone3/0631 | 7-zone3-mixed | 5 | 117 | 9.94 | 85 | 3.5 | 24.3 | 0% |
| Zone2/1114 | 10-zone2-mixed | 7 | 86 | 3.95 | 45.9 | 1.9 | 24.3 | 0% |
| Zone1/1100 | 11-mixed-rules | 5 | 96 | 5.97 | 62.2 | 2.6 | 24.3 | 74% |
| Zone3/1395b | 6-compass | 5 | 138 | 8.96 | 65 | 2.9 | 22.2 | 0% |
| Zone2/0864b | 10-zone2-mixed | 4 | 72 | 3.16 | 43.9 | 2.1 | 21.4 | 76% |
| Zone3/1407a | 5-inequality | 4 | 127 | 8.40 | 66.1 | 3.1 | 21.2 | 37% |
| Zone3/1260 | 6-compass-main | 3 | 49 | 2.65 | 54.1 | 3.2 | 17.1 | 75% |
| Zone2/0010 | 8-all-rectangles | 4 | 36 | 1.83 | 50.8 | 3.1 | 16.6 | 0% |
| Zone1/0099 | 6-gemini-delta | 2 | 50 | 2.34 | 46.8 | 2.9 | 15.9 | 100% |
| Zone3/1085a | 8-endgame | 6 | 144 | 7.49 | 52 | 3.8 | 13.7 | 30% |
| Zone3/1082 | 6-compass-main | 5 | 56 | 4.29 | 76.6 | 5.7 | 13.5 | 0% |
| Zone2/0850 | 9-no-rectangles | 6 | 49 | 1.28 | 26.2 | 2.1 | 12.5 | 75% |

## The 20 puzzles with the largest share of edges left to the final solver

| id | category | diff | tiles | spots | left | left % | total s | final s | verdict |
|---|---|---|---|---|---|---|---|---|---|
| Zone1/0099 | 6-gemini-delta | 2 | 50 | 73 | 73 | 100% | 2.34 | 2.15 | UNIQUE |
| Zone1/0276 | 10-same-shape-no-touch | 3 | 16 | 13 | 13 | 100% | 0.06 | 0.02 | UNIQUE |
| Zone1/1065 | 10-same-shape-no-touch | 3 | 25 | 40 | 40 | 100% | 0.08 | 0.02 | UNIQUE |
| Zone1/0130 | 9-region-size-x | 4 | 36 | 46 | 46 | 100% | 0.24 | 0.11 | UNIQUE |
| Zone1/0528 | 6-gemini-delta | 4 | 54 | 72 | 72 | 100% | 0.45 | 0.29 | UNIQUE |
| Zone2/1177 | 3-all-regions-same | 2 | 18 | 27 | 27 | 100% | 0.06 | 0.01 | UNIQUE |
| Zone2/0372 | 3-all-regions-same | 3 | 18 | 22 | 22 | 100% | 0.07 | 0.03 | UNIQUE |
| Zone2/1120 | 10-zone2-mixed | 3 | 18 | 23 | 23 | 100% | 0.07 | 0.02 | UNIQUE |
| Zone2/1345 | 5-minmax | 3 | 25 | 34 | 34 | 100% | 0.13 | 0.09 | UNIQUE |
| Zone2/1348 | 5-minmax | 4 | 25 | 37 | 37 | 100% | 0.35 | 0.27 | UNIQUE |
| Zone2/1351 | 5-minmax | 4 | 35 | 54 | 54 | 100% | 0.93 | 0.87 | UNIQUE |
| Zone2/1356 | 6-same-size-no-touch | 4 | 49 | 68 | 68 | 100% | 14.0 | 13.9 | UNIQUE |
| Zone2/1365 | 3-all-regions-same | 4 | 52 | 83 | 83 | 100% | 0.66 | 0.53 | UNIQUE |
| Zone3/0893 | 4-difference | 2 | 16 | 22 | 22 | 100% | 0.10 | 0.02 | UNIQUE |
| Zone3/0493 | 7-zone3-mixed | 3 | 64 | 108 | 108 | 100% | 1.06 | 0.81 | UNIQUE |
| Zone3/1385 | 4-difference | 3 | 26 | 25 | 25 | 100% | 0.07 | 0.02 | UNIQUE |
| Zone3/1401 | 4-difference | 3 | 20 | 27 | 27 | 100% | 0.11 | 0.05 | UNIQUE |
| Zone3/1039 | 4-difference | 4 | 20 | 26 | 26 | 100% | 0.10 | 0.06 | UNIQUE |
| Zone3/1248 | 8-endgame | 7 | 100 | 179 | 179 | 100% | 29.1 | 28.2 | UNIQUE |
| Zone2/0960 | 3-all-regions-same | 7 | 92 | 158 | 157 | 99% | 0.90 | 0.07 | UNIQUE |

## Decided without any search: 1088 of 1225 puzzles (every edge by instant propagation or look-ahead; scan tests = 0, left = 0)

## Which rules decided the edges (all puzzles, edges per phase; `search` = proved by a narrow search)

| rule | instant | probe | scan |
|---|---|---|---|
| basic | 5032 | 5911 | 245 |
| bank-place | 9147 | 1316 | 185 |
| grow | 4289 | 3237 | 47 |
| size | 2671 | 2377 | 23 |
| stamp-place | 2467 | 1592 | 0 |
| min-grow | 1735 | 990 | 0 |
| boxy-place | 2156 | 506 | 0 |
| reach | 1014 | 1086 | 33 |
| rose-grow | 1533 | 573 | 0 |
| loo-outline | 1768 | 36 | 0 |
| cmp-wrap | 1277 | 416 | 0 |
| mismatch-hall | 1483 | 142 | 0 |
| pal-link | 1112 | 475 | 0 |
| size-range | 687 | 872 | 10 |
| rose-pair | 928 | 401 | 0 |
| tower-link | 952 | 289 | 68 |
| min-reach | 480 | 569 | 0 |
| tower-wall | 510 | 397 | 59 |
| pal-wall | 536 | 425 | 0 |
| compass | 711 | 215 | 0 |
| gemini-place | 447 | 417 | 28 |
| stamp-size | 423 | 386 | 0 |
| loo-color | 290 | 479 | 0 |
| loo-corner | 213 | 520 | 0 |
| rose-region | 355 | 370 | 0 |
| rose-reach | 371 | 332 | 0 |
| loo-pal | 404 | 290 | 0 |
| solitude-grow | 382 | 223 | 0 |
| cmp-box | 577 | 0 | 0 |
| bank-fit | 430 | 116 | 4 |
| bri-three | 320 | 218 | 0 |
| box-hall | 353 | 142 | 0 |
| mingle-area-merge | 276 | 214 | 0 |
| solitude-pair | 243 | 216 | 0 |
| range-region | 158 | 231 | 0 |
| boxy-corner | 240 | 144 | 0 |
| shape-range | 188 | 120 | 25 |
| solitude-region | 120 | 188 | 0 |
| mingle-area-place | 139 | 157 | 0 |
| rose-cut | 221 | 72 | 0 |

Files: the .jsonl has everything per puzzle (per-rule counts per phase, scan test counts, final-search progress, wrong-edge examples); the .csv is the flat version of the main numbers.
