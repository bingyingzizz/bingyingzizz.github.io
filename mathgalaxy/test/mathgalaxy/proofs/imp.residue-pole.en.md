# imp.residue-pole · implication · draft translation

prop.laurent-singularity + prop.residue-laurent-coefficient + def.laurent-series + thm.taylor-complex + thm.laurent ⇒ prop.residue-at-pole

Identifying the residue with the Laurent coefficient $c_{-1}$ and expanding $\psi$ in a Taylor series $\implies$ residue formula at a pole

**Expand $\psi$.** $\psi$ is holomorphic in a neighborhood of $a$, so by the Taylor expansion theorem,

$$\psi(z) = \sum_{k=0}^{\infty}\frac{\psi^{(k)}(a)}{k!}(z - a)^k.$$

**Divide by $(z - a)^m$.**

$$f(z) = \frac{\psi(z)}{(z - a)^m} = \sum_{k=0}^{\infty}\frac{\psi^{(k)}(a)}{k!}(z - a)^{k - m}.$$

> continued in proofs/imp.residue-pole.en.2.md
