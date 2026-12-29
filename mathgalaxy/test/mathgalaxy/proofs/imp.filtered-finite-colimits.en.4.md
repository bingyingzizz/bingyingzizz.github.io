# imp.filtered-finite-colimits · implication · draft translation

**Arbitrary small colimits.** Let $D : I \to \mathcal{C}$ be a small diagram. The objects and morphisms of $I$ each form a small set, so by the preceding step both coproducts
$$\Sigma=\coprod_{i\in I}D(i),\qquad \Sigma'=\coprod_{u:i\to j}D(i)$$
exist. Define $\varphi,\psi:\Sigma'\to\Sigma$ on the summand $u:i\to j$ to be $\iota_i$ and $\iota_jD(u)$ respectively. A coequalizer is a finite colimit, so the coequalizer of $\varphi,\psi$ exists. By the dual part of `prop.limit-construction`, this is the colimit of $D$. ∎

[Chinese original](./imp.filtered-finite-colimits.md)
