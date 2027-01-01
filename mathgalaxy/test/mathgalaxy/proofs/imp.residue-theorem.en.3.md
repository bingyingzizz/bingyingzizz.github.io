# imp.residue-theorem · implication · reviewed translation

or equivalently $\displaystyle\oint_{\partial\Omega} f\,\mathrm{d}z = \sum_{k=1}^{n}\oint_{|\zeta - z_k| = \varepsilon} f\,\mathrm{d}\zeta$.

**Recovering the residues.** By `prop.residue-radius-independent` each summand on the right is $2\pi i\operatorname{Res}(f, z_k)$, and its value does not depend on $\varepsilon$. Consequently,

$$\oint_{\partial\Omega} f\,\mathrm{d}z = 2\pi i\sum_{k=1}^{n}\operatorname{Res}(f, z_k).$$

This accounts for both the preexisting inner boundaries and the newly introduced small circles. ∎

[Chinese original](./imp.residue-theorem.md)
