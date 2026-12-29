# imp.presheaf-representable-acyclic · implication · draft translation

By `thm.topos-abelian-grothendieck` and `prop.grothendieck-enough-injectives` choose an injective resolution $0\to M\to I^0\to I^1\to\cdots$. It remains exact after evaluating at $X$, so by `def.sheaf-cohomology` we get $H^n(h_X,M)=H^n(I^\bullet(X))=0$ for $n>0$.

**Ext expression for the same exactness.** By `prop.cohomology-as-ext` the left side is $\operatorname{Ext}^n(\mathbb Z[h_X],M)$. Since Hom out of $\mathbb Z[h_X]$ is precisely evaluation, `prop.presheaf-free-projective` expresses this exactness as projectivity of the source, and vanishing in positive degrees is an instance of `prop.ext-projective-vanishes`.

[Chinese original](./imp.presheaf-representable-acyclic.md)
