# imp.simply-connected-basepoint · implication · reviewed translation

prop.pi1-basepoint ⇒ prop.simply-connected-basepoint

Change-of-basepoint isomorphisms $\implies$ simple connectivity is independent of the basepoint

Suppose $X$ is nonempty and path connected. For (ii) $\implies$ (i), choose any point.

For (i) $\implies$ (ii), given $x_{0}$ and any $x$, path connectedness gives a path from $x_{0}$ to $x$, say $\lambda$. By `prop.pi1-basepoint` the assignment $[\alpha] \mapsto [\overline{\lambda} \ast \alpha \ast \lambda]$ gives an isomorphism $\pi_{1}(X, x_{0}) \to \pi_{1}(X, x)$. It is bijective and preserves the identity, sending $1$ to $1$. Thus $\pi_{1}(X, x) = 1$. ∎

> continued in proofs/imp.simply-connected-basepoint.en.2.md
