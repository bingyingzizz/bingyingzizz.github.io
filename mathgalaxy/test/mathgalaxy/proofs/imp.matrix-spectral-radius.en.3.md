# imp.matrix-spectral-radius · implication · draft translation

**Upper bound.** Fix $\varepsilon>0$. By Schur triangularization, $U^{\dagger}AU=T$ is upper triangular with the eigenvalues on the diagonal. Set $D=\operatorname{diag}(1,t,\ldots,t^{n-1})$ and $t>0$. The matrix $D^{-1}TD$ has entry $(i,j)$ equal to $t^{j-i}T_{ij}$. The diagonal entries remain unchanged, while every strictly upper triangular entry tends to zero as $t\downarrow0$. There are finitely many rows, so we can fix $t$ such that the sum of absolute values of off-diagonal entries of every row is less than $\varepsilon$.

> continued in proofs/imp.matrix-spectral-radius.en.4.md
