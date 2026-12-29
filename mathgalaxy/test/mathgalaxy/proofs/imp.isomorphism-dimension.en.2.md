# imp.isomorphism-dimension · implication · draft translation

Suppose $T:V\to W$ is a linear isomorphism, and choose a basis of $V$, denoted by $B$. By `prop.linear-inverse`, the map $T^{-1}$ is also linear. By surjectivity, every $w\in W$ has a preimage $T^{-1}(w)$, which we can expand in $B$. Applying $T$ shows that $T(B)$ spans $W$. Given a finite linear relation among the images of the basis vectors, apply the linear inverse to obtain a relation with the same coefficients among the original basis vectors. All the coefficients must therefore vanish. Injectivity also ensures that distinct basis vectors have distinct images. Thus $T(B)$ is a basis of the same cardinality as $B$. It follows that the dimensions are equal (see `thm.dimension`).

> continued in proofs/imp.isomorphism-dimension.en.3.md
