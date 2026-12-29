# imp.lu-decomposition-proof · implication · draft translation

**Uniqueness after fixing the row permutation.** Suppose $B=PA=LU$. Since $B$ is invertible, every diagonal entry of $U$ is nonzero; otherwise, successive expansions of the determinant of $L$ along the first row and of $U$ along the first column, followed by multiplicativity of determinants, would yield $\det B=0$. Compare the product row by row, using the zero entries of the triangular matrices and the unit diagonal condition. Suppose $U$ has its first $i-1$ rows determined. In the order $j=1,\ldots,i-1$, the identity
$$l_{ij}=\frac{b_{ij}-\sum_{k<j}l_{ik}u_{kj}}{u_{jj}}$$
determines the entries of $L$ in row $i$ to the left of the main diagonal. Next, by $l_{ii}=1$, obtain


> continued in proofs/imp.lu-decomposition-proof.en.7.md
