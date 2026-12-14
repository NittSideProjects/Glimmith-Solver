# Step-by-step reasoning

The step-by-step view: step titles, explanations and captions.

Left here: 34 to write, 1 to check again, 0 notes, 0 to put on the page. Done: 264.

A copy of the answers on the rewrite page (see README.md): `- new:` empty = not done yet, `=` = keep the text as it is, `[..]` = a note for Claude.

### T0117
- what: text · #stepsViewer · In the step-by-step view (opens with "Show the step-by-step reasoning" after a solve).
- now: Step-by-step reasoning
- new: =

### T0119
- what: tooltip · #stepsFirst · In the step-by-step view (opens with "Show the step-by-step reasoning" after a solve). Tooltip: shows when you hover over it.
- now: First step
- new: First step

### T0121
- what: tooltip · #stepsPrev · In the step-by-step view (opens with "Show the step-by-step reasoning" after a solve). Tooltip: shows when you hover over it.
- now: Previous step
- new: Previous step

### T0123
- what: tooltip · #stepsNext · In the step-by-step view (opens with "Show the step-by-step reasoning" after a solve). Tooltip: shows when you hover over it.
- now: Next step
- new: Next step

### T0125
- what: tooltip · #stepsLast · In the step-by-step view (opens with "Show the step-by-step reasoning" after a solve). Tooltip: shows when you hover over it.
- now: Last step
- new: Last step

### T1136
- what: text · #stepsCasesBtn · In the step-by-step view (opens with "Show the step-by-step reasoning" after a solve).
- now: Show cases
- new: =

### T0922
- what: text · #stepsExampleBtn · In the step-by-step view (opens with "Show the step-by-step reasoning" after a solve).
- now: Show example
- new: Show example

### T0560
- what: message · STEP_INFO › basic · Title or explanation of a step in the step-by-step view.
- now: Already known
- new: Already known

### T0561
- what: message · STEP_INFO › basic · Title or explanation of a step in the step-by-step view.
- now: These two shapes are known to be different pieces, so every edge between the both of them must be a wall.
- new: These two shapes are known to be different pieces, so every edge between the both of them must be a wall.

### T0562
- what: message · STEP_INFO › basic · Title or explanation of a step in the step-by-step view.
- now: These two shapes are known to be the same, so this edge between them must link them together.
- new: These two shapes are known to be the same, so this edge between them must link them together.

### T0563
- what: message · STEP_INFO › size · Title or explanation of a step in the step-by-step view.
- now: Too big!
- new: Too big!

### T0564
- what: message · STEP_INFO › size · Title or explanation of a step in the step-by-step view.
- now: If those two shapes were to be joined they would break the size rule, so they need to be walled off.
- new: If those two shape were to be joined they would break the size rule, so they need to be walled off.

### T0565
- what: message · STEP_INFO › grow · Title or explanation of a step in the step-by-step view.
- now: Too small!
- new: Too small!

### T0566
- what: message · STEP_INFO › grow · Title or explanation of a step in the step-by-step view.
- now: This shape is too small currently, since it has only one way out it expands through there.
- new: This shape is too small currently, since it has only one way out it expands through there

### T0727
- what: message · STEP_INFO › reach · Title or explanation of a step in the step-by-step view.
- now: Reach
- new: Reach

### T0570
- what: message · STEP_INFO › reach · Title or explanation of a step in the step-by-step view.
- now: This piece isn't big enough for now and no matter what it will need to go this way to have enough space, the other paths are dead ends too soon to have the size requirement.
- new: This piece isn't big enough for now and no matter what it will need to go this way to have enough space, the others path are dead ends too soon to have the size requirement.

### T0573
- what: message · STEP_INFO › rose-grow · Title or explanation of a step in the step-by-step view.
- now: Missing a rose
- new: Missing a rose

### T0574
- what: message · STEP_INFO › rose-grow · Title or explanation of a step in the step-by-step view.
- now: This shape doesn't have a rose type it needs, this is the only path it can take to get it, so it can't be walled off and is a link.
- new: This shape doesn't have a rose type it needs, this is the only path it can take to get it, so it can't be walled off and is a link.

### T0576
- what: message · STEP_INFO › rose-pair · Title or explanation of a step in the step-by-step view.
- now: Can't have two roses
- new: Can't have two roses

### T0577
- what: message · STEP_INFO › rose-pair · Title or explanation of a step in the step-by-step view.
- now: Those two shapes both hold the same rose type, so they must be walled off.
- new: Those two shapes both hold the same rose type, so they must be walled off.

### T0725
- what: message · STEP_INFO › rose-cut · Title or explanation of a step in the step-by-step view.
- now: Choke point
- new: Choke point

### T1024
- what: message · STEP_INFO › rose-cut · Title or explanation of a step in the step-by-step view.
- now: There are as many roses that need to go outward as tiles that allow them to. So each of them must belong to one rose and extend to allow the passage.
- new: There are as many roses that needs to go outward as tiles that allows them to. so each of them must belong to one rose and extend to allow the passage.

### T0579
- what: message · STEP_INFO › rose-region · Title or explanation of a step in the step-by-step view.
- now: Finished piece
- new: Finished piece

### T0580
- what: message · STEP_INFO › rose-region · Title or explanation of a step in the step-by-step view.
- now: There is one of each rose needed in this area closed in by walls, it must be a single piece.
- new: There is one of each rose needed in this area closed in by walls, it must be a single piece.

### T0721
- what: message · STEP_INFO › stamp-place · Title or explanation of a step in the step-by-step view.
- now: Tried every placement
- new: Tried every placement

### T0582
- what: message · STEP_INFO › stamp-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly checked every way to place this polyomino. Every single one that worked had this wall in common so it must be in a solution.
- new: The solver just blindly checked every way to place this polyomino. Every single one that worked had this wall in common so it must be in a solution.

### T0583
- what: message · STEP_INFO › stamp-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly checked every way to place this polyomino. Every single one that worked had those two tiles linked, so they must be in the solution.
- new: The solver just blindly checked every way to place this polyomino. Every single one that worked had those two tiles linked, so they must be in the solution.

### T0584
- what: message · STEP_INFO › stamp-size · Title or explanation of a step in the step-by-step view.
- now: If those two groups are joined they would be too big for the polyomino, they must be different and walled off.
- new: If those two groups are joined they would be too big for the polynomio, they must be different and walled off.

### T0585
- what: message · STEP_INFO › stamp-shape · Title or explanation of a step in the step-by-step view.
- now: If those two groups are joined they would form a shape that would never work for the polyomino, so they are walled off.
- new: If those two groups are joined they would form a shape that would never work for the polyomino, so they are walled off.

### T0590
- what: message · STEP_INFO › bank-fit · Title or explanation of a step in the step-by-step view.
- now: Not in bank
- new: Not in bank

### T0591
- what: message · STEP_INFO › bank-fit · Title or explanation of a step in the step-by-step view.
- now: If those two shapes are together they make a shape that fits in none of the bank shapes, so they are different.
- new: If those two shapes are together they make a shape that fit in none of the bank shapes, so they are different.

### T0593
- what: message · STEP_INFO › bank-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly tried every placement of the bank shape for this group. In every one this needs to be a wall.
- new: The solver just blindly tried every placement of the bank shape for this group. In every one this needs to be a wall.

### T0594
- what: message · STEP_INFO › bank-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly tried every placement of the bank shape for this group. In every one this needs to be together.
- new: The solver just blindly tried every placement of the bank shape for this group. In every one this needs to be together.

### T0595
- what: message · STEP_INFO › bank-region · Title or explanation of a step in the step-by-step view.
- now: Closed in
- new: Closed in

### T0596
- what: message · STEP_INFO › bank-region · Title or explanation of a step in the step-by-step view.
- now: This area is closed in by walls, it must be covered by pieces with sizes available in the shape bank. Luckily there is only one way to do that left.
- new: This area is closed in by walls, it must be covered by piece with sizes available in the shape bank. luckily there is only one way to do that left.

### T0597
- what: message · STEP_INFO › bank-bend · Title or explanation of a step in the step-by-step view.
- now: Oops all bends!
- new: Oops all bends!

### T0598
- what: message · STEP_INFO › bank-bend · Title or explanation of a step in the step-by-step view.
- now: Every piece in the shape bank has a bend, this shape is no exception.
- new: Every piece in the shape bank has a bend, this shape is no exception.

### T0599
- what: message · STEP_INFO › bank-block · Title or explanation of a step in the step-by-step view.
- now: Oops all 2x2!
- new: Oops all 2x2!

### T0600
- what: message · STEP_INFO › bank-block · Title or explanation of a step in the step-by-step view.
- now: Every piece in the shape bank has 2x2 block, this shape is no exception.
- new: Every piece in the shape bank has 2x2 block, this shape is no exception.

### T0602
- what: message · STEP_INFO › bridge-count · Title or explanation of a step in the step-by-step view.
- now: The board has a choke point here, if it wasn't a wall it would make the remaining area impossible with the size of the pieces.
- new: The board has a choke point here, if it wasn't a wall it would make the remaining area impossible with the size of the pieces

### T0603
- what: message · STEP_INFO › bridge-count · Title or explanation of a step in the step-by-step view.
- now: The board has a choke point here, it can't be walled off or the remaining area would be impossible knowing the size of the pieces.
- new: The board has a choke point here, it can't be walled off or the remaining area would be impossible knowing the size of the pieces

### T0604
- what: message · STEP_INFO › area-sum · Title or explanation of a step in the step-by-step view.
- now: Sum just fits
- new: Sum just fits

### T0605
- what: message · STEP_INFO › area-sum · Title or explanation of a step in the step-by-step view.
- now: The area numbers in this region are exactly the size of the region. This means every tile must belong to an area number.
- new: The area numbers in this region are exactly the size of the region. This means every tile must belong to an area number

### T0607
- what: message · STEP_INFO › area-region · Title or explanation of a step in the step-by-step view.
- now: This space is closed in and there is only one way to fit the pieces inside.
- new: This space is closed in and there is only one way to fit the pieces inside

### T0608
- what: message · STEP_INFO › area-rel · Title or explanation of a step in the step-by-step view.
- now: Size from walls
- new: Size from walls

### T0609
- what: message · STEP_INFO › area-rel · Title or explanation of a step in the step-by-step view.
- now: There is a wall that compares sizes, it allows us to know information on the size of the piece here.
- new: There is a wall that compare sizes, it allows us to know information on the size of the piece here

### T0612
- what: message · STEP_INFO › euler-count · Title or explanation of a step in the step-by-step view.
- now: Wall budget
- new: =

### T0613
- what: message · STEP_INFO › euler-count · Title or explanation of a step in the step-by-step view.
- now: This puzzle has few pieces, we can know the total amount of walls near border is exactly 2*(amount of pieces - 1). Putting a wall here would go over that total so it must be a link. This logic is a bit math heavy but it is similar to maze generation, where N cells need N-1 passages.
- new: This puzzle has few pieces, we can know the total amount of walls near border is exactly 2*(amount of pieces - 1). Putting a wall here would go over that total so it must be a link. This logic is a bit math heavy but it is similar to maze generation, where N cell need N-1 passages. [response : changed the beginning, keep the simplified formula, it’s more intuitive even of slightly wrong]

### T1379
- what: message · STEP_INFO › region-budget · Title or explanation of a step in the step-by-step view.
- now: Wall budget of a closed in area
- new: 

### T1380
- what: message · STEP_INFO › region-budget · Title or explanation of a step in the step-by-step view.
- now: This area is closed in by walls, and we know the most pieces it can hold. Inside it, the walls touching its border or branching add up to at most 2*(amount of pieces - 1), as in the wall budget of the whole board. Putting a wall here would go over that total, so it must be a link.
- new: 

### T1386
- what: message · STEP_INFO › region-ends · Title or explanation of a step in the step-by-step view.
- now: Wall ends on each border of a closed in area
- new: 

### T1387
- what: message · STEP_INFO › region-ends · Title or explanation of a step in the step-by-step view.
- now: This area is closed in by walls and holds at most two pieces. Going round one of its borders (its outside, or a hole in it), the tiles change piece at each wall touching that border, so an even number of walls touch it. A border that no wall touches lies inside one piece and adds nothing to the wall budget, so each border is touched by no wall or by exactly two. This border is already touched by two walls, so a wall here would be a third: it must be a link.
- new: 

### T1383
- what: message · STEP_INFO › region-colour · Title or explanation of a step in the step-by-step view.
- now: Two colors in a closed in area
- new: 

### T1384
- what: message · STEP_INFO › region-colour · Title or explanation of a step in the step-by-step view.
- now: This area is closed in by walls and holds at most two pieces (or three). Give each piece a color: tiles known to be in different pieces have different colors. With two colors, two tiles apart from the same tile share a color and are one piece, and tiles of different colors are different pieces; a corner inside the area has no wall or two, as a wall never stops, branches or crosses another one inside it. With three, a tile apart from two tiles that are apart from each other has the third color.
- new: 

### T0614
- what: message · STEP_INFO › colour-count · Title or explanation of a step in the step-by-step view.
- now: Color count
- new: Color count

### T0615
- what: message · STEP_INFO › colour-count · Title or explanation of a step in the step-by-step view.
- now: We know the total amount of piece, and it’s very low. We can use this by assigning colors to each tile, where one color = one piece. If two pieces are the same color they are the same piece, and vice versa.
- new: We know the total amount of piece, and it’s very low. We can use this by assigning colors to each tile, where one color = one piece. If two pieces are the same color they are the same piece, and vice versa.

### T0616
- what: message · STEP_INFO › match-iso · Title or explanation of a step in the step-by-step view.
- now: Exactly two pieces
- new: Exactly two pieces

### T0617
- what: message · STEP_INFO › match-iso · Title or explanation of a step in the step-by-step view.
- now: There are two pieces left, with one being the other turned or flipped. Trying both we can know this edge state is forced.
- new: There are two pieces left, with one being the other turned or flipped. trying both we can know this edge state is forced. [response : changed]

### T0619
- what: message · STEP_INFO › match-place · Title or explanation of a step in the step-by-step view.
- now: We already know the match shape. The solver just blindly checked every way to place this piece. Every single one that worked had this wall in common so it must be in a solution.
- new: We already know the match shape. The solver just blindly checked every way to place this piece. Every single one that worked had this wall in common so it must be in a solution.

### T0620
- what: message · STEP_INFO › match-place · Title or explanation of a step in the step-by-step view.
- now: We already know the match shape. The solver just blindly checked every way to place this piece. Every single one that worked had this link in common so it must be in a solution.
- new: We already know the match shape. The solver just blindly checked every way to place this piece. Every single one that worked had this link in common so it must be in a solution.

### T0623
- what: message · STEP_INFO › match-fit · Title or explanation of a step in the step-by-step view.
- now: Can't merge
- new: Can't merge

### T0624
- what: message · STEP_INFO › match-fit · Title or explanation of a step in the step-by-step view.
- now: If those two groups are joined they would form a shape that would never work for the match, so they are walled off.
- new: If those two groups are joined they would form a shape that would never work for the match, so they are walled off.

### T0625
- what: message · STEP_INFO › match-mismatch · Title or explanation of a step in the step-by-step view.
- now: Trivial Match+Mismatch
- new: Trivial Match+Mismatch

### T0626
- what: message · STEP_INFO › match-mismatch · Title or explanation of a step in the step-by-step view.
- now: You thought you were clever by making a puzzle with match and mismatch weren't you...
- new: You though you were clever by making a puzzle with match and mismatch weren't you...

### T0628
- what: message · STEP_INFO › mismatch-place · Title or explanation of a step in the step-by-step view.
- now: This group can only be one shape. The solver just blindly checked every way to place this piece. Every single one that worked had this wall in common so it must be in a solution.
- new: This group can only be one shape. The solver just blindly checked every way to place this piece. Every single one that worked had this wall in common so it must be in a solution.

### T0629
- what: message · STEP_INFO › mismatch-place · Title or explanation of a step in the step-by-step view.
- now: This group can only be one shape. The solver just blindly checked every way to place this piece. Every single one that worked had this link in common so it must be in a solution.
- new: This group can only be one shape. The solver just blindly checked every way to place this piece. Every single one that worked had this link in common so it must be in a solution.

### T0630
- what: message · STEP_INFO › mismatch-stamp · Title or explanation of a step in the step-by-step view.
- now: Never different
- new: Never different

### T0631
- what: message · STEP_INFO › mismatch-stamp · Title or explanation of a step in the step-by-step view.
- now: Those two tiles can only be the exact same shape as each other. Since mismatch prevents duplicate they must be one piece.
- new: Those two tiles can only be the exact the shape as each other. since mismatch prevent duplicate they must be one piece

### T0634
- what: message · STEP_INFO › mingle-area-link · Title or explanation of a step in the step-by-step view.
- now: Same size
- new: Same size

### T0635
- what: message · STEP_INFO › mingle-area-link · Title or explanation of a step in the step-by-step view.
- now: Those two groups have the same size and they are touching, since we have size separation they must be together.
- new: Those two group have the same size and they are touching, since we have size separation they must be together

### T0636
- what: message · STEP_INFO › mingle-shape-link · Title or explanation of a step in the step-by-step view.
- now: Same shape
- new: Same shape

### T0637
- what: message · STEP_INFO › mingle-shape-link · Title or explanation of a step in the step-by-step view.
- now: Those two groups have the same shape and they are touching, since we have mingle shape they must be together.
- new: Those two group have the same shape and they are touching, since we have mingle shape they must be together

### T0638
- what: message · STEP_INFO › mingle-area-merge · Title or explanation of a step in the step-by-step view.
- now: Different sizes
- new: Different sizes

### T0639
- what: message · STEP_INFO › mingle-area-merge · Title or explanation of a step in the step-by-step view.
- now: Those two groups will end with different sizes, they are different pieces, so we can wall them off.
- new: Those two group will end with different sizes, they are different pieces, so we can wall them off.

### T0640
- what: message · STEP_INFO › mingle-shape-merge · Title or explanation of a step in the step-by-step view.
- now: Different shapes
- new: Different shapes

### T0641
- what: message · STEP_INFO › mingle-shape-merge · Title or explanation of a step in the step-by-step view.
- now: Those two groups will end with different shapes, they are different pieces, so we can wall them off.
- new: Those two group will end with different shapes, they are different pieces, so we can wall them off.

### T0642
- what: message · STEP_INFO › mingle-area-parity · Title or explanation of a step in the step-by-step view.
- now: Exactly two sizes
- new: Exactly two sizes

### T0643
- what: message · STEP_INFO › mingle-area-parity · Title or explanation of a step in the step-by-step view.
- now: Only two sizes are possible, and touching pieces have different sizes, so the sizes alternate across every wall like a chessboard.
- new: Only two sizes are possible, and touching pieces have different sizes, so the sizes alternate across every wall like a chessboard.

### T0644
- what: message · STEP_INFO › mingle-shape-parity · Title or explanation of a step in the step-by-step view.
- now: Exactly two shapes
- new: Exactly two shapes

### T0645
- what: message · STEP_INFO › mingle-shape-parity · Title or explanation of a step in the step-by-step view.
- now: Only two shapes are possible, and touching pieces have different shapes, so the shapes alternate across every wall like a chessboard.
- new: Only two shapes are possible, and touching pieces have different shapes, so the shapes alternate across every wall like a chessboard.

### T0646
- what: message · STEP_INFO › solitude-grow · Title or explanation of a step in the step-by-step view.
- now: Missing a symbol
- new: Missing a symbol

### T0647
- what: message · STEP_INFO › solitude-grow · Title or explanation of a step in the step-by-step view.
- now: This shape doesn't have a symbol, this is the only path it can take to get one, so it can't be walled off and is a link.
- new: This shape doesn't have a symbol, this is the only path it can take to get one, so it can't be walled off and is a link.

### T0649
- what: message · STEP_INFO › solitude-pair · Title or explanation of a step in the step-by-step view.
- now: Can't have two symbols
- new: Can't have two symbol

### T0650
- what: message · STEP_INFO › solitude-pair · Title or explanation of a step in the step-by-step view.
- now: Those two shapes both already contain a symbol, so they must be walled off.
- new: Those two shapes both already contain a symbol, so they must be walled off.

### T0652
- what: message · STEP_INFO › solitude-region · Title or explanation of a step in the step-by-step view.
- now: There is one symbol in this area closed in by walls, it must be a single piece.
- new: There is one symbol in this area closed in by walls, it must be a single piece.

### T0654
- what: message · STEP_INFO › boxy-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly checked every way to place this piece. Every single one that worked had this wall in common so it must be in a solution.
- new: The solver just blindly checked every way to place this piece. Every single one that worked had this wall in common so it must be in a solution.

### T0655
- what: message · STEP_INFO › boxy-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly checked every way to place this piece. Every single one that worked had this link in common so it must be in a solution.
- new: The solver just blindly checked every way to place this piece. Every single one that worked had this link in common so it must be in a solution.

### T0656
- what: message · STEP_INFO › boxy-line · Title or explanation of a step in the step-by-step view.
- now: Prime size
- new: Prime size

### T0909
- what: message · STEP_INFO › boxy-line · Title or explanation of a step in the step-by-step view.
- now: Since every piece is a rectangle from boxy, an area of size a prime number must be a strip (1xn). We already know which way the strip goes so it must continue along that row.
- new: Since every piece is a rectangle from boxy, an area of size a prime number must be a strip (1xn). we already know which way the strip goes so it must continue along that row.

### T0657
- what: message · STEP_INFO › boxy-corner · Title or explanation of a step in the step-by-step view.
- now: Can't bend outwards
- new: Can't bend outwards

### T0658
- what: message · STEP_INFO › boxy-corner · Title or explanation of a step in the step-by-step view.
- now: A shape can't bend outward around a wall with boxy. It would break its rectangle shape.
- new: A shape can't bend outward around a wall with boxy. It would break it's rectangle shape

### T0659
- what: message · STEP_INFO › boxy-fill · Title or explanation of a step in the step-by-step view.
- now: Filling
- new: Filling

### T0660
- what: message · STEP_INFO › boxy-fill · Title or explanation of a step in the step-by-step view.
- now: We know this piece is a rectangle, we can already fill places that it must have (filling the smallest rectangle that fit those pieces).
- new: We know this piece is a rectangle, we can already fill places that it must have (filling the smallest rectangle that fit those pieces).

### T0661
- what: message · STEP_INFO › nonbox-grow · Title or explanation of a step in the step-by-step view.
- now: Need to bend
- new: Need to bend

### T0662
- what: message · STEP_INFO › nonbox-grow · Title or explanation of a step in the step-by-step view.
- now: This shape is currently a rectangle, this is the only path it can take to get a bend, so it can't be walled off and is a link.
- new: This shape is currently a rectangle, this is the only path it can take to get a bend, so it can't be walled off and is a link.

### T0663
- what: message · STEP_INFO › pal-wall · Title or explanation of a step in the step-by-step view.
- now: Palisade
- new: =

### T0664
- what: message · STEP_INFO › pal-wall · Title or explanation of a step in the step-by-step view.
- now: The solver tried to satisfy this palisade and it always needs this wall.
- new: The solver tried to satisfy this palisade and it always needs this wall

### T0665
- what: message · STEP_INFO › pal-link · Title or explanation of a step in the step-by-step view.
- now: The solver tried to satisfy this palisade and it always needs this link.
- new: The solver tried to satisfy this palisade and it always needs this link

### T0669
- what: message · STEP_INFO › pal-two · Title or explanation of a step in the step-by-step view.
- now: There are exactly two pieces, this allows the palisade to have way more impact since now the other side of walls must be the other piece. With that in mind we only have one choice for this edge.
- new: There are exactly two pieces, this allows the palisade to have way more impact since now the other side of walls must be the other piece. With that in mind we only have one choice for this edge [make a new one for wally]

### T0670
- what: message · STEP_INFO › wally-wall · Title or explanation of a step in the step-by-step view.
- now: No T
- new: No T

### T0671
- what: message · STEP_INFO › wally-wall · Title or explanation of a step in the step-by-step view.
- now: Wally is exactly like forbidding T shapes, making this link would create one so it's a wall.
- new: Wally is exactly like forbidding T shapes, making this link would create one so it's a wall.

### T0672
- what: message · STEP_INFO › wally-link · Title or explanation of a step in the step-by-step view.
- now: Wally is exactly like forbidding T shapes, making this wall would force it to create one down the line, so it's a link.
- new: Wally is exactly like forbidding T shapes, making this wall would force it to create one down the line, so it's a link.

### T0673
- what: message · STEP_INFO › wally-ends · Title or explanation of a step in the step-by-step view.
- now: Two dead ends per piece
- new: Two dead ends per piece

### T0674
- what: message · STEP_INFO › wally-ends · Title or explanation of a step in the step-by-step view.
- now: When wally is active, every piece has at MOST 2 dead ends. If we know two dead ends are part of the same piece or the total amount of dead ends is exactly twice the amount of pieces, we know they must run straight everywhere else.
- new: When wally is active, every piece has at MOST 2 dead ends. if we know two dead ends are part of the same piece or the total amount of dead end is exactly twice the amount of piece, we know they must run straight everywhere else.

### T1286
- what: message · STEP_INFO › apart-cover · Title or explanation of a step in the step-by-step view.
- now: Not enough room outside
- new: 

### T1287
- what: message · STEP_INFO › apart-cover · Title or explanation of a step in the step-by-step view.
- now: Two tiles known to be in different pieces can’t both be in this piece, so one tile of every such pair is outside it. This piece needs so much of the board that the tiles left outside are only just enough for that. With that, this edge has only one possible state.
- new: 

### T1292
- what: message · STEP_INFO › two-sizes · Title or explanation of a step in the step-by-step view.
- now: The bigger and the smaller piece
- new: 

### T1293
- what: message · STEP_INFO › two-sizes · Title or explanation of a step in the step-by-step view.
- now: There are only two pieces, and the inequality walls say which one is bigger: every tile on the bigger side of an inequality is in the bigger piece, every tile on the smaller side is in the smaller one. With that, this edge has only one possible state.
- new: 

### T1283
- what: message · STEP_INFO › half-turn · Title or explanation of a step in the step-by-step view.
- now: Turned copies
- new: 

### T1284
- what: message · STEP_INFO › half-turn · Title or explanation of a step in the step-by-step view.
- now: The two pieces have the same shape and fill a rectangle, so one is the other turned half a turn around the centre. A tile and its turned copy are always in different pieces: an edge is a wall exactly when its turned copy is one. With that, this edge has only one possible state.
- new: 

### T1241
- what: message · STEP_INFO › wally-two · Title or explanation of a step in the step-by-step view.
- now: We know there is exactly two pieces, this means any wall has the other shape on the other side. This severely reduces possibilities and forces this edge state.
- new: 

### T0682
- what: message · STEP_INFO › pal-size · Title or explanation of a step in the step-by-step view.
- now: Palisade size minimum
- new: Palisade size minimum

### T0910
- what: message · STEP_INFO › pal-size · Title or explanation of a step in the step-by-step view.
- now: Palisades are forced to have a certain amount of link, so a minimum size. Grouping those shapes together would break a size limit so they are walled off.
- new: Palisade are forced to have a certain amount of link, so a minimum size. grouping those shape together would break a size limit so they are walled off.

### T0683
- what: message · STEP_INFO › bri-three · Title or explanation of a step in the step-by-step view.
- now: Can't have 4 walls
- new: Can't have 4 walls

### T0684
- what: message · STEP_INFO › bri-three · Title or explanation of a step in the step-by-step view.
- now: We have bricky, and putting a wall here would make the 4th wall, so it's a link.
- new: We have bricky, and putting a wall here would make the 4th wall, so it's a link.

### T0685
- what: message · STEP_INFO › bri-pinch · Title or explanation of a step in the step-by-step view.
- now: Corner only is not allowed
- new: Corner only is not allowed

### T0686
- what: message · STEP_INFO › bri-pinch · Title or explanation of a step in the step-by-step view.
- now: When a shape is known to share two tiles that are diagonally touching, we know it must also have one of the other 2 of that corner (otherwise bricky).
- new: When a shape is known to share two tiles that are diagonally touching, we know it must also have one of the other 2 of that corner (otherwise bricky)

### T0687
- what: message · STEP_INFO › bri-vertex · Title or explanation of a step in the step-by-step view.
- now: Corner case
- new: Corner case

### T0688
- what: message · STEP_INFO › bri-vertex · Title or explanation of a step in the step-by-step view.
- now: When an inward corner is decided, we know the tile diagonal of that must link one way or the other near that corner. And in this case this edge is needed.
- new: When an inward corner is decided, we know the tile diagonal of that must link one way or the other near that corner. and in this case this edge is needed.

### T0689
- what: message · STEP_INFO › loo-outline · Title or explanation of a step in the step-by-step view.
- now: Outline is linked
- new: Outline is linked

### T0690
- what: message · STEP_INFO › loo-outline · Title or explanation of a step in the step-by-step view.
- now: Loopy always forces the outline to be fully connected.
- new: Loopy always forces the outline to be fully connected

### T0691
- what: message · STEP_INFO › loo-three · Title or explanation of a step in the step-by-step view.
- now: Can't have 3 walls
- new: Can't have 3 walls

### T0692
- what: message · STEP_INFO › loo-three · Title or explanation of a step in the step-by-step view.
- now: If a link or a wall would make the corner have exactly 3 walls, then we must do the opposite.
- new: If a link or a wall would make the corner have exactly 3 walls, then we must do the opposite.

### T0911
- what: message · STEP_INFO › loo-color · Title or explanation of a step in the step-by-step view.
- now: Loopy puzzle are always 2 colorable, we can use this to always wall off different colors, and merge similar ones.
- new: Loopy puzzle are always 2 colorable, we can use this to always wall of different colors, and merge similar ones.

### T1301
- what: message · STEP_INFO › gemini-iso · Title or explanation of a step in the step-by-step view.
- now: Only some orientations
- new: 

### T1302
- what: message · STEP_INFO › gemini-iso · Title or explanation of a step in the step-by-step view.
- now: The two pieces of a Gemini wall have the same shape: one is a copy of the other, turned, flipped or moved. The solver tried every way to lay that copy on the board that still fits, and in all of the ways that work these edges are the same. Once only one way is left, the two pieces copy each other: a tile added to one adds its twin to the other.
- new: 

### T1303
- what: message · STEP_INFO › gemini-iso · Title or explanation of a step in the step-by-step view.
- now: The two pieces of a Gemini wall have the same shape: one is a copy of the other, turned, flipped or moved. The solver tried every way to lay that copy on the board that still fits, and in all of the ways that work this edge is a wall. Once only one way is left, the two pieces copy each other: a tile added to one adds its twin to the other.
- new: 

### T1304
- what: message · STEP_INFO › gemini-iso · Title or explanation of a step in the step-by-step view.
- now: The two pieces of a Gemini wall have the same shape: one is a copy of the other, turned, flipped or moved. The solver tried every way to lay that copy on the board that still fits, and in all of the ways that work this edge is a link. Once only one way is left, the two pieces copy each other: a tile added to one adds its twin to the other.
- new: 

### T1298
- what: message · STEP_INFO › loo-bri · Title or explanation of a step in the step-by-step view.
- now: No wall or two
- new: 

### T1299
- what: message · STEP_INFO › loo-bri · Title or explanation of a step in the step-by-step view.
- now: With Loopy and Bricky, every corner has either no wall or exactly two walls (Loopy forbids one or three, Bricky forbids four). So the two colors of Loopy can never alternate around a corner, and with that this edge has only one possible state.
- new: 

### T1238
- what: message · STEP_INFO › loo-pal · Title or explanation of a step in the step-by-step view.
- now: Two colors in group
- new: Two colors in group [response : changed]

### T1239
- what: message · STEP_INFO › loo-pal · Title or explanation of a step in the step-by-step view.
- now: There are exactly two colors, this allows the palisade to have way more impact since now the other side of walls must be the other color. With that in mind we only have one choice for this edge.
- new: [use T0669] [response : use T0669 but replace the word pieces with colors]

### T0696
- what: message · STEP_INFO › tower-wall · Title or explanation of a step in the step-by-step view.
- now: Watchtower
- new: =

### T0697
- what: message · STEP_INFO › tower-wall · Title or explanation of a step in the step-by-step view.
- now: This edge is next to a watchtower, and we know from the watchtower digit that it must be a wall.
- new: This edge is next to a watchtower, and we know from the watchtower digit that it must be a wall

### T0698
- what: message · STEP_INFO › tower-link · Title or explanation of a step in the step-by-step view.
- now: This edge is next to a watchtower, and we know from the watchtower digit that it must be a link.
- new: This edge is next to a watchtower, and we know from the watchtower digit that it must be a link

### T0699
- what: message · STEP_INFO › tower-wrap · Title or explanation of a step in the step-by-step view.
- now: Too small for wrapping
- new: Too small for wrapping

### T0700
- what: message · STEP_INFO › tower-wrap · Title or explanation of a step in the step-by-step view.
- now: In this puzzle there is no way for a piece to wrap around a watchtower to hit two opposite tiles. This can come from size limitation, shape bank, area number… since we can’t wrap around the count of the watchtower decides this edge.
- new: In this puzzle there is no way for a piece to wrap around a watchtower to hit two opposite tiles. This can come from size limitation, shape bank, area number… since we can’t wrap around the count of the watchtower decide this edge

### T1240
- what: message · STEP_INFO › compass · Title or explanation of a step in the step-by-step view.
- now: If those two tiles were to join, they would make it impossible for the compass to satisfy a number, so they are walled.
- new: if those two tiles were to join, they would make it impossible for the compass to satisfy a number, so they are walled

### T0701
- what: message · STEP_INFO › compass · Title or explanation of a step in the step-by-step view.
- now: If those two tiles were walled off, they would make it impossible for the compass to satisfy a number, so they are linked together.
- new: if those two tiles were walled of, they would make it impossible for the compass to satisfy a number, so they are linked together

### T0702
- what: message · STEP_INFO › cmp-block · Title or explanation of a step in the step-by-step view.
- now: Can't reach
- new: Can't reach

### T0900
- what: message · STEP_INFO › cmp-block · Title or explanation of a step in the step-by-step view.
- now: This tile will never be reached by a certain compass since it doesn't have enough reach, that means it must be walled off.
- new: This tile will never be reached by a certain compass since it doesn't have enough reach, that means it must be walled off

### T0703
- what: message · STEP_INFO › cmp-budget · Title or explanation of a step in the step-by-step view.
- now: Which is grabable
- new: Which is grabable

### T1025
- what: message · STEP_INFO › cmp-budget · Title or explanation of a step in the step-by-step view.
- now: This compass needs a rose it's missing, and the path to grab that rose has to go through there or else the number on the compass would need to be broken.
- new: This compass needs a rose it's missing, and the path to grab that rose has to go through there or else the number on the compass would need to be broken.

### T0704
- what: message · STEP_INFO › diff-clash · Title or explanation of a step in the step-by-step view.
- now: x+1 is not x
- new: x+1 is not x

### T0705
- what: message · STEP_INFO › diff-clash · Title or explanation of a step in the step-by-step view.
- now: A piece here touches two difference walls with different numbers. No matter the size, the two tiles on the other side of those wall must be different. You can never have the difference between a and b be two different number at the same time.
- new: A piece here touches two difference wall with different numbers. no matter the size, the two tile on the other side of those wall must be different. you can never have the difference between a and b be two different number at the same time.

### T0706
- what: message · STEP_INFO › diff-small · Title or explanation of a step in the step-by-step view.
- now: Not much allowed
- new: Not much allowed

### T0707
- what: message · STEP_INFO › diff-small · Title or explanation of a step in the step-by-step view.
- now: Every Difference wall of N has a piece of at most (Maximum − N) tiles on one side. With Mismatch every shape is used once, so there are only a few such small pieces. The solver tried every way to place them so that each of those walls has one on a side, and in all of them this edge is the same.
- new: =

### T0708
- what: message · STEP_INFO › rose-join · Title or explanation of a step in the step-by-step view.
- now: Grouping the roses
- new: Grouping the roses

### T1305
- what: message · STEP_INFO › rose-join · Title or explanation of a step in the step-by-step view.
- now: There are multiple types of roses here, and we tried every grouping. In all of those, these roses are in the same piece.
- new: 

### T0709
- what: message · STEP_INFO › rose-cover · Title or explanation of a step in the step-by-step view.
- now: There are multiple type of roses here, and we tried every grouping. In all of those the two roses here are different pieces.
- new: There are multiple type of roses here, and we tried every grouping. In all of those the two rose here are different pieces.

### T0710
- what: message · STEP_INFO › label · Title or explanation of a step in the step-by-step view.
- now: Which piece each tile belongs to
- new: =

### T0711
- what: message · STEP_INFO › label · Title or explanation of a step in the step-by-step view.
- now: Every piece holds exactly one of each symbol here, that means we can assign each tile to one of these symbols, similarly to saying each symbol is a color and a certain tile must be one of them. No matter the arrangement, these two tiles can never hold the same symbol, so they are separate.
- new: Every piece holds exactly one of each symbol here, that means we can assign each tile to one of these symbols, similarly to saying each symbol is a color and a certain tile must be one of them. No matter the arrangement, these two tiles can never hold the same symbol, so they are separate [make a different one for the link case : Every piece holds exactly one of each symbol here, that means we can assign each tile to one of these symbols, similarly to saying each symbol is a color and a certain tile must be one of them. These two tiles are known to be part of the same symbol, so they must be linked]

### T1242
- what: message · STEP_INFO › label · Title or explanation of a step in the step-by-step view.
- now: Every piece holds exactly one of each symbol here, that means we can assign each tile to one of these symbols, similarly to saying each symbol is a color and a certain tile must be one of them. These two tiles are known to be part of the same symbol, so they must be linked.
- new: 

### T0712
- what: message · STEP_INFO › box-hall · Title or explanation of a step in the step-by-step view.
- now: Reserved elsewhere
- new: [is this done without boxy? If no try it, if yes say : Reserved elsewhere]

### T0713
- what: message · STEP_INFO › box-hall · Title or explanation of a step in the step-by-step view.
- now: When two places must hold exactly two pieces (for example the 1x1 and 1x2), even if we don’t know which one is where, we know the rest of the puzzle can’t use those. This is true for n tiles holding n pieces, since all of those are reserved for those spots, rest of the puzzle must use other shapes
- new: [is this done without boxy? If no try it, if yes say : When two place must hold exactly two pieces (for exemple the 1x1 and 1x2), even if we don’t know which one is where, we know the rest of the puzzle can’t use those. This is true for n tile holding n pieces, since all of those are reserved for those spot, rest of the puzzle must use other shapes]

### T0714
- what: message · STEP_INFO › mismatch-hall · Title or explanation of a step in the step-by-step view.
- now: All shapes are taken
- new: All shapes are taken

### T1243
- what: message · STEP_INFO › mismatch-hall · Title or explanation of a step in the step-by-step view.
- now: We have few pieces possible in this puzzle, and with mismatch we can find what are all of the pieces that must be placed in the puzzle. If this edge was linked, one of those shapes will have no other place left, so the puzzle would be impossible.
- new: 

### T0715
- what: message · STEP_INFO › mismatch-hall · Title or explanation of a step in the step-by-step view.
- now: We have few pieces possible in this puzzle, and with mismatch we can find what are all of the pieces that must be placed in the puzzle. If this edge was walled, one of those shapes will have no other place left, so the puzzle would be impossible.
- new: We have few piece possible in this puzzle, and with missmatch we can find what are all of the pieces that must be placed in the puzzle. If this edge was walled, one of those shape will have no other place left, so the puzzle would be impossible [make a second version with linked instead of walled]

### T0716
- what: message · STEP_INFO › cmp-box · Title or explanation of a step in the step-by-step view.
- now: Rectangles for compasses
- new: Rectangles for compasses

### T0717
- what: message · STEP_INFO › cmp-box · Title or explanation of a step in the step-by-step view.
- now: When every piece is a rectangle, compasses are way more restricted since wrapping around is irrelevant. Knowing this, this edge is forced.
- new: When every piece is a rectangle, compass are way more restricted since wrapping around is irrelevant. Knowing this, this edge is forced.

### T1247
- what: message · STEP_INFO › gemini-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly tried all placements for the piece across that Gemini wall, all of them need this wall.
- new: 

### T1248
- what: message · STEP_INFO › gemini-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly tried all placements for the piece across that Gemini wall, all of them need this link.
- new: 

### T1249
- what: message · STEP_INFO › delta-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly tried all placements for the piece across that Delta wall, all of them need this wall.
- new: 

### T1250
- what: message · STEP_INFO › delta-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly tried all placements for the piece across that Delta wall, all of them need this link.
- new: 

### T0723
- what: message · STEP_INFO › region-merge · Title or explanation of a step in the step-by-step view.
- now: Too big to be separate
- new: Too big to be separate

### T0724
- what: message · STEP_INFO › region-merge · Title or explanation of a step in the step-by-step view.
- now: These two pieces must be the same, even if they don’t touch yet, since their size would be too big for the puzzle if they weren’t.
- new: These two pieces must be the same, even if they don’t touch yet, since their size would be too big for the puzzle if they weren’t

### T0726
- what: message · STEP_INFO › size-cut · Title or explanation of a step in the step-by-step view.
- now: Every piece here has the same size, and this place is a choke point, to satisfy the size requirement it has to be a wall.
- new: Every piece here has the same size, and this place is a choke point, to satisfy the size requirement it has to be a wall [make another with link]

### T1244
- what: message · STEP_INFO › size-cut · Title or explanation of a step in the step-by-step view.
- now: Every piece here has the same size, and this place is a choke point, to satisfy the size requirement it has to be a link.
- new: 

### T0728
- what: message · STEP_INFO › cmp-wrap · Title or explanation of a step in the step-by-step view.
- now: This compass must have this tile to have enough for one of its numbers, so it’s a link
- new: This compass must have this tile to have enough for one of it’s number, so it’s a link

### T0730
- what: message · STEP_INFO › cmp-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly tried every way to place this piece. In all of them this needs to be a wall.
- new: The solver just blindly tried every way to place this piece. In all of them this needs to be a wall

### T0731
- what: message · STEP_INFO › cmp-place · Title or explanation of a step in the step-by-step view.
- now: The solver just blindly tried every way to place this piece. In all of them this needs to be a link.
- new: The solver just blindly tried every way to place this piece. In all of them this needs to be a link

### T0732
- what: message · STEP_INFO › cmp-crowd · Title or explanation of a step in the step-by-step view.
- now: Size of compasses
- new: Size of compasses

### T1245
- what: message · STEP_INFO › cmp-crowd · Title or explanation of a step in the step-by-step view.
- now: Every compass also has a minimum size, and we are getting size limited. Making this edge a link would force the total size to overflow, it must be a wall.
- new: 

### T0733
- what: message · STEP_INFO › cmp-crowd · Title or explanation of a step in the step-by-step view.
- now: Every compass also has a minimum size, and we are getting size limited. Making this edge a wall would force the total size to overflow, it must be a link.
- new: Every compass also have a minimum size, and we are getting size limited. Making this edge a wall would force the total size to overflow, it must be a link [make another with wall/link reversed]

### T0734
- what: message · STEP_INFO › cmp-excl · Title or explanation of a step in the step-by-step view.
- now: This tile stays out
- new: This tile stays out

### T0735
- what: message · STEP_INFO › cmp-excl · Title or explanation of a step in the step-by-step view.
- now: Putting this tile in the compass piece breaks a rule, so it belongs to another piece.
- new: =

### T1391
- what: message · STEP_INFO › cmp-full · Title or explanation of a step in the step-by-step view.
- now: Compass side full
- new: 

### T1392
- what: message · STEP_INFO › cmp-full · Title or explanation of a step in the step-by-step view.
- now: This compass already has as many tiles on this side as its number asks for (none, for a 0). This tile is on that side, so it would be one too many: it is walled off.
- new: 

### T1394
- what: message · STEP_INFO › rel-place · Title or explanation of a step in the step-by-step view.
- now: Rectangles on both sides of a size wall
- new: 

### T1395
- what: message · STEP_INFO › rel-place · Title or explanation of a step in the step-by-step view.
- now: This edge is a wall. Every piece is a rectangle, and this wall in the board says how the sizes of the two pieces beside it compare. The solver tried every pair of rectangles that could stand on its two sides, each with a size that fits it and each leaving room across its other size walls for pieces that fit them too. In every pair that works, this edge is on the edge of a rectangle.
- new: 

### T1396
- what: message · STEP_INFO › rel-place · Title or explanation of a step in the step-by-step view.
- now: This edge is a link. Every piece is a rectangle, and this wall in the board says how the sizes of the two pieces beside it compare. The solver tried every pair of rectangles that could stand on its two sides, each with a size that fits it and each leaving room across its other size walls for pieces that fit them too. In every pair that works, this edge is inside a rectangle.
- new: 

### T1398
- what: message · STEP_INFO › rel-shape · Title or explanation of a step in the step-by-step view.
- now: Pieces on both sides of a size wall
- new: 

### T1399
- what: message · STEP_INFO › rel-shape · Title or explanation of a step in the step-by-step view.
- now: This edge is a wall. This wall in the board says how the sizes of the two pieces beside it compare, and few shapes can stand on its two sides. The solver tried every pair of pieces that could stand there, each with a size and a shape that fit it and each leaving room across its other size walls for pieces that fit them too. In every pair that works, this edge is on the edge of a piece.
- new: 

### T1400
- what: message · STEP_INFO › rel-shape · Title or explanation of a step in the step-by-step view.
- now: This edge is a link. This wall in the board says how the sizes of the two pieces beside it compare, and few shapes can stand on its two sides. The solver tried every pair of pieces that could stand there, each with a size and a shape that fit it and each leaving room across its other size walls for pieces that fit them too. In every pair that works, this edge is inside a piece.
- new: 

### T0901
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Two clues, two pieces
- new: =

### T0913
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver tried these two clues in one piece, and the rules could not all be met that way. So they are in different pieces, and are walled off.
- new: The solver tried these two clues in one piece, and the rules could not all be met that way. So they are in different pieces, and are walled off.

### T1175
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Can’t merge
- new: Can’t merge

### T1176
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Those two groups when merged would form a shape we know isn’t allowed. They need to be walled off.
- new: Those two group when merged would form a shape we know isn’t allowed. They need to be walled off

### T1177
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Closed in area
- new: Closed in area

### T1169
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: This area is closed in and known to have exactly as many pieces as we currently have. This means the pieces we currently have are all on their own, with walls between them.
- new: [use T1178]

### T1173
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver reduced the possible size of those two pieces, and none of those match. Since we know they have different size they are different pieces.
- new: The solver reduced the possible size of those two pieces, and none of those match. Since we know they have different size they are different pieces.

### T1168
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Closed in areas
- new: Closed in areas

### T1170
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver knows the minimum and maximum amount of total pieces in this puzzle. This closed in spot must be one piece to satisfy that.
- new: The solver knows the minimum and maximum amount of total pieces in this puzzle. This closed in spot must be one piece to satisfy that

### T0925
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: We have few pieces possible in this puzzle, and with mismatch we can find what are all of the pieces that must be placed in the puzzle.
- new: [use All shapes are taken]

### T0926
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Gemini != delta
- new: Gemini != delta

### T1026
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: If a piece touches both a Gemini and a delta wall, we know the tiles on the other side of those are different pieces. So they must be walled off.
- new: If a piece touches both a Gemini and a delta wall, we know the tiles on the other side of those are different pieces. So they must be walled off.

### T0927
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Where to put this size
- new: Where to put this size

### T0928
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Touching pieces always have different sizes. This piece has a known size, and the solver listed every place it can take where it touches no other piece of that size. They all agree on this edge.
- new: =

### T0930
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver just blindly checked every way to place this piece. Every single one that worked had these edges in common so they must be in a solution.
- new: [use the same way as other tried every placement]

### T0932
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver just blindly tried every way to place this area number. In every possibility this needs to be a wall.
- new: The solver just blindly tried every way to place this area number. In every possibility this needs to be a wall [make one for link]

### T1246
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver just blindly tried every way to place this area number. In every possibility this needs to be a link.
- new: 

### T0933
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Trivial case
- new: Trivial case

### T0934
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: There is only one size possible with size separation, the whole puzzle is the piece.
- new: There is only one size possible with size separation, the whole puzzle is the piece

### T0936
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: There is only one shape possible with mingle shape, the whole puzzle is the piece.
- new: There is only one shape possible with mingle shape, the whole puzzle is the piece

### T0938
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: There is only one size possible with heterogeneous, the whole puzzle is the piece.
- new: There is only one size possible with heterogeneous, the whole puzzle is the piece

### T0939
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Two possible sizes
- new: Two possible sizes

### T0940
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: There are exactly two sizes possible, this forces the result to be a checkerboard pattern. This means any corner must hold 0 2 or 4 walls, and for this corner there is only one choice.
- new: There are exactly two size possible, this forces the result to be a checkerboard pattern. This means any corner must hold 0 2 or 4 walls, and for this corner there is only one choice.

### T0941
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Two shapes possible
- new: Two shapes possible

### T0942
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: There are exactly two shapes possible, this forces the result to be a checkerboard pattern. This means any corner must hold 0 2 or 4 walls, and for this corner there is only one choice.
- new: There are exactly two shape possible, this forces the result to be a checkerboard pattern. This means any corner must hold 0 2 or 4 walls, and for this corner there is only one choice.

### T0945
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Some of these shapes are known to be the same piece and some are known to be different pieces, so these edges must follow.
- new: 

### T1135
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver just blindly checked every way to place this polyomino. Every single one that worked had these edges in common so they must be in a solution.
- new: [same text as tried every shape but adapted with polymino]

### T0947
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver just blindly tried every placement for this group that is in the bank shape. In every one these edges need to be the same.
- new: [same text as tried every shape but adapted with bank shape (use "that is in the bank shape"]

### T0948
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The board has a choke point here, and only one choice for it keeps the remaining area possible with the size of the pieces.
- new: [I think I already wrote this?]

### T0949
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: We already know the match shape. The solver just blindly checked every way to place this piece. Every single one that worked had these edges in common so they must be in a solution.
- new: [I think I already wrote this?]

### T0950
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: This group can only be one shape. The solver just blindly checked every way to place this piece. Every single one that worked had these edges in common so they must be in a solution.
- new: [I think I already wrote this?]

### T0954
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: The solver just blindly tried every way to place this piece. In all of them these edges are the same.
- new: [same as tried every placement compass?]

### T0955
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Same shape means same size
- new: Same shape means same size

### T0957
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Since Match forces each shape to be the same, that means each size is the same. Only some of those work with the whole board, and joining those would force it to break, so it’s a wall
- new: Since Match forces each shape to be the same, that means each size is the same. Only some of those work with the whole board, and joining those would force it to break, so it’s a wall

### T0960
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Only some piece sizes can still cover the whole board. These two groups can’t merge otherwise they would have a size that isn’t allowed.
- new: [I already wrote someone similar]

### T1027
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Can’t join
- new: Can’t join

### T1028
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Joined, these two groups would hold a shape of the Omits, so there is a wall between them.
- new: =

### T1029
- what: message · Built by the page while it runs, so it only shows in some situations.
- now: Sizes allowed
- new: Sizes allowed

### T1126
- what: message · STEP_WHY_EXTRA › size · Built by the page while it runs, so it only shows in some situations.
- now: a piece would get a size the size rules do not allow
- new: =

### T1127
- what: message · STEP_WHY_EXTRA › wall-inside · Built by the page while it runs, so it only shows in some situations.
- now: a wall would lie inside one piece
- new: =

### T0737
- what: message · STEP_WHY_EXTRA › forbidden · Built by the page while it runs, so it only shows in some situations.
- now: two tiles that cannot share a piece would be joined
- new: =

### T1128
- what: message · STEP_WHY_EXTRA › no-exit · Built by the page while it runs, so it only shows in some situations.
- now: a group that still has to grow would have no way out
- new: =

### T1129
- what: message · STEP_WHY_EXTRA › reach · Built by the page while it runs, so it only shows in some situations.
- now: a group could not reach enough tiles to be big enough
- new: a group could not reach enough tiles to be big enough

### T1131
- what: message · STEP_WHY_EXTRA › compass · Built by the page while it runs, so it only shows in some situations.
- now: a compass piece could not get all its numbers
- new: =

### T0738
- what: message · out › title · Built by the page while it runs, so it only shows in some situations.
- now: {1} (part {2} / {3})
- new: {1} (part {2} / {3}

### T0739
- what: message · stepTexts · Built by the page while it runs, so it only shows in some situations.
- now: Same thing as before
- new: Same thing as before

### T0740
- what: message · stepTexts · Built by the page while it runs, so it only shows in some situations.
- now: We use the exact same logic here.
- new: We use the exact same logic here

### T0742
- what: message · stepTextsBase › kicker · Built by the page while it runs, so it only shows in some situations.
- now: Start
- new: =

### T0743
- what: message · stepTextsBase › title · Built by the page while it runs, so it only shows in some situations.
- now: The puzzle as given
- new: =

### T0744
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: Go step by step to see what the solver proves one deduction at a time. Everything proven holds in every tiling.
- new: Go step by step to see what the solver proves one deduction at a time. Everything proven holds in every tiling.

### T0745
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: Sadly this puzzle stumped the solver so everything is done by an exhaustive search. Or it’s small enough it assumed it would be the fastest.
- new: Sadly this puzzle stumped the solver so everything is done by an exhaustive search. Or it’s small enough it assumed it would be the fastest

### T0748
- what: message · meta · Built by the page while it runs, so it only shows in some situations.
- now: already same piece
- new: already same piece

### T0883
- what: message · what · Built by the page while it runs, so it only shows in some situations.
- now: one symbol
- new: =

### T0884
- what: message · what · Built by the page while it runs, so it only shows in some situations.
- now: one rose of each type
- new: =

### T0885
- what: message · what · Built by the page while it runs, so it only shows in some situations.
- now: one of the area numbers
- new: =

### T0751
- what: message · stepTextsBase › kicker · Built by the page while it runs, so it only shows in some situations.
- now: Rule
- new: =

### T0756
- what: message · stepTextsBase › title · Built by the page while it runs, so it only shows in some situations.
- now: Far link
- new: Far link

### T0887
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: Every piece holds exactly {1}. Even if they don’t touch yet, those tiles are the same piece, so they will be marked with the same color.
- new: Every piece holds exactly {1}. Even if they don’t touch yet, those tile are the same piece, so they will be marked with the same color

### T1226
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: Those two area numbers even if far away must be together, otherwise they would not have enough space for them in this closed space. We’ll mark them with the same color.
- new: Those two area numbers even if far away must be together, otherwise they would not have enough space for them in this closed space. We’ll mark them with the same color

### T1294
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: these tiles are
- new: 

### T1295
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: this tile is
- new: 

### T1296
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: There are only two pieces, and the inequality walls say which one is bigger: every tile on the bigger side of an inequality is in the bigger piece, every tile on the smaller side is in the smaller one. So {1} in the same piece.
- new: 

### T1288
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: these tiles belong
- new: 

### T1289
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: this tile belongs
- new: 

### T1290
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: Two tiles known to be in different pieces can’t both be in this piece, so one tile of every such pair is outside it. This piece needs so much of the board that the tiles left outside are only just enough for that, so {1} to the piece as well.
- new: 

### T1306
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: There are multiple types of roses here, and we tried every grouping. In all of those, these roses are in the same piece, even if they don’t touch yet. We’ll mark them with the same color.
- new: 

### T0752
- what: message · stepTextsBase › title · Built by the page while it runs, so it only shows in some situations.
- now: The only path
- new: The only path

### T0753
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: they belong
- new: =

### T0754
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: it belongs
- new: =

### T0755
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: Tiles of one piece that do not touch still have to connect at the end of the day. And every way to link them goes through those tiles, so {1} to that piece as well.
- new: Tiles of one piece that do not touch still have to connect at the end of the day. And every way to link them goes through those tiles, so {2} to that piece as well.

### T0757
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: Even if far away, those two tiles must be the same piece, we’ll mark them the same color.
- new: Even if far away, those two tiles must be the same piece, we’ll mark them the same color

### T0759
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: The solver tried to make those two tiles different pieces and it breaks some rules on the way. They have to be the same piece and so will be the same color.
- new: The solver tried to make those two tiles different pieces and it breaks some rules on the way. They have to be the same piece and so will be the same color.

### T0905
- what: message · title · Built by the page while it runs, so it only shows in some situations.
- now: These tiles are linked
- new: These tiles are linked

### T0906
- what: message · title · Built by the page while it runs, so it only shows in some situations.
- now: These tiles aren’t linked
- new: These tiles aren’t linked

### T0762
- what: message · concl · Built by the page while it runs, so it only shows in some situations.
- now: There is a link at this edge.
- new: There is a link at this edge.

### T0763
- what: message · concl · Built by the page while it runs, so it only shows in some situations.
- now: There is a wall at this edge.
- new: There is a wall at this edge.

### T1132
- what: message · other · Built by the page while it runs, so it only shows in some situations.
- now: a wall there
- new: =

### T0907
- what: message · other · Built by the page while it runs, so it only shows in some situations.
- now: a link there
- new: a link there

### T0758
- what: message · stepTextsBase › kicker · Built by the page while it runs, so it only shows in some situations.
- now: Checked by contradiction of the other way
- new: checked by contradiction of the other way

### T0765
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: it broke by contradiction from other rules
- new: it broke by contradiction from other rules

### T0766
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: {1} The solver tried {2} instead and found that {3}.
- new: =

### T0767
- what: message · stepTextsBase › kicker · Built by the page while it runs, so it only shows in some situations.
- now: Checked by search
- new: =

### T0768
- what: message · stepTextsBase › text · Built by the page while it runs, so it only shows in some situations.
- now: {1} The solver tried every way to go on with {2} instead, and none of them works out. This is a brute-force check, not pretty, but it works.
- new: {1} The solver tried every way to go on with {2} instead, and none of them works out. This is a brute-force check, not pretty, but it works.

### T0769
- what: message · stepTextsBase · Built by the page while it runs, so it only shows in some situations.
- now: These tiles are linked, otherwise it would break a rule ({1}).
- new: These tiles are linked, otherwise it would break a rule ({1})

### T0770
- what: message · stepTextsBase · Built by the page while it runs, so it only shows in some situations.
- now: These tiles are linked.
- new: These tiles are linked

### T0908
- what: message · stepTextsBase · Built by the page while it runs, so it only shows in some situations.
- now: These tiles are walled off, otherwise it would break a rule ({1}).
- new: These tiles are walled off, otherwise it would break a rule ({1})

### T0771
- what: message · stepTextsBase · Built by the page while it runs, so it only shows in some situations.
- now: This also works with the rules already used before.
- new: This also work with the rules already used before.

### T0915
- what: message · res · Built by the page while it runs, so it only shows in some situations.
- now: open edge
- new: =

### T0916
- what: message · res · Built by the page while it runs, so it only shows in some situations.
- now: open edges
- new: =

### T0917
- what: message · res · Built by the page while it runs, so it only shows in some situations.
- now: This decides the outlined edges: {1} and {2}.
- new: =

### T0918
- what: message · res · Built by the page while it runs, so it only shows in some situations.
- now: So the outlined edge is a wall.
- new: =

### T0919
- what: message · res · Built by the page while it runs, so it only shows in some situations.
- now: So the {1} outlined edges are walls.
- new: =

### T0920
- what: message · res · Built by the page while it runs, so it only shows in some situations.
- now: So the outlined edge is a link.
- new: So the outlined edge is a link.

### T0921
- what: message · res · Built by the page while it runs, so it only shows in some situations.
- now: So the {1} outlined edges are links.
- new: So the {1} outlined edges are links.

### T0772
- what: message · stepTextsBase › kicker · Built by the page while it runs, so it only shows in some situations.
- now: Follows from the proof above
- new: =

### T0773
- what: message · makeFinalStep › kicker · Built by the page while it runs, so it only shows in some situations.
- now: Solved
- new: =

### T0774
- what: message · makeFinalStep › title · Built by the page while it runs, so it only shows in some situations.
- now: Every edge is decided
- new: =

### T0775
- what: message · makeFinalStep › text · Built by the page while it runs, so it only shows in some situations.
- now: The rules above settled every edge, and the exact solver confirmed that this puzzle is indeed unique !
- new: The rules above settled every edge, and the exact solver confirmed that this puzzle is indeed unique !

### T0776
- what: message · makeFinalStep › kicker · Built by the page while it runs, so it only shows in some situations.
- now: Exhaustive search
- new: =

### T0777
- what: message · makeFinalStep › title · Built by the page while it runs, so it only shows in some situations.
- now: The rest is found by search
- new: =

### T0778
- what: message · makeFinalStep › text · Built by the page while it runs, so it only shows in some situations.
- now: The rules before settled {1} out of {2} edges. The solver was stopped before it could decide the other {3} one by one, so they come from its exhaustive search, drawn in purple.
- was: The rules above settle {1} of {2} edges. For the other {3} the solver switched to an exhaustive search of the remaining possibilities, and exactly one tiling survives (shown). Edges found by search are drawn in purple.
- new: The rules before settled {1} out of {2} edges. For the other {3} the solver switched to an exhaustive search, drawn in purple. If you think it didn’t need it you can untick the checkmark next to the find uniqueness button that forces the solver to not go exhaustive unless it has to.

### T0779
- what: message · makeFinalStep › kicker · Built by the page while it runs, so it only shows in some situations.
- now: Not unique
- new: =

### T0780
- what: message · makeFinalStep › title · Built by the page while it runs, so it only shows in some situations.
- now: More than one tiling remains
- new: =

### T0781
- what: message · makeFinalStep › text · Built by the page while it runs, so it only shows in some situations.
- now: at least
- new: =

### T0782
- what: message · makeFinalStep › text · Built by the page while it runs, so it only shows in some situations.
- now: Everything above holds in every tiling. For the other {1} of {2} edges the rules could not decide and the solver found {3}two different tilings. Edges found by search are drawn in purple.
- new: Everything above holds in every tiling. For the other {1} of {2} edges the rules could not decide and the solver found {3} two different tilings. Edges found by search are drawn in purple.

### T0784
- what: message · view › label · Built by the page while it runs, so it only shows in some situations.
- now: Step {1} out of {2}
- new: Step {1} out of {2}

### T0785
- what: message · renderStepsView · Built by the page while it runs, so it only shows in some situations.
- now: Final tiling{1}
- new: =

### T0786
- what: message · renderStepsView · Built by the page while it runs, so it only shows in some situations.
- now: Start, {1} step{2}
- new: Start, {1} step{2}

### T0787
- what: message · renderStepsView · Built by the page while it runs, so it only shows in some situations.
- now: Result, step {1} of {2}
- new: Result, step {1} of {2}

### T0788
- what: message · renderStepsView · Built by the page while it runs, so it only shows in some situations.
- now: Tiling A
- new: =

### T0789
- what: message · renderStepsView · Built by the page while it runs, so it only shows in some situations.
- now: Tiling B
- new: =

### T0790
- what: message · replayDeductionTrace · Built by the page while it runs, so it only shows in some situations.
- now: Replaying the solver’s reasoning…
- new: =

### T0791
- what: message · replayDeductionTrace · Built by the page while it runs, so it only shows in some situations.
- now: Replaying the solver’s reasoning… {1} of {2} edges decided
- new: =

### T0792
- what: message · replayDeductionTrace · Built by the page while it runs, so it only shows in some situations.
- now: Cancelled.
- new: =

### T0793
- what: message · replayDeductionTrace · Built by the page while it runs, so it only shows in some situations.
- now: The replay stopped early: {1}
- new: =
