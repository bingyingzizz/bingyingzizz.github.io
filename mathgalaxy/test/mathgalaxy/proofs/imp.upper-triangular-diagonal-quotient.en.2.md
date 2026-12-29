# imp.upper-triangular-diagonal-quotient · implication · draft translation

By the invertibility criterion for square matrices, $A$ is invertible if and only if $Ax=b$ has a unique solution for each right-hand side. If an upper triangular matrix $A$ has a zero diagonal entry, take the largest such index $j$. If $Ax=e_j$, back substitution starting from the last row first gives $x_k=0$ for every $k>j$, and row $j$ then gives $0=1$, a contradiction. If every diagonal entry is nonzero, back substitution gives a unique solution for every right-hand side. For the right-hand side $e_j$, we have $x_k=0$ for $k>j$. Since this solution is precisely column $j$ of the inverse matrix, the inverse matrix is also upper triangular.

> continued in proofs/imp.upper-triangular-diagonal-quotient.en.3.md
