# imp.monotone-generated-criterion · implication · draft translation

thm.ring-monotone-sigma + prop.set-class-properties + prop.generated-classes-minimal + def.monotone-class ⇒ thm.monotone-class

Extending closure under unions by fixing each argument in turn

Write $\mathfrak m=\mathfrak m(\mathcal E)$. By `prop.set-class-properties`, a $\sigma$-algebra is a $\sigma$-ring, and by `thm.ring-monotone-sigma` it is a monotone class. Thus $\mathcal M(\mathcal E)$ is a monotone class containing $\mathcal E$, so minimality gives $\mathfrak m\subseteq\mathcal M(\mathcal E)$.

**Necessity.** If they are equal, then $\mathfrak m$ is a $\sigma$-algebra containing $\mathcal E$ and is closed under complements and binary unions, so both conditions on the right hold.

> continued in proofs/imp.monotone-generated-criterion.en.2.md
