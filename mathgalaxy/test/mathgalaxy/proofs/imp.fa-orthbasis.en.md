# imp.fa-orthbasis · implication · draft translation

thm.projection-subspace + lem.zorn + def.orthonormal-family + def.orthonormal-set ⇒ thm.orthonormal-basis-exists

Use Zorn's lemma to choose a maximal orthonormal set, then examine its orthogonal complement

Let $\mathcal S$ be the family of all orthonormal sets in $H$, ordered by inclusion. The empty set belongs to $\mathcal S$.

If $\mathcal{T}\subseteq\mathcal S$ is a chain, set $A := \bigcup_{B \in \mathcal{T}} B$: each vector in $A$ belongs to some orthonormal set, so its norm is one. For any two distinct $x,y\in A$, the total ordering implies that both belong to a single set of the chain, so they are orthogonal.

Thus $A \in \mathcal{S}$ and it is an upper bound.
Zorn's lemma yields a maximal element $M$.

> continued in proofs/imp.fa-orthbasis.en.2.md
