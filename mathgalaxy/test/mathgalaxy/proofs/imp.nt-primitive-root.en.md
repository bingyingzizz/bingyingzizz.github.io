# imp.nt-primitive-root · implication · draft translation

thm.finite-multiplicative-subgroup-cyclic + prop.zmodn-field + prop.order-of-power ⇒ thm.primitive-root-exists

Cyclicity of the multiplicative group of a finite field and counting generators

Let $p$ be prime. By `prop.zmodn-field`, $F=\mathbb F_p=\mathbb Z/p\mathbb Z$ is a field. Its nonzero elements form the multiplicative group $G=F^\times$ with $p-1$ elements. Applying `thm.finite-multiplicative-subgroup-cyclic` to the finite subgroup $G=F^\times$ shows that $G$ is cyclic. The proof of the general theorem uses a bound on the number of roots and `prop.cyclic-by-power-count`, where the counting by orders is already given.

> continued in proofs/imp.nt-primitive-root.en.2.md
