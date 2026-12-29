# imp.pid-torsionfree-flat · implication · draft translation

Suppose $a\ne0$. The ring $R$ has no zero divisors, so $R\to(a)$, $c\mapsto ca$ is a module isomorphism. Tensor it with $M$ and use the unit isomorphism $R\otimes_R M\cong M$ from `prop.tensor-unit` to get the isomorphism
$$\theta:M\longrightarrow(a)\otimes_R M,\qquad m\longmapsto a\otimes m.$$
The composite of $\theta$ with multiplication is $m\mapsto am$. Since $M$ is torsion-free this composite is injective. As $\theta$ is an isomorphism, the multiplication map $(a)\otimes_R M\to M$ is injective. Hence $M$ is flat.

When $R=\mathbb Z$, torsion elements are exactly elements of finite order, giving the assertion for abelian groups.

> continued in proofs/imp.pid-torsionfree-flat.en.3.md
