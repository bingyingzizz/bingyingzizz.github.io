# imp.yoneda-criterion · implication · draft translation

Fix such a pair $\alpha$ and $s$. By `def.representable`, universality of $(X, s)$ means that for each $Y$ and each $t \in F(Y)$, there is exactly one $f : X \to Y$ satisfying $F(f)(s) = t$. By the component formula this says precisely that each $\alpha_{Y}$ is a bijection. By `prop.natural-iso-pointwise` this is equivalent to $\alpha$ being a natural isomorphism.

Thus the correspondence restricts to a bijection between universal elements $s \in F(X)$ and natural isomorphisms $h^{X} \implies F$. In particular, a universal $s$ exists if and only if $h^{X} \cong F$. ∎

**To prove that a functor is representable, it suffices to find a universal element.** The isomorphism then follows automatically.

[Chinese original](./imp.yoneda-criterion.md)
