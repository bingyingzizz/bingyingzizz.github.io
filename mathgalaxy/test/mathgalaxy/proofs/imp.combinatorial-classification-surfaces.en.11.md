# imp.combinatorial-classification-surfaces · implication · reviewed translation

**3. Extracting square blocks.** If the word not yet processed contains a same-direction pair, write it as $X a Y a Z$ and use the formula above to extract $aa$. Square blocks already processed can be placed at the very front of $X$, so they remain unchanged. Each time, the length of the unprocessed word decreases by two. Since flipping $Y$ may change the directions of other pairs, the remaining word is rechecked at every step. At termination one obtains a string of square blocks followed by a remaining word that is either empty or has every pair oppositely directed. If there was a same-direction pair at the start, there is now at least one square block.

> continued in proofs/imp.combinatorial-classification-surfaces.en.12.md
