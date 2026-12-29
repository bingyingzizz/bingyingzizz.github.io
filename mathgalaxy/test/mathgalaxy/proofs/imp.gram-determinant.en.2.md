# imp.gram-determinant · implication · draft translation

If $\sum_j c_jv_j=0$ and $c\ne0$, taking the inner product with each $v_i$ gives $Gc=0$. The columns are dependent, so the criterion for a nonzero determinant shows that the determinant is zero.
If the vectors are linearly independent, apply Gram–Schmidt orthogonalization. Denote the resulting orthonormal basis by $e_j=w_j/\|w_j\|$. In the span of the vectors, each $v_j$ is the sum of its components in the first $j-1$ directions and $w_j$, so the coordinate matrix $R$ is upper triangular and has diagonal entries $\|w_j\|>0$. By the Gram matrix change-of-basis formula, $G=R^{\dagger}R$. Using multiplicativity of determinants and expanding each triangular matrix repeatedly by Laplace expansion along the first row or co

> continued in proofs/imp.gram-determinant.en.3.md
