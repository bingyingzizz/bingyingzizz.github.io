# imp.pid-torsionfree-flat · implication · draft translation

prop.flat-domain-torsionfree + prop.flat-equivalences + prop.tensor-bifunctor + prop.tensor-unit + def.pid + def.torsion-free-module ⇒ prop.pid-torsionfree-flat

Use the ideal criterion to reduce to injectivity of multiplication by a generator

**Flatness implies torsion-freeness.** A principal ideal domain is an integral domain, so apply `prop.flat-domain-torsionfree`.

**Torsion-freeness implies flatness.** Let $M$ be torsion-free. By the ideal criterion `prop.flat-equivalences` it suffices to show that for every ideal $I\subseteq R$ the multiplication map $I\otimes_R M\to M$ is injective. Since $R$ is a principal ideal domain, write $I=(a)$. If $a=0$, then $I\otimes_R M=0$ and the assertion holds.

> continued in proofs/imp.pid-torsionfree-flat.en.2.md
