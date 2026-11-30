# Where the solver learns piece sizes (core v141, V1.0.60)

Every fact about the size of a piece goes through one of three places. A new clue or rule that bounds sizes should add itself to
one of them, not write its own size logic. All three write into the tile sizes, which every other step reads.

1. **The clue size table** (v137, `clueBound`): fixed per-tile bounds from the clue on that tile, set once per solve:
   `cLo[t]` / `cHi[t]` and the tag of each bound. `pieceInfo` folds it over a group, and the Match common size folds it over every
   tile.
2. **`pieceInfo(ids)`**: everything that depends on the group's own tiles. It runs anywhere, including deep in the searches, so it
   must stay cheap.
3. **The per-pass refinements** in `ensureNeed` and the steps: what needs a walk over the board, or several groups at once. They
   narrow `need` / `capOf` for the pass.

At the end of every pass `keepSizes` stores `need` / `capOf` per group as the **tile sizes** (`tLo` / `tHi`), and the relation
steps store exact size sets (`tSet`). The next pass's `pieceInfo` reads them back, so a bound found once stays found. A probe that
is rolled back rolls them back too (`snapshot`).

## Clue by clue

| Clue / rule | What it says about the size | Where |
|---|---|---|
| Area number | exactly n | `pieceInfo` (two different numbers: `area`); closed-area counts; size-comparing walls; Match start sizes |
| Polyomino | exactly its size, and its shape | `pieceInfo` (stamp), shape fit, placements; Match start sizes |
| Roses / Solitude | at least (number of types); the piece count is the rose count | `pieceInfo`; closed-area counts; Match start sizes |
| | v139: a group with a rose that lacks a type needs the tiles on its shortest way to that type | per pass (`roseDistNeed`) |
| Palisade | k open sides: at least k + 1; a 4: exactly 1; a 3 whose open sides can only lead to 3s: at most 2 | clue table (v137, tag `pal-size`) |
| Compass | the exact minimum (`compassMinSize`); the maximum from the board (`compassMaxAt`, v136) | clue table (tag `compass`) |
| | v138: with tiles in the group, at least group + max(missing N + missing S, missing W + missing E) | `pieceInfo` |
| Watchtower | 1: the 2×2 around it is one piece (at least 4), but the first pass links it anyway; the wrap case needs a way round | its own steps (`tower-link`, `tower-wrap`) |
| Gemini wall | same shape, so same size | size-comparing walls (`relStep`: a size with no partner across is dropped, saved to `tSet`); shapes copied across (`dStamp`) |
| Delta wall | different shapes: sizes 1 and 2 have one shape each | `diff-small`, `delta-shape` |
| Bigger / smaller / differ-by-N walls | relations between the two sizes | size-comparing walls (`relStep`, `area-chain`, `area-hall`) |
| Shape bank, Boxy / Non-boxy, Shape ban | the sizes of the shapes that still fit the group | `pieceInfo` (`fitSizes`), saved to `tSet` |
| Precision / Minimum / Maximum | the global range (with gaps: `rangeSet`) | `pieceInfo`, closed areas (`RI`) |
| Match | one common size | Match start sizes (`matchS0`), per pass (`matchPrepare`): v136 / v137, every tile's range and the clue table narrow it |
| Mismatch | the sizes that occur in some cover by different shapes | `sizeSet` |
| Heterogeneous | all sizes different: a size one piece has is gone for the others | `hetero-size` (reads `need` / `capOf`) |
| Size Separation / Mingle | touching pieces differ in size / shape | relation domains (written back to `need` / `capOf` / `tSet`) |
| Bricky / Loopy | a single tile at some corners would break the rule: at least 2 | `pieceInfo` (depends on the edges round the tile) |
| Wally | nothing on sizes (paths) | – |
| Closed-in areas | a piece is at most its area; the area counts the pieces | closed-area counts, reach cap (v140: every group of 2+ tiles when a rule reads maximums), Match (the common size divides every area) |

## Step names

A size bound that a clue sets is remembered per pass (`needSrc`, v141, like `relRaised` for the size-comparing walls), so forced
growth and reach name the clue that asks for the tiles: "Compass: the piece has to go this way" (`cmp-wrap`), "Compass: reach"
(`cmp-reach`), "Roses: reach" (`rose-reach`), rather than the plain "Forced growth" / "Reach".

## Done in V1.0.60, and what is left

* Done: the clue size table (v137), compass maximums (v136) and group minimums (v138), roses by distance (v139), Match reading
  every tile's range (v136 / v137), the reach cap for every group of 2+ tiles when Match, Heterogeneous or Size Separation / Mingle
  read maximums (v140; before, only for groups on size-comparing walls), the step names (v141).
* Not needed: a palisade's group bound (the tiles its open sides must take, counted across the group) adds nothing to pal-link,
  which decides those sides first; watchtowers and Wally say nothing on sizes beyond their links.
* Not size, but found on the way: the "Compass" step has no text for a wall (`STEP_INFO.compass[2]` is null), so a compass wall
  shows the link text. It needs a new text, through the rewrite list.
