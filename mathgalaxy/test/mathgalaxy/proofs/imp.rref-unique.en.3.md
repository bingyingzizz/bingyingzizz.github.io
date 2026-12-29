# imp.rref-unique · implication · draft translation

By the action of elementary matrices, every step is left multiplication by an invertible matrix, so all linear relations among columns are preserved. Specifically, write $R=PA$. For every coefficient column $x$, $Rx=0\iff Ax=0$, because $P$ is invertible. The column space itself can nevertheless change: for example, interchanging two rows of the single-column matrix $(1,0)^{\mathsf T}$ changes its column space from the first coordinate axis to the second. In $R$, column $j$ is a pivot column if and only if it does not lie in the span of the first $j-1$ columns: pivot column number $i$ is the unit vector $e_i$, and all previous columns vanish in row $i$ and below. In a nonpivot column, only rows whose pivots have already occurred can be nonze

> continued in proofs/imp.rref-unique.en.4.md
