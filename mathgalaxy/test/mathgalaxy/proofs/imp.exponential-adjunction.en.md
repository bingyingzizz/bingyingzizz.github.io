# imp.exponential-adjunction · implication · draft translation

def.power-object + def.adjoint ⇒ prop.exponential-adjunction

Obtain the transpose of evaluation and establish its naturality

For $u:Y\to Y'$, transpose $u\circ\operatorname{ev}_Y$ to $u^X:Y^X\to(Y')^X$, that is, $\operatorname{ev}_{Y'}(u^X\times1)=u\operatorname{ev}_Y$. Substituting identity and composite morphisms, uniqueness of transposition gives $(1_Y)^X=1_{Y^X}$ and $(vu)^X=v^Xu^X$ respectively. The stated bijection sends $f$ to its transpose $\tilde f$, and the inverse sends $h$ to $\operatorname{ev}_Y(h\times1)$. For $a:Z'\to Z$, the evaluation formula shows that the transpose of $uf(a\times1)$ is precisely $u^X\tilde f a$, so the bijection is natural in both variables.

[Chinese original](./imp.exponential-adjunction.md)
