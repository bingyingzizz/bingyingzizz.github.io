# imp.combinatorial-classification-surfaces · implication · draft translation

**3. Extract square blocks.** If an unprocessed word contains a same-direction pair, write it as $X a Y a Z$ and use the above rule to extract $aa$. The already processed square blocks can be placed at the beginning of $X$, so they remain unchanged. Each step reduces the length of the unprocessed word by two. Reversing $Y$ may change the directions of other pairs, so recheck the remaining word at each step. At termination, there is a sequence of square blocks followed by either an empty word or a word consisting entirely of oppositely directed pairs. If there was initially a same-direction pair, there is now at least one square block.

> continued in proofs/imp.combinatorial-classification-surfaces.en.12.md
