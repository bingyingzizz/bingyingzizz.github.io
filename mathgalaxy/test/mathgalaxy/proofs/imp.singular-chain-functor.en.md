# imp.singular-chain-functor · implication · draft translation

def.singular-homology + def.standard-simplex ⇒ prop.singular-chain-functor

Compare the two orders of deleting faces, then postcompose singular simplices

In the vertex order of `def.standard-simplex`, omit both vertices $i<j$. If $i$ is omitted first, the original $j$ becomes $j-1$. Both composite face inclusions are the affine map embedding the remaining vertices in their original order. When applying the boundary twice as defined in `def.singular-homology` they give identical terms upon composition with $\sigma$, with coefficients $(-1)^{i+j-1}$ and $(-1)^{i+j}$ respectively. Cancellation in pairs gives zero; use $\partial_0=0$ in low degrees.

> continued in proofs/imp.singular-chain-functor.en.2.md
