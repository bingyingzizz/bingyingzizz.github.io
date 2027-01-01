# imp.det-unit-invertible · implication · draft translation

Assume now $n\ge1$. If $A$ has a two-sided inverse $B$, determinant multiplicativity over a commutative ring in `thm.det-multiplicative` gives
$$1=\det I_n=\det(AB)=\det A\,\det B,$$
so $\det A$ is a unit. Conversely, if $\det A$ is a unit, by `prop.adjugate-identity`,
$$A\operatorname{adj}(A)=\operatorname{adj}(A)A=(\det A)I_n.$$
Hence $B=(\det A)^{-1}\operatorname{adj}(A)$ satisfies $AB=BA=I_n$ and $A$ is invertible. Commutativity ensures that ring scalars can be moved within these matrix products.

> continued in proofs/imp.det-unit-invertible.en.3.md
