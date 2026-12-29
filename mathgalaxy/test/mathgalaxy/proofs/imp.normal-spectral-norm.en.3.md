# imp.normal-spectral-norm · implication · draft translation

For a counterexample, take $J=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $A=\operatorname{diag}(2,J)$. Since $J^2=0$, the second block has only the eigenvalue zero, while the eigenvalue of the first block is $2$, so the spectral radius is $2$. On the other hand, $A^{\dagger}A=\operatorname{diag}(4,0,1)$, $AA^{\dagger}=\operatorname{diag}(4,1,0)$, so the spectral norm is also $2$, although the matrix is not normal.

[Chinese original](./imp.normal-spectral-norm.md)
