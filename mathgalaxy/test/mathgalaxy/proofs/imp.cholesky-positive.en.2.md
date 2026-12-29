# imp.cholesky-positive · implication · draft translation

If such $L$ exists, then $L^{\dagger}$ is upper triangular with nonzero diagonal entries. For any right-hand side, back substitution from the last row gives a unique solution, so it is invertible; positive definiteness follows from the factorization characterization. Conversely, in order one take the positive square root. For higher-order matrices write
$$A=\begin{pmatrix}a&b^{\dagger}\\ b&C\end{pmatrix}.$$
Substituting the first coordinate vector shows $a>0$. For nonzero $y$, substitute $(-b^{\dagger}y/a,y)$ into $x^{\dagger}Ax$ to obtain $y^{\dagger}(C-bb^{\dagger}/a)y>0$. By induction write $C-bb^{\dagger}/a=MM^{\dagger}$. Then
$$L=\begin{pmatrix}\sqrt a&0\\b/\sqrt a&M\end{pmatrix}$$
satisfies the requirements

> continued in proofs/imp.cholesky-positive.en.3.md
