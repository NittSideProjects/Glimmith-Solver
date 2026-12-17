# Crossroads (DLC rule): design notes

Status: **design only, nothing in the page.** The page is frozen at V1.1.41 until the author has finished the rewrite and V1.2 is
out (V1.2 = V1.1.41 + his rewrites). Crossroads come after that. Written 17 Dec 2026, before the DLC puzzle file: every point marked
**(ask)** is to be checked on those puzzles or with the author before any code.

## 1. The rule as the author gave it

A crossroads sits on a grid corner (a vertex, like a watchtower). Around it are four tiles: NW, NE, SW, SE.

- The diagonal tiles are in the same piece: **NW with SE, NE with SW**, whenever both tiles exist. Each such piece has at least 2 tiles.
- The four edges that meet at the corner are **walls**.
- A missing tile (not part of the puzzle) removes its pair: the other tile of that diagonal has no partner, and only the edges
  between existing tiles are walls.
- Drawn as a concave diamond on the corner.

### What this means for the solver's model

Today a piece is a set of tiles connected through **links** (open edges between orthogonal neighbours), and a wall always lies
between two different pieces. A crossroads adds a **diagonal connection** at one corner: the piece NW+SE goes through the corner
while the piece NE+SW crosses it there. So:

1. **Connected** must mean "through links *or through a crossroads diagonal*", everywhere the solver asks whether tiles can be one
   piece: shapes, placements, growth, reach, the final searches, the oracle.
2. The two pieces of a full crossroads are separated by its four walls, so they are **different pieces** (assumed, (ask): could one
   piece hold all four tiles by going round? With "a wall is always between two pieces" it cannot.)
3. **The board stops being planar for pieces.** A piece can cross another one at a crossroads. Every rule whose proof uses
   "a closed loop of walls / of a piece separates inside from outside", or counts pieces from walls (Euler), can become wrong.

That last point is why this rule is hard: it is not one new step, it changes the proof of many existing ones.

## 2. Questions to settle first (ask)

1. A crossroads on the outline or next to a missing tile: is that allowed, and what is left (one pair, or a lone tile walled off)?
2. Can a piece pass through two or more crossroads? Can the same piece meet itself at a crossroads (a ring)? (Both seem possible.)
3. **Shapes**: is a piece through a crossroads a shape like any other for Mismatch, Match, Gemini/Delta walls, the shape bank, the
   Omits, polyomino clues? Are two pieces with the same tiles but different crossroads the same shape? Can bank / clue shapes be
   diagonal in the DLC?
4. **Boxy / Non-Boxy**: a piece through a crossroads is never a rectangle. Is Boxy + crossroads impossible, or does Boxy look at
   something else there?
5. **Bricky** forbids four walls at a corner, and a crossroads always has four. Is the crossroads corner exempt? **Loopy**
   (no corner with exactly three walls): any special case?
6. Can a crossroads edge also be a special wall (difference, smaller/bigger, Gemini, Delta)? Can a corner hold a crossroads and a
   watchtower? (One clue per spot says no.)
7. Size Separation / Mingle Shape: the two pieces of a crossroads touch along its walls, so they must differ. Confirm.
8. The game file format for crossroads (for the importer), and whether they come with new custom rules.

## 3. Where it enters the solver

### 3.1 Data

- `ctx.crossroads`: the corners, and per tile its crossroads partners (`diagOf[t]`: up to 4, one per corner).
- At the start, before any step: the four walls are set like puzzle walls, the pairs are joined (`union`), and the two pairs of a
  full crossroads are marked apart (`dmap` / forbidden). This is the same machinery as the custom **Links** rule (`linkGroupsInto`,
  v90: two tiles forced into one piece), with one difference: Links still need an orthogonal path, a crossroads pair does not.
- One shared helper, `nbrs(t)`: open orthogonal neighbours plus crossroads partners. Every graph walk uses it instead of `adjE`
  alone. There are about 108 uses of `adjE[` in the core: each one is checked (most are about edges and stay; the walks change).

### 3.2 What must learn the diagonal connection

- Connected sets and placements: `enumerateConnectedSubsetsContaining` / `From`, `candidatesForCell`, the bank, polyomino-clue and
  Gemini placements, `rel-shape`. A placed shape that covers NW must cover SE and not NE or SW.
- The final searches: `solvePuzzle`, the Match SAT search (its connectivity clauses), the two-piece DP.
- Areas closed in by walls (used by area numbers, roses, region-* rules): two tiles across a crossroads diagonal are in the same
  area.
- Cut / bridge / articulation reasoning (`bridge-count`, `split-cut`, reach caps): the graph includes the diagonals.
- `canonicalShapeKey` works on any tile set, so shape keys need no change. **Shape lists do**: everything that lists "all free
  polyominoes of size k" (`FREE_FULL_CACHE`, the Omits levels in `banInfoFor`, Mismatch counts, `box-hall`) misses the crossroads
  shapes.

### 3.3 The rules, in three groups

**A. Stay as they are.** They only look at which tiles share a piece and at sizes: area numbers, roses, compass counts, Minimum /
Maximum / Precision, Heterogeneous, Solitude, walls that compare sizes, palisades (the crossroads walls count like any wall),
watchtowers (they count pieces), forced growth and reach (once their walks use `nbrs`). Each is checked by the fuzzer before it is
trusted.

**B. Can become wrong: switched off on puzzles with a crossroads, then brought back corrected one at a time.**

| Rule(s) | Why it breaks | Fix |
|---|---|---|
| Wall budget (`euler-count`, `region-budget`), `colour-count` | Pieces are counted from the faces of the wall drawing; a crossroads joins faces in pairs, so pieces = faces − up to 2 per crossroads | Count with a correction range per crossroads (sound bounds) |
| `region-colour`, `region-ends`, Loopy's colours (`loo-color`, `loo-pal`), Loopy+Bricky corners | "An area of two pieces is two-coloured; an inner corner has no wall or two": a crossroads corner has four walls with two pieces | Exempt crossroads corners; recheck the two-colour proof when a piece crosses another |
| Bricky / Loopy corner rules | A crossroads corner has four walls | Per the author's answer (2.5) |
| Mismatch counts, `mismatch-hall`, `box-hall`, the Omits levels, piece-count bounds by shapes | Lists of free polyominoes leave out crossroads shapes | Add the crossroads shapes, or skip these bounds where a crossroads could be in the piece |
| Boxy steps, `rel-place`, half-turn, two-piece DP | Assume orthogonal pieces / rectangles | Per 2.4; the DP gets the diagonal |
| Closed-in area steps (`area-region`, `rose-region`, `range-region`, `bank-region`, region-merge/apart) | An area's walls can be crossed at a crossroads | Areas built with `nbrs` |
| Any step that says "this loop of walls separates" | Planarity | Find them in the audit; gate them |

The gate is one flag per rule tag (`crossroadsSafe`), checked where the step runs. A puzzle without crossroads runs exactly as
today, so V1.2's behaviour does not move.

**C. New steps.**

- The start: each of the four walls and each join is its own step ("Crossroads": what is true first, then why), one decision per
  step as the step by step requires.
- Size Separation / Mingle Shape: the two pieces of a crossroads differ in size / shape (they touch).
- With a bank or polyomino clues: only shapes with a diagonal at the right place can cover a crossroads pair.
- Boxy: per 2.4 (maybe a contradiction found at once).
- Later, from the DLC puzzles: whatever logic a human uses there that the rules above do not find.

## 4. "The solver is always right": how to keep it so

1. **Oracle first.** `oracle.js` (independent brute force) learns crossroads with its own code, sharing nothing with the core,
   *before* the core changes. Its rule checker is the ground truth.
2. **Planted boards.** `fuzzlib.plantedPuzzle` gets crossroads: grow a tiling, then put a crossroads on corners whose diagonal
   tiles are in one piece, the other two in another piece, the four edges walls (re-planting where needed).
3. **Group B off first.** Release 1 of crossroads turns every Group B rule off on crossroads puzzles: slower, never wrong, and the
   final search (taught the diagonal) still decides. Then each rule comes back with its fix and its own fuzzer, the usual way
   (deduction accepted only if it never disagrees with the oracle).
4. **Existing fuzzers** run on crossroads boards with the right rules on; the full suites run on boards without crossroads to show
   nothing moved.
5. **The DLC puzzles** (when the author sends them) are a timing and soundness corpus: every verdict equal to the known
   solution. Kept out of git like the base game (a private page, as for `game_puzzles_converted`).

## 5. Page work (later, after the solver)

Editor: place / remove a crossroads on a corner (like a watchtower), drawn as a concave diamond; the four walls drawn as fixed
walls. Import (the DLC file format, 2.8), export, autosave, solve marks. Step texts and reasons on the rewrite list; a card on the
example review page per new step tag. Make unique: crossroads as an addable clue only if the author wants it.

## 6. Order of work

1. Answers to section 2 and the DLC puzzle file.
2. Oracle + planted generator + rule checker (`muValid` too).
3. Core: data, `nbrs`, the walks of 3.2, the Group B gate, the final searches. Fuzz.
4. Group C steps. Then Group B rules back one by one.
5. Page: editor, import, texts.
Each step a release after V1.2 (never in V1.1.41, which is the V1.2 base).
