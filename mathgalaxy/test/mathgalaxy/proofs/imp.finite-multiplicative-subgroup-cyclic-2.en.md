# imp.finite-multiplicative-subgroup-cyclic-2 · implication (derived) · draft translation

prop.finite-abelian-cyclic-factors + prop.root-bound ⇒ thm.finite-multiplicative-subgroup-cyclic

Additional proof: control the exponent using the finite abelian group decomposition

Multiplication is commutative, so $G$ is a finite abelian group. Its cyclic decomposition gives
$$G\cong\prod_{j=1}^r\mathbb Z/d_j\mathbb Z,\qquad 1<d_1\mid\cdots\mid d_r.$$
If $r=0$, then $G$ is trivial. Otherwise, every element satisfies $g^{d_r}=1$. By the polynomial root bound, the nonzero polynomial $X^{d_r}-1$ over the field has at most $d_r$ roots, so $\prod_j d_j=|G|\le d_r$. This forces $r=1$, and hence $G$ is cyclic. ∎

[Chinese original](./imp.finite-multiplicative-subgroup-cyclic-2.md)
