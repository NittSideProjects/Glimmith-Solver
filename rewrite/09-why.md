# Why something is impossible

Short reasons the solver gives. They show in the solver result ("Impossible: …") and inside step-by-step explanations ("this breaks: …").

Left here: 13 to write, 0 to check again, 0 notes, 0 to put on the page. Done: 107.

A copy of the answers on the rewrite page (see README.md): `- new:` empty = not done yet, `=` = keep the text as it is, `[..]` = a note for Claude.

### T1174
- what: message · WHY_TEXT › shape-range · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece has no shapes left, all of them got ruled out
- new: A piece has no shapes left, all of them got ruled out

### T1171
- what: message · WHY_TEXT › size-range · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece has no sizes left, all of them got ruled out
- new: A piece has no sizes left, all of them got ruled out

### T1166
- what: message · WHY_TEXT › piece-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: no number of pieces fits all the rules and clues
- new: =

### T1167
- what: message · WHY_TEXT › piece-region · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the areas closed in by walls need more (or fewer) pieces than the puzzle allows
- new: the areas closed in by walls need more (or less) pieces than the puzzle allows.

### T0330
- what: message · WHY_TEXT › rose-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: rose windows are uneven, there are more of one type.
- new: rose windows are uneven, there are more of one type.

### T0331
- what: message · WHY_TEXT › rose-pair · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two roses of the same type are forced to be in one piece
- new: two roses of the same type are forced to be in one piece

### T0990
- what: message · WHY_TEXT › rose-grow · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece cannot reach a rose it still needs
- new: =

### T0991
- what: message · WHY_TEXT › rose-region · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a region closed in by walls has different amounts of roses of a type and roses of another type
- new: a region closed in by walls has different amount of roses of a type and roses of another type

### T0332
- what: message · WHY_TEXT › rose-cut · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: more rose pieces must squeeze through a narrow passage than that passage has tiles
- new: more rose pieces must squeeze through a narrow passage than that passage has tiles

### T0333
- what: message · WHY_TEXT › area-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: an area number has no place left to satisfy it's size
- new: an area number has no place left to satisfy it's size

### T0992
- what: message · WHY_TEXT › gd-clash · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a gemini wall and a delta wall end up between the same two pieces
- new: =

### T0334
- what: message · WHY_TEXT › diff-clash · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two piece are forced to go over two difference walls, and those two have different numbers
- new: two piece are forced to go over two difference walls, and those two have different numbers

### T0335
- what: message · WHY_TEXT › diff-small · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: few pieces are allowed, and they cannot reach every difference wall in a mathematically correct way
- new: Few pieces are allowed, and they cannot reach every difference wall in a mathematically correct way.

### T1393
- what: message · WHY_TEXT › rel-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: no two rectangles fit on both sides of this wall that compares sizes, with the walls around them
- new: 

### T1397
- what: message · WHY_TEXT › rel-shape · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: no two pieces fit on both sides of this wall that compares sizes, with the walls around them
- new: 

### T0336
- what: message · WHY_TEXT › rose-cover · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the rose groups can't be split into pieces with one rose of every type
- new: the rose groups can't be split into pieces with one rose of every type

### T0337
- what: message · WHY_TEXT › label · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: some tile can not belong to any piece: every piece holds exactly one symbol, and every symbol is walled off or too far away from it
- new: [explain]

### T0338
- what: message · WHY_TEXT › box-hall · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: There is a group of n tiles that can only hold n-1 possible rectangle shapes, one of them will break
- new: There is a group of n tiles that can only hold n-1 possible rectangle shapes, one of them will break

### T0339
- what: message · WHY_TEXT › box-all · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the total puzzle area tells us every rectangle that can be used must be used, but one of them has no placement left
- new: the total puzzle area tells us every rectangle that can be used must be used, but one of them has no placement left

### T0340
- what: message · WHY_TEXT › place-probe · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: an area number (or its copy across a gemini) has no possible way to be placed
- new: an area number (or its copy across a gemini) has no possible way to be placed

### T0341
- what: message · WHY_TEXT › two-piece · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: knowing the puzzle is exaclty 2 shapes, there isn't a way to group the tiles and fit the clues.
- new: knowing the puzzle is exaclty 2 shapes, there isn't a way to group the tiles and fit the clues.

### T0342
- what: message · WHY_TEXT › mismatch-hall · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: There is a group of n tiles that can only hold n-1 possible shapes, one of them will break
- new: There is a group of n tiles that can only hold n-1 possible shapes, one of them will break

### T0343
- what: message · WHY_TEXT › cmp-box · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: no rectangle fits the numbers of a compass
- new: =

### T0993
- what: message · WHY_TEXT › gemini-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a shape near a gemini is a shape that the other side can't be, or a delta that the other side must be
- new: =

### T0345
- what: message · WHY_TEXT › region-merge · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two groups that must merge for size reasons can’t merge
- new: Two groups that must merge for size reasons can’t merge.

### T0994
- what: message · WHY_TEXT › size-cut · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: every piece has the same size and a part can’t fit in a way that allows that
- new: Every piece has the same size and a part can’t fit in a way that allows that.

### T0995
- what: message · WHY_TEXT › stamp-size · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a polyomino does not fit the size rules or another symbol
- new: =

### T0346
- what: message · WHY_TEXT › stamp-shape · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two different polyominoes end up in one piece
- new: =

### T0996
- what: message · WHY_TEXT › shape-fit · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece can no longer be the shape of its polyomino
- new: =

### T0997
- what: message · WHY_TEXT › bank-fit · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece can no longer be a shape that is in the shape bank
- new: a piece can no longer be a shape that is in the shape bank

### T0347
- what: message · WHY_TEXT › ban-fit · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: tiles that must share a piece will contain a banned shape
- new: tiles that must share a piece will contain a banned shape

### T0349
- what: message · WHY_TEXT › solitude-pair · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two symbols end up in one piece, but Solitude only allows one symbol per piece
- new: two symbols end up in one piece, but Solitude only allows one symbol per piece

### T0998
- what: message · WHY_TEXT › solitude-grow · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece has no symbol yet and will never reach one
- new: a piece has no symbol yet and will never reach one

### T0999
- what: message · WHY_TEXT › solitude-region · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a region closed in by walls does not hold one symbol per piece
- new: =

### T0350
- what: message · WHY_TEXT › area-hall · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: pieces that must differ in size need more tiles than their region has
- new: pieces that must differ in size need more tiles than their region has

### T0351
- what: message · WHY_TEXT › boxy-fit · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: we need to fill a shape since boxy is active but there is a wall or hole in the way
- new: We need to fill a shape since boxy is active but there is a wall or hole in the way

### T0352
- what: message · WHY_TEXT › boxy-corner · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the walls at a corner force a bend that will never be filled. And as such breaks boxy
- new: The walls at a corner force a bend that will never be filled. And in such break boxy

### T1000
- what: message · WHY_TEXT › boxy-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece that must be a rectangle has no rectangle left, all of them got tested and failed
- new: a piece that must be a rectangle has no rectangle left, all of them got tested and failed

### T0353
- what: message · WHY_TEXT › boxy-line · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: with Boxy a piece of a prime number of tiles can only be a 1 x n strip, and there is no room for one
- new: =

### T0354
- what: message · WHY_TEXT › nonbox-grow · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a group is forced to be a rectangle, and so breaks non-boxy
- new: A group is forced to be a rectangle, and so break non-boxy

### T0357
- what: message · WHY_TEXT › box-both · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: Trivial boxy and non-boxy together
- new: Trivial boxy and non-boxy together

### T1001
- what: message · WHY_TEXT › tower-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a watchtower has no way to satisfy its number
- new: A watchtower has no way to satisfy it’s number

### T0358
- what: message · WHY_TEXT › tower-wall · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the pieces around a watchtower that must all be different were forced to be together
- new: the pieces around a watchtower that must all be different were forced to be together

### T0359
- what: message · WHY_TEXT › tower-link · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the tiles around a watchtower that must be one piece were forced to be separated
- new: the tiles around a watchtower that must be one piece were forced to be separated

### T1002
- what: message · WHY_TEXT › tower-wrap · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a watchtower can only reach its number if one piece wraps round the corner, and no piece can be that big or find the way
- new: =

### T0360
- what: message · WHY_TEXT › bank-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the board can not be covered by pieces with the sizes of the shapes in the bank
- new: =

### T1003
- what: message · WHY_TEXT › bank-region · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a region closed in by walls can not be covered by pieces with the sizes of the shapes in the bank
- new: =

### T0361
- what: message · WHY_TEXT › bank-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece has no placement that would fit one of the bank shapes
- new: [use T1004]

### T0364
- what: message · WHY_TEXT › pal-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a palisade is forced to break its wall requirement
- new: [use T1005]

### T1006
- what: message · WHY_TEXT › pal-size · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a palisade needs a bigger piece than the size rules allow (or a 4 that is not alone)
- new: =

### T1282
- what: message · WHY_TEXT › half-turn · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the two pieces are not turned copies of each other
- new: 

### T1291
- what: message · WHY_TEXT › two-sizes · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a tile would have to be in the bigger piece and in the smaller one
- new: 

### T1297
- what: message · WHY_TEXT › two-piece-size · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: with two pieces, their sizes add up to the whole board, and no size fits here
- new: 

### T1300
- what: message · WHY_TEXT › piece-sum · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the sizes of all the pieces add up to the whole board, and no size fits here
- new: 

### T1285
- what: message · WHY_TEXT › apart-cover · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: there are not enough tiles left outside this piece to take one of every two tiles known to be in different pieces
- new: 

### T0365
- what: message · WHY_TEXT › wally-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a tile is forced to get 3 neighbors in its own piece, breaking wally
- new: [use T1007]

### T0366
- what: message · WHY_TEXT › gemini-anchor · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the piece on a side of the Gemini wall contains something the other side can’t have
- new: The piece on a side of the Gemini wall contain something the other side can’t have

### T1008
- what: message · WHY_TEXT › wally-ends · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: with Wally, every piece has at most two dead ends, and there are too many of those compared to the piece amount
- new: with Wally, every piece has a most two dead ends, and there are too many of those compared to the piece amount

### T0368
- what: message · WHY_TEXT › clue-join · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two clues that must be together are forced apart
- new: two clues that must be together are forced apart

### T0369
- what: message · WHY_TEXT › clue-apart · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two clues that are forced apart must be together
- new: two clues that are forced apart must be together

### T0370
- what: message · WHY_TEXT › hetero-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the board can not be split into pieces of all different sizes and will break Heterogeneous
- new: the board can not be split into pieces of all different sizes and break will Heterogeneous

### T0371
- what: message · WHY_TEXT › hetero-size · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two pieces must have the same size and break Heterogeneous
- new: two pieces must have the same size and break Heterogeneous

### T0372
- what: message · WHY_TEXT › bri-vertex · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: four walls are forced into the same corner and break bricky
- new: Four walls are forced into the same corner and break bricky

### T0373
- what: message · WHY_TEXT › loo-parity · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a corner is forced to have 3 walls and break loopy
- new: A corner is forced to have 3 wall and break loopy

### T1009
- what: message · WHY_TEXT › cmp-reach · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a compass piece can’t reach enough tiles on one of its sides (or enough tiles at all)
- new: a compass piece can’t reach enough tiles on one of its sides (or enough tiles at all)

### T0374
- what: message · WHY_TEXT › cmp-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: no way is left for a compass piece to satisfy all of its numbers
- new: no way is left for a compass piece to satisfy all of its numbers

### T0375
- what: message · WHY_TEXT › cmp-crowd · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the compasses want more tiles than the board has for them
- new: the compasses want more tiles than the board has for them

### T1010
- what: message · WHY_TEXT › cmp-excl · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a tile can’t be in the piece of a compass even if it must be
- new: a tile can’t be in the piece of a compass even if it must be

### T0376
- what: message · WHY_TEXT › gemini-shape · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two pieces that are different are on both sides of a gemini
- new: Two pieces that are different are on both sides of a gemini

### T0377
- what: message · WHY_TEXT › delta-shape · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two pieces that are the same are on both sides of a delta (or difference more than 0) wall
- new: Two pieces that are the same are on both sides of a delta (or difference more then 0) wall.

### T0378
- what: message · WHY_TEXT › ban-size · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: every shape of a size the rules need contains a banned shape
- new: =

### T1011
- what: message · WHY_TEXT › stamp-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a polyomino has nowhere left to go
- new: =

### T0380
- what: message · WHY_TEXT › mingle-area-single · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: trivial one size allowed with size separation
- new: Trivial one size allowed with size separation

### T0381
- what: message · WHY_TEXT › mingle-area-clash · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece has no size left that is still allowed from size separation
- new: [use T1012]

### T0384
- what: message · WHY_TEXT › mingle-area-none · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: no piece can have an allowed size
- new: =

### T0387
- what: message · WHY_TEXT › mingle-area-parity · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: with two sizes only, neighbouring pieces can’t alternate
- new: with two sizes only, neighbouring pieces can’t alternate

### T0388
- what: message · WHY_TEXT › mingle-area-corner · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: with two sizes only, three pieces cannot meet at a corner
- new: =

### T0389
- what: message · WHY_TEXT › mingle-shape-single · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: trivial case of mingle shape with a single shape allowed
- new: Trivial case of mingle shape with a single shape allowed

### T1014
- what: message · WHY_TEXT › mingle-shape-clash · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece has no shape left that is still allowed from mingle shape
- new: a piece has no shape left that are still allowed from mingle shape

### T0390
- what: message · WHY_TEXT › mingle-shape-none · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: no piece can have an allowed shape
- new: =

### T0393
- what: message · WHY_TEXT › mingle-shape-parity · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: with two shapes only, neighbouring pieces can’t alternate
- new: with two shapes only, neighbouring pieces can’t alternate

### T0394
- what: message · WHY_TEXT › mingle-shape-corner · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: with two shapes only, three pieces cannot meet at a corner
- new: =

### T0395
- what: message · WHY_TEXT › match-size · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: every piece must have the same size, and no size works for the whole board
- new: =

### T0396
- what: message · WHY_TEXT › match-fit · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: there isn’t a single shape that fits every group of tiles known
- new: There isn’t a single shape that fits every group of tile known

### T1015
- what: message · WHY_TEXT › match-region · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: there isn't a single size that satisfies an area closed in by walls while keeping match
- new: There isn't a single size that satisfies an area closed in by walls while keeping match

### T0397
- what: message · WHY_TEXT › match-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the one shape every piece must have has no place left
- new: =

### T0398
- what: message · WHY_TEXT › match-compass · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: compasses are contradictory with the possible match shapes
- new: Compass are contradictory with the possible match shapes

### T1016
- what: message · WHY_TEXT › match-hole · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: every piece must have a hole inside, and there aren’t enough holes in the puzzle compared to the amount of pieces
- new: [iirc, this rule was deemed useless and removed. Also check of other rules where removed to not have useless text in the page. If I am wrong and it still exist say : Every piece must have a hole inside, and there aren’t enough hole in the puzzle compared to the amount of pieces]

### T0399
- what: message · WHY_TEXT › cross · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two pieces can’t contain the tile they need without crossing, which isn’t possible
- new: Two pieces can’t contain the tile they need without crossing, which isn’t possible

### T0401
- what: message · WHY_TEXT › pair-join · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the two groups as different pieces lead to a contradiction, so they are one piece
- new: =

### T0402
- what: message · WHY_TEXT › mismatch-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: there are not enough different shapes to cover the board
- new: =

### T1017
- what: message · WHY_TEXT › mismatch-clash · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece has no shape left that the other pieces do not already use
- new: =

### T0405
- what: message · WHY_TEXT › mismatch-place · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the one shape this piece must have can't fit
- new: the one shape this piece must have can't fit

### T0406
- what: message · WHY_TEXT › mismatch-pair · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: pieces that must all differ don't have enough shapes to satisfy them all
- new: pieces that must all differ don't have enough shapes to satisfy them all

### T0407
- what: message · WHY_TEXT › match-mismatch · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: trivial case of match and mismatch together
- new: trivial case of match and mismatch together

### T0408
- what: message · WHY_TEXT › range-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the board can not be covered by pieces of the allowed sizes
- new: =

### T1018
- what: message · WHY_TEXT › range-region · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a region closed in by walls can not be covered by pieces of the allowed sizes
- new: =

### T1020
- what: message · WHY_TEXT › min-reach · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece can't reach as many tiles as the minimum asks for
- new: a piece can't reach as many tiles as the minimum asks for

### T0409
- what: message · WHY_TEXT › area-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the area numbers have no way to fit inside this closed in region
- new: the area number have no way to fit inside this closed in region

### T0410
- what: message · WHY_TEXT › area-sum · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the sum of all area numbers leave not enough tiles for pieces without numbers
- new: the sum of all area number leave not enough tiles for pieces without numbers

### T0411
- what: message · WHY_TEXT › bridge-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the board is held together here by a single connection, and with a wall or a link there the tiles on one side can not be covered by pieces of the allowed sizes
- new: [explain]

### T0412
- what: message · WHY_TEXT › euler-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the walls touching the border or branching already go over 2*(amount of pieces - 1), the most the number of pieces allows
- new: [explain]

### T1378
- what: message · WHY_TEXT › region-budget · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: in this closed in area, the walls touching its border or branching already go over 2*(amount of pieces it holds - 1), the most its number of pieces allows
- new: 

### T1382
- what: message · WHY_TEXT › region-colour · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: this closed in area holds at most two pieces, and coloring them with two colors fails: a wall branches or stops inside it, or groups known apart go round in an odd ring
- new: 

### T1385
- what: message · WHY_TEXT › region-ends · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: this closed in area holds at most two pieces, so each of its borders (the outside, or a hole) is touched by no wall or by exactly two, and here one has more
- new: 

### T0413
- what: message · WHY_TEXT › colour-count · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: there are few pieces allowed and while in the process of assigning colors to each piece some of them have to be one piece even when in different color
- new: there are few pieces allowed and while in the process of asigning colors to each piece some of them have to be one piece even when in different color

### T0414
- what: message · WHY_TEXT › match-iso · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: while trying to fit rotation and mirror images of pieces in match, some need to overlap, which makes it impossible
- new: while trying to fit rotation and mirror images of pieces in match, some need to overlap, which makes it impossible

### T1224
- what: message · WHY_TEXT › area-pair · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: two area numbers in one area closed in by walls need more tiles than the area has
- new: =

### T0415
- what: message · WHY_TEXT › area-region · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the numbered pieces of a region closed in by walls leave no other way
- new: =

### T0416
- what: message · WHY_TEXT › area-rel · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the walls that compare sizes leave a piece no size it can have
- new: =

### T0417
- what: message · WHY_TEXT › area-chain · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the chain of walls that compare sizes at minimum is already too big for the total region
- new: the chain of wall that compare size at minimum is already too big for the total region

### T0418
- what: message · WHY_TEXT › area-parity · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: the walls that differ by N need an odd and an even number of tiles on the same piece
- new: =

### T1021
- what: message · WHY_TEXT › size · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a piece can not have a size the size rules allow
- new: =

### T1022
- what: message · WHY_TEXT › wall-inside · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: a wall runs inside one piece
- new: =

### T0419
- what: message · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: {1} (with Heterogeneous every size is used once, so touching pieces differ in size too)
- new: [explain]

### T0420
- what: message · deduceSolve › reason · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: contradictory walls
- new: [keep as is, tho if I understood correctly this is a fail safe anyway]

### T1023
- what: message · deduceSolve › reason · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: The solver hit a contradiction with an earlier deduction{1}
- new: The solver hit a contradiction with an earlier deduction{1}

### T1320
- what: message · muDescribe · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: add {1}{2} {3} at {4}
- new: 

### T1321
- what: message · muDescribe · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: remove {1} at {2}
- new: 

### T1322
- what: message · muDescribe · Reason shown after "Impossible:" in the solver result and inside step-by-step explanations.
- now: modify {1}{2} at {3}: {4} to {5}
- new: 
