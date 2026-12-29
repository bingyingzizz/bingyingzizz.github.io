# Relative error bound for linear systems　`prop.matrix-residual-bound`
English entry · root `../`
[in graph](../#n=prop.matrix-residual-bound)　·　[Chinese page (authoritative)](./prop.matrix-residual-bound.md)

The computation of a residual can itself incur rounding errors. Take $A=\left(\begin{smallmatrix}1&2^{-54}\\0&1\end{smallmatrix}\right)$ and $y=b=(1,1)^{\mathsf T}$. If the components of $Ay$ are first rounded to nearest in binary double precision and then subtracted, $1+2^{-54}$ rounds to $1$, giving the computed residual $\widehat r=0$, even though $r=(-2^{-54},0)^{\mathsf T}$.

## Incoming relations and proofs

- [dep.numeric20-16-matrix-residual-bound-matrix-condition-number](../proofs/dep.numeric20-16-matrix-residual-bound-matrix-condition-number.en.md) · definition (draft)

> continued in nodes/prop.matrix-residual-bound.en.5.md
