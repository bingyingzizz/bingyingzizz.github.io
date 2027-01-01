# column space of a matrix　`def.column-space`
English entry · root `../`
[in graph](../#n=def.column-space)　·　[Chinese page (authoritative)](./def.column-space.md)

The column space is a special case of `def.image-vs`: for a coordinate vector $x=(x_1,\ldots,x_n)$, we have $T_A(x)=Ax=\sum_{j=1}^{n}x_jc_j$. Every such value belongs to the span of the columns, and every linear combination of the columns is obtained from its coefficient vector, so $\operatorname{im}T_A=\operatorname{Col}(A)$. If $n=0$, the empty sum is zero, and both the image and the span of the empty column family are the zero subspace.

## Incoming relations and proofs

- [dep.vector-space-dimension-for-column-space](../proofs/dep.vector-space-dimension-for-column-space.en.md) · definition (draft)

> continued in nodes/def.column-space.en.4.md
