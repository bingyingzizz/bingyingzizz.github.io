# imp.spectral-matrix · implication · reviewed translation

For $T$ compare entry $(1,1)$: $(T^{\dagger}T)_{11} = \sum_{j}|t_{j1}|^{2} = |t_{11}|^{2}$ (the first column has only $t_{11}$), and $(TT^{\dagger})_{11} = \sum_{j}|t_{1j}|^{2}$. Equality yields $t_{12} = \cdots = t_{1n} = 0$. Thus $T = \operatorname{diag}(t_{11}, T_{1})$; $T_{1}$ remains upper triangular and normal. Repeat the argument on $T_{1}$; by induction $T$ is diagonal. Hence $A = UTU^{\dagger}$ is unitarily diagonalizable. If $T$ has $i$-th diagonal entry $\lambda_i$ and $U$ has $i$-th column $u_i$, then expanding this product by columns gives $A=\sum_i\lambda_i u_i u_i^{\dagger}$.

[Chinese original](./imp.spectral-matrix.md)
