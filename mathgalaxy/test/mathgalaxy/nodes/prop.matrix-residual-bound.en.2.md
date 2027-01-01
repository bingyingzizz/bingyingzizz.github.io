# Relative error bound for linear systems　`prop.matrix-residual-bound`
English entry · root `../`
[in graph](../#n=prop.matrix-residual-bound)　·　[Chinese page (authoritative)](./prop.matrix-residual-bound.md)

## Statement · **reviewed**
Let $A$ be an invertible real or complex square matrix, with $Ax=b\ne0$. Fix a vector norm and use its corresponding induced matrix norm. Write the matrix condition number as $\kappa(A)$. For an approximate solution $y$, denote the exact residual by $r=b-Ay$. Then
$$\frac{\|x-y\|}{\|x\|}\le\kappa(A)\frac{\|r\|}{\|b\|}.$$
If the computed residual $\widehat r$ satisfies $\|\widehat r-r\|\le\eta$, the right-hand side may be replaced by $\kappa(A)(\|\widehat r\|+\eta)/\|b\|$.

> continued in nodes/prop.matrix-residual-bound.en.3.md
