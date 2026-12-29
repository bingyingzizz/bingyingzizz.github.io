# imp.lu-decomposition-proof · implication · draft translation

Subtract from row $i+1$ a multiple $c_i/a$ of the first row. This gives an upper block triangular matrix with zeros below the first entry of the first column and lower-right block $S$. These elementary row operations are all row additions. By invariance under transposition, alternating multilinearity in columns applies to rows as well, so these operations preserve determinants. On expanding linearly in the changed row, the extra term has two identical rows. By `prop.det-invertible` and expansion along the first column using `prop.det-laplace`, we obtain $\det(P_0A)=a\det S\ne0$. Without row interchanges, applying the same operations to the leading submatrices of each order gives $\Delta_{k+1}(A)=a\Delta_k(S)$,

> continued in proofs/imp.lu-decomposition-proof.en.4.md
