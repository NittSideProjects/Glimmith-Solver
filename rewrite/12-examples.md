# Rule examples and Show cases

The "Show example" and "Show all examples" pop-ups (a line and tiny boards per rule) and the "Show cases" pop-up of a step proved by trying the other way.

Left here: 137 to write, 0 to check again, 0 notes, 0 to put on the page. Done: 2.

A copy of the answers on the rewrite page (see README.md): `- new:` empty = not done yet, `=` = keep the text as it is, `[..]` = a note for Claude.

### T1031
- what: message · RULE_EXAMPLES › basic.d · Built by the page while it runs, so it only shows in some situations.
- now: Two tiles already known to be in different pieces have a wall between them.
- new: 

### T1032
- what: message · RULE_EXAMPLES › size.d · Built by the page while it runs, so it only shows in some situations.
- now: Two groups that are too big together get a wall between them.
- new: 

### T1251
- what: message · RULE_EXAMPLES › size-range.d · Built by the page while it runs, so it only shows in some situations.
- now: Two groups whose possible sizes share no value are different pieces: a wall between them.
- new: 

### T1252
- what: message · RULE_EXAMPLES › shape-range.d · Built by the page while it runs, so it only shows in some situations.
- now: Two groups that would make a shape no piece can have get a wall between them.
- new: 

### T1033
- what: message · RULE_EXAMPLES › grow.d · Built by the page while it runs, so it only shows in some situations.
- now: A group that is still too small grows through its only way out.
- new: 

### T1035
- what: message · RULE_EXAMPLES › reach.d · Built by the page while it runs, so it only shows in some situations.
- now: A group joins the tiles it needs to reach an allowed size.
- new: 

### T1037
- what: message · RULE_EXAMPLES › rose-grow.d · Built by the page while it runs, so it only shows in some situations.
- now: A group that still misses a rose type grows through its only way out.
- new: 

### T1038
- what: message · RULE_EXAMPLES › rose-reach.d · Built by the page while it runs, so it only shows in some situations.
- now: A group goes the only way that leads to a rose it still misses.
- new: 

### T1039
- what: message · RULE_EXAMPLES › rose-pair.d · Built by the page while it runs, so it only shows in some situations.
- now: Two roses of the same type are in different pieces.
- new: 

### T1040
- what: message · RULE_EXAMPLES › rose-cut.d · Built by the page while it runs, so it only shows in some situations.
- now: When roses are behind a narrow passage, each passage tile leads one piece to its roses.
- new: 

### T1253
- what: message · RULE_EXAMPLES › rose-region.d · Built by the page while it runs, so it only shows in some situations.
- now: A closed-in area with one rose of each type is one piece.
- new: 

### T1041
- what: message · RULE_EXAMPLES › stamp-place.d · Built by the page while it runs, so it only shows in some situations.
- now: Edges outside every place the polyomino's shape fits are walls, edges inside all of them are open.
- new: 

### T1042
- what: message · RULE_EXAMPLES › stamp-size.d · Built by the page while it runs, so it only shows in some situations.
- now: A polyomino's piece is never bigger than its shape.
- new: 

### T1046
- what: message · RULE_EXAMPLES › bank-fit.d · Built by the page while it runs, so it only shows in some situations.
- now: A group has to stay inside one of the bank shapes.
- new: 

### T1047
- what: message · RULE_EXAMPLES › ban-fit.d · Built by the page while it runs, so it only shows in some situations.
- now: A group never becomes a shape of the Omits.
- new: 

### T1048
- what: message · RULE_EXAMPLES › bank-place.d · Built by the page while it runs, so it only shows in some situations.
- now: Edges outside every place a bank shape fits are walls, edges inside all of them are open.
- new: 

### T1049
- what: message · RULE_EXAMPLES › bank-region.d · Built by the page while it runs, so it only shows in some situations.
- now: A closed-in area can be cut into bank shapes in only one way.
- new: 

### T1050
- what: message · RULE_EXAMPLES › bridge-count.d · Built by the page while it runs, so it only shows in some situations.
- now: At a single connection between two sides, only one choice leaves each side a number of tiles that whole pieces can cover.
- new: 

### T1051
- what: message · RULE_EXAMPLES › area-sum.d · Built by the page while it runs, so it only shows in some situations.
- now: When the area numbers add up to every tile, each tile joins a numbered piece.
- new: 

### T1052
- what: message · RULE_EXAMPLES › area-region.d · Built by the page while it runs, so it only shows in some situations.
- now: The area numbers of a closed-in area fit in it in only one way.
- new: 

### T1053
- what: message · RULE_EXAMPLES › area-place.d · Built by the page while it runs, so it only shows in some situations.
- now: Every place the numbered piece can take agrees on this edge.
- new: 

### T1054
- what: message · RULE_EXAMPLES › area-rel.d · Built by the page while it runs, so it only shows in some situations.
- now: A wall that compares sizes leaves only some sizes for the pieces on its two sides.
- new: 

### T1055
- what: message · RULE_EXAMPLES › range-count.d · Built by the page while it runs, so it only shows in some situations.
- now: Only some sizes can still fill the whole board, and these two groups together would have none of them.
- new: 

### T1056
- what: message · RULE_EXAMPLES › range-region.d · Built by the page while it runs, so it only shows in some situations.
- now: A closed-in area is cut into whole pieces of the allowed sizes in only one way.
- new: 

### T1057
- what: message · RULE_EXAMPLES › euler-count.d · Built by the page while it runs, so it only shows in some situations.
- now: When only a few pieces are allowed, there are only so many walls.
- new: 

### T1058
- what: message · RULE_EXAMPLES › colour-count.d · Built by the page while it runs, so it only shows in some situations.
- now: When only a few pieces are allowed, groups that cannot be different pieces are the same piece.
- new: 

### T1059
- what: message · RULE_EXAMPLES › match-place.d · Built by the page while it runs, so it only shows in some situations.
- now: With Match, edges outside every place the one shape fits are walls, edges inside all of them are open.
- new: 

### T1060
- what: message · RULE_EXAMPLES › match-region.d · Built by the page while it runs, so it only shows in some situations.
- now: With Match, a closed-in area with the size of one piece is one piece.
- new: 

### T1061
- what: message · RULE_EXAMPLES › match-fit.d · Built by the page while it runs, so it only shows in some situations.
- now: With Match, one shape has to fit every group.
- new: 

### T1062
- what: message · RULE_EXAMPLES › match-size.d · Built by the page while it runs, so it only shows in some situations.
- now: With Match, only some sizes can fill the whole board.
- new: 

### T1063
- what: message · RULE_EXAMPLES › match-mismatch.d · Built by the page while it runs, so it only shows in some situations.
- now: Match and Mismatch together leave one single piece.
- new: 

### T1064
- what: message · RULE_EXAMPLES › mismatch-place.d · Built by the page while it runs, so it only shows in some situations.
- now: With Mismatch, a group that can only become one shape follows the places that shape fits.
- new: 

### T1065
- what: message · RULE_EXAMPLES › mismatch-link.d · Built by the page while it runs, so it only shows in some situations.
- now: With Mismatch, two groups that can only become the same shape are one piece.
- new: 

### T1066
- what: message · RULE_EXAMPLES › mismatch-hall.d · Built by the page while it runs, so it only shows in some situations.
- now: With Mismatch, pieces that can only be a few shapes take them all, and the others lose those shapes.
- new: 

### T1067
- what: message · RULE_EXAMPLES › mismatch-count.d · Built by the page while it runs, so it only shows in some situations.
- now: With Mismatch, each size has only so many shapes, so only some sizes can fill the board.
- new: 

### T1068
- what: message · RULE_EXAMPLES › mingle-area-link.d · Built by the page while it runs, so it only shows in some situations.
- now: With Size Separation, two neighbours that must have the same size are one piece.
- new: 

### T1069
- what: message · RULE_EXAMPLES › mingle-shape-link.d · Built by the page while it runs, so it only shows in some situations.
- now: With Mingle Shape, two neighbours that must have the same shape are one piece.
- new: 

### T1070
- what: message · RULE_EXAMPLES › mingle-area-merge.d · Built by the page while it runs, so it only shows in some situations.
- now: With Size Separation, groups that end with different sizes are different pieces.
- new: 

### T1071
- what: message · RULE_EXAMPLES › mingle-shape-merge.d · Built by the page while it runs, so it only shows in some situations.
- now: With Mingle Shape, groups that end with different shapes are different pieces.
- new: 

### T1072
- what: message · RULE_EXAMPLES › mingle-area-parity.d · Built by the page while it runs, so it only shows in some situations.
- now: With Size Separation and only two sizes, the sizes alternate across every wall.
- new: 

### T1073
- what: message · RULE_EXAMPLES › mingle-shape-parity.d · Built by the page while it runs, so it only shows in some situations.
- now: With Mingle Shape and only two shapes, the shapes alternate across every wall.
- new: 

### T1074
- what: message · RULE_EXAMPLES › mingle-area-place.d · Built by the page while it runs, so it only shows in some situations.
- now: With Size Separation, a piece of known size only goes where it touches no piece of that size.
- new: 

### T1075
- what: message · RULE_EXAMPLES › mingle-area-single.d · Built by the page while it runs, so it only shows in some situations.
- now: With Size Separation and only one size possible, no two pieces can touch: the board is one piece.
- new: 

### T1076
- what: message · RULE_EXAMPLES › mingle-shape-single.d · Built by the page while it runs, so it only shows in some situations.
- now: With Mingle Shape and only one shape possible, no two pieces can touch: the board is one piece.
- new: 

### T1077
- what: message · RULE_EXAMPLES › solitude-grow.d · Built by the page while it runs, so it only shows in some situations.
- now: With Solitude, a group without a symbol grows through its only way out.
- new: 

### T1078
- what: message · RULE_EXAMPLES › solitude-reach.d · Built by the page while it runs, so it only shows in some situations.
- now: With Solitude, a group goes the only way that leads to a symbol.
- new: 

### T1254
- what: message · RULE_EXAMPLES › solitude-pair.d · Built by the page while it runs, so it only shows in some situations.
- now: With Solitude, two symbols are in different pieces.
- new: 

### T1255
- what: message · RULE_EXAMPLES › solitude-region.d · Built by the page while it runs, so it only shows in some situations.
- now: With Solitude, a closed-in area with one symbol is one piece.
- new: 

### T1079
- what: message · RULE_EXAMPLES › boxy-place.d · Built by the page while it runs, so it only shows in some situations.
- now: With Boxy, edges outside every rectangle that fits are walls, edges inside all of them are open.
- new: 

### T1080
- what: message · RULE_EXAMPLES › boxy-line.d · Built by the page while it runs, so it only shows in some situations.
- now: With Boxy, a piece with a prime number of tiles is a straight strip.
- new: 

### T1081
- what: message · RULE_EXAMPLES › boxy-corner.d · Built by the page while it runs, so it only shows in some situations.
- now: With Boxy, walls never bend at a corner.
- new: 

### T1083
- what: message · RULE_EXAMPLES › nonbox-grow.d · Built by the page while it runs, so it only shows in some situations.
- now: With Non-boxy, a group that is still a rectangle grows through its only way out.
- new: 

### T1084
- what: message · RULE_EXAMPLES › pal-wall.d · Built by the page while it runs, so it only shows in some situations.
- now: A palisade gets exactly its number of walls: this side has to be one.
- new: 

### T1085
- what: message · RULE_EXAMPLES › pal-link.d · Built by the page while it runs, so it only shows in some situations.
- now: A palisade gets exactly its number of walls: this side has to stay open.
- new: 

### T1087
- what: message · RULE_EXAMPLES › pal-two.d · Built by the page while it runs, so it only shows in some situations.
- now: When only two pieces can exist, every wall has the same two pieces on its sides.
- new: 

### T1088
- what: message · RULE_EXAMPLES › pal-size.d · Built by the page while it runs, so it only shows in some situations.
- now: A palisade's open sides give its piece a smallest size.
- new: 

### T1089
- what: message · RULE_EXAMPLES › wally-wall.d · Built by the page while it runs, so it only shows in some situations.
- now: With Wally, a tile never has three neighbours in its piece.
- new: 

### T1090
- what: message · RULE_EXAMPLES › wally-link.d · Built by the page while it runs, so it only shows in some situations.
- now: With Wally, a tile keeps at most two neighbours in its piece, and here only one way is left.
- new: 

### T1091
- what: message · RULE_EXAMPLES › wally-ends.d · Built by the page while it runs, so it only shows in some situations.
- now: With Wally, a piece is a path with two ends.
- new: 

### T1092
- what: message · RULE_EXAMPLES › gemini-place.d · Built by the page while it runs, so it only shows in some situations.
- now: Across a Gemini wall both sides keep only the shapes they share.
- new: 

### T1256
- what: message · RULE_EXAMPLES › delta-place.d · Built by the page while it runs, so it only shows in some situations.
- now: Across a Delta wall a side left with one shape takes it away from the other side.
- new: 

### T1093
- what: message · RULE_EXAMPLES › bri-three.d · Built by the page while it runs, so it only shows in some situations.
- now: With Bricky, four walls never meet at a corner: after three, the fourth edge is open.
- new: 

### T1094
- what: message · RULE_EXAMPLES › bri-pinch.d · Built by the page while it runs, so it only shows in some situations.
- now: With Bricky, two tiles of one piece that touch at a corner are joined through a third tile.
- new: 

### T1095
- what: message · RULE_EXAMPLES › loo-outline.d · Built by the page while it runs, so it only shows in some situations.
- now: With Loopy, no wall touches the outline.
- new: 

### T1096
- what: message · RULE_EXAMPLES › loo-three.d · Built by the page while it runs, so it only shows in some situations.
- now: With Loopy, an even number of walls meets at every corner: after three, the fourth edge is a wall.
- new: 

### T1097
- what: message · RULE_EXAMPLES › loo-corner.d · Built by the page while it runs, so it only shows in some situations.
- now: With Loopy, at a corner where a hole pokes in, the two other edges are both walls or both open.
- new: 

### T1098
- what: message · RULE_EXAMPLES › loo-color.d · Built by the page while it runs, so it only shows in some situations.
- now: With Loopy, a wall changes the colour of a tile and an open edge keeps it.
- new: 

### T1257
- what: message · RULE_EXAMPLES › loo-pal.d · Built by the page while it runs, so it only shows in some situations.
- now: With Loopy the tiles take two colours, and a palisade then decides its edges by colour.
- new: 

### T1099
- what: message · RULE_EXAMPLES › tower-wall.d · Built by the page while it runs, so it only shows in some situations.
- now: A watchtower counts the pieces around its corner: here the tiles have to be apart.
- new: 

### T1100
- what: message · RULE_EXAMPLES › tower-link.d · Built by the page while it runs, so it only shows in some situations.
- now: A watchtower counts the pieces around its corner: here the tiles have to be together.
- new: 

### T1101
- what: message · RULE_EXAMPLES › tower-wrap.d · Built by the page while it runs, so it only shows in some situations.
- now: A piece never wraps around a watchtower corner.
- new: 

### T1102
- what: message · RULE_EXAMPLES › compass.d · Built by the page while it runs, so it only shows in some situations.
- now: A compass piece goes the only way that gives it enough tiles on that side.
- new: 

### T1103
- what: message · RULE_EXAMPLES › cmp-block.d · Built by the page while it runs, so it only shows in some situations.
- now: A tile out of the compass piece's reach is cut off by a wall.
- new: 

### T1104
- what: message · RULE_EXAMPLES › cmp-budget.d · Built by the page while it runs, so it only shows in some situations.
- now: A compass number is exact, so the piece has only so many tiles to spend on its way to a rose.
- new: 

### T1105
- what: message · RULE_EXAMPLES › cmp-wrap.d · Built by the page while it runs, so it only shows in some situations.
- now: The compass piece needs this tile to have enough tiles on one side.
- new: 

### T1106
- what: message · RULE_EXAMPLES › cmp-place.d · Built by the page while it runs, so it only shows in some situations.
- now: Tiles in every piece that fits the compass are joined, tiles in none of them are cut off.
- new: 

### T1107
- what: message · RULE_EXAMPLES › cmp-crowd.d · Built by the page while it runs, so it only shows in some situations.
- now: Several compasses share the tiles, and only one choice leaves enough for each.
- new: 

### T1108
- what: message · RULE_EXAMPLES › cmp-excl.d · Built by the page while it runs, so it only shows in some situations.
- now: A tile that breaks the compass numbers stays out of the piece.
- new: 

### T1109
- what: message · RULE_EXAMPLES › cmp-box.d · Built by the page while it runs, so it only shows in some situations.
- now: With Boxy, a compass counts whole rows or columns of its rectangle.
- new: 

### T1110
- what: message · RULE_EXAMPLES › diff-clash.d · Built by the page while it runs, so it only shows in some situations.
- now: A piece with two Difference walls of different numbers has two different neighbours.
- new: 

### T1258
- what: message · RULE_EXAMPLES › rose-cover.d · Built by the page while it runs, so it only shows in some situations.
- now: Every way to share the roses between pieces keeps these two groups apart.
- new: 

### T1112
- what: message · RULE_EXAMPLES › label.d · Built by the page while it runs, so it only shows in some situations.
- now: Every tile belongs to the piece of one clue, and here only one clue is left for it.
- new: 

### T1113
- what: message · RULE_EXAMPLES › box-hall.d · Built by the page while it runs, so it only shows in some situations.
- now: With Boxy and Mismatch, pieces that can only be a few rectangles take them all.
- new: 

### T1114
- what: message · RULE_EXAMPLES › region-merge.d · Built by the page while it runs, so it only shows in some situations.
- now: In a closed-in area, the sizes the walls ask for fit only with these groups as one piece.
- new: 

### T1259
- what: message · RULE_EXAMPLES › region-apart.d · Built by the page while it runs, so it only shows in some situations.
- now: A closed-in area that holds exactly as many pieces as it has groups: walls between those groups.
- new: 

### T1260
- what: message · RULE_EXAMPLES › piece-region.d · Built by the page while it runs, so it only shows in some situations.
- now: The number of pieces the puzzle allows decides how many pieces a closed-in area holds.
- new: 

### T1115
- what: message · RULE_EXAMPLES › size-cut.d · Built by the page while it runs, so it only shows in some situations.
- now: When every piece has the same size, the tiles behind one narrow tile have to make whole pieces.
- new: 

### T1116
- what: message · RULE_EXAMPLES › hetero-link.d · Built by the page while it runs, so it only shows in some situations.
- now: With Heterogeneous, two neighbours that must have the same size are one piece.
- new: 

### T1117
- what: message · RULE_EXAMPLES › hetero-merge.d · Built by the page while it runs, so it only shows in some situations.
- now: With Heterogeneous, groups that end with different sizes are different pieces.
- new: 

### T1119
- what: message · RULE_EXAMPLES › hetero-place.d · Built by the page while it runs, so it only shows in some situations.
- now: With Heterogeneous, a piece of known size only goes where it touches no piece of that size.
- new: 

### T1120
- what: message · RULE_EXAMPLES › hetero-single.d · Built by the page while it runs, so it only shows in some situations.
- now: With Heterogeneous and only one size possible, no two pieces can touch: the board is one piece.
- new: 

### T1121
- what: message · RULE_EXAMPLES › fact:far-join.d · Built by the page while it runs, so it only shows in some situations.
- now: Tiles that are far apart can be known to be in one piece before the way between them is known.
- new: 

### T1122
- what: message · RULE_EXAMPLES › fact:label-join.d · Built by the page while it runs, so it only shows in some situations.
- now: Tiles that can only belong to the same clue are one piece, even far apart.
- new: 

### T1261
- what: message · RULE_EXAMPLES › fact:area-pair.d · Built by the page while it runs, so it only shows in some situations.
- now: Two area numbers that do not fit apart in a closed-in area are one piece.
- new: 

### T1125
- what: message · RULE_EXAMPLES › fact:split-cut.d · Built by the page while it runs, so it only shows in some situations.
- now: When only one way connects two tiles of a piece, that way is part of the piece.
- new: 

### T0961
- what: message · renderExampleCase › label · Built by the page while it runs, so it only shows in some situations.
- now: Example
- new: 

### T1262
- what: message · miniShapes · Built by the page while it runs, so it only shows in some situations.
- now: shape of {1} tiles
- new: 

### T0983
- what: message · exampleCard · Built by the page while it runs, so it only shows in some situations.
- now: Here are {1} cases.
- new: 

### T0987
- what: message · openExamplePop · Built by the page while it runs, so it only shows in some situations.
- now: Close
- new: 

### T0988
- what: message · openExamplePop · Built by the page while it runs, so it only shows in some situations.
- now: This example could not be drawn.
- new: 

### T0989
- what: message · openExamplePop · Built by the page while it runs, so it only shows in some situations.
- now: A small example of every rule
- new: 

### T1133
- what: message · openExamplePop · Built by the page while it runs, so it only shows in some situations.
- now: The outlined edges are the ones the rule decides.
- new: 

### T1263
- what: message · first · Built by the page while it runs, so it only shows in some situations.
- now: the ringed tiles in different pieces
- new: 

### T1264
- what: message · first · Built by the page while it runs, so it only shows in some situations.
- now: a wall at the edge marked in red
- new: 

### T1265
- what: message · first · Built by the page while it runs, so it only shows in some situations.
- now: the two tiles at the red mark in one piece
- new: 

### T1140
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: Case {1} of {2}.
- new: 

### T1141
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: one more choice
- new: 

### T1142
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: {1} more choices
- new: 

### T1143
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: , and {1} (marked the same way)
- new: 

### T1144
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: {1}Tried: {2}{3}.
- new: 

### T1266
- what: message · svg › label · Built by the page while it runs, so it only shows in some situations.
- now: Case
- new: 

### T1146
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: From that, the rules decide the outlined edges:
- new: 

### T1147
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: and {1} more
- new: 

### T1148
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: No rule is broken yet after these choices: the solver needed a longer search here.
- new: 

### T1149
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: This fails at the tiles ringed in red:
- new: 

### T1150
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: This fails:
- new: 

### T1151
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: the rules can not all be met
- new: 

### T1157
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: This is a count over the whole board, so there is no single place to mark.
- new: 

### T1211
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: Show more
- new: 

### T1212
- what: message · caseCard · Built by the page while it runs, so it only shows in some situations.
- now: Show less
- new: 

### T1267
- what: message · frames › title · Built by the page while it runs, so it only shows in some situations.
- now: What was tried
- new: 

### T1268
- what: message · frames › text · Built by the page while it runs, so it only shows in some situations.
- now: , and the other marked choices
- new: 

### T1269
- what: message · frames › text · Built by the page while it runs, so it only shows in some situations.
- now: The solver tries the choice marked in red{1}, then lets the rules work from there.
- new: 

### T1216
- what: message · caseWalk › title · Built by the page while it runs, so it only shows in some situations.
- now: Impossible here
- new: 

### T1217
- what: message · caseWalk › text · Built by the page while it runs, so it only shows in some situations.
- now: At the tiles ringed in red,
- new: 

### T1218
- what: message · caseWalk › text · Built by the page while it runs, so it only shows in some situations.
- now: Now
- new: 

### T1219
- what: message · caseWalk › text · Built by the page while it runs, so it only shows in some situations.
- now: {1}. So the choice tried first is wrong.
- new: 

### T1220
- what: message · caseWalk › title · Built by the page while it runs, so it only shows in some situations.
- now: No rule is broken yet
- new: 

### T1221
- what: message · caseWalk › text · Built by the page while it runs, so it only shows in some situations.
- now: After these choices the rules still hold: the solver needed a longer search here.
- new: 

### T1222
- what: message · caseWalk · Built by the page while it runs, so it only shows in some situations.
- now: Previous step
- new: =

### T1223
- what: message · caseWalk · Built by the page while it runs, so it only shows in some situations.
- now: Next step
- new: =

### T1152
- what: message · openCasesPop · Built by the page while it runs, so it only shows in some situations.
- now: What the solver tried, and why it fails
- new: 

### T1153
- what: message · openCasesPop · Built by the page while it runs, so it only shows in some situations.
- now: The cases could not be rebuilt for this step.
- new: 

### T1154
- what: message · openCasesPop · Built by the page while it runs, so it only shows in some situations.
- now: This step was proved by a longer search: trying the other value breaks no rule within a few choices, so there is no short list of cases to show.
- new: 

### T1155
- what: message · openCasesPop · Built by the page while it runs, so it only shows in some situations.
- now: One more way
- new: 

### T1158
- what: message · openCasesPop · Built by the page while it runs, so it only shows in some situations.
- now: {1} more ways
- new: 

### T1159
- what: message · openCasesPop · Built by the page while it runs, so it only shows in some situations.
- now: that one
- new: 

### T1160
- what: message · openCasesPop · Built by the page while it runs, so it only shows in some situations.
- now: {1} to go on {2} no rule within a few choices: for {3} the solver needed a longer search. The cases below are the ones that fail.
- new: 

### T1156
- what: message · openCasesPop · Built by the page while it runs, so it only shows in some situations.
- now: This step joins {1} pairs of tiles: the cases of the first three are shown.
- new: 
