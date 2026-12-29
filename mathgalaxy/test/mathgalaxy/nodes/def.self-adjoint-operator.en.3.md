# Self-adjoint operator　`def.self-adjoint-operator`
English entry · root `../`
[in graph](../#n=def.self-adjoint-operator)　·　[Chinese page (authoritative)](./def.self-adjoint-operator.md)

## Notes · **draft**
Self-adjointness depends on the chosen inner product. For example, on $\mathbb R^2$ the operator $T(x_1,x_2)=(x_2,x_1)$ is self-adjoint with respect to the standard inner product. With the inner product $\langle x,y\rangle'=x_1y_1+2x_2y_2$ instead, choose $x=(1,0)$ and $y=(0,1)$; then $\langle Tx,y\rangle'=2$ but $\langle x,Ty\rangle'=1$.

In finite dimensions, the matrix of a self-adjoint operator in an orthonormal basis is real symmetric or Hermitian. See `thm.spectral-theorem` for diagonalization in the real case and `cor.spectral-normal` for the complex case.

> continued in nodes/def.self-adjoint-operator.en.4.md
