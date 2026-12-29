# imp.residue-theorem · implication · draft translation

**Apply the Cauchy–Goursat theorem.** Apply the multiply connected case to all boundary components of $\Omega_\varepsilon$. The original components retain the positive boundary orientation, outer counterclockwise and inner clockwise. The new small circles are inner boundaries and hence oriented clockwise, producing a negative sign when rewritten as counterclockwise integrals. Thus

$$0 = \oint_{\partial\Omega_\varepsilon} f\,\mathrm{d}z = \oint_{\partial\Omega} f\,\mathrm{d}z - \sum_{k=1}^{n}\oint_{|\zeta - z_k| = \varepsilon} f\,\mathrm{d}\zeta,$$

i.e. $\displaystyle\oint_{\partial\Omega} f\,\mathrm{d}z = \sum_{k=1}^{n}\oint_{|\zeta - z_k| = \varepsilon} f\,\mathrm{d}\zeta$.

> continued in proofs/imp.residue-theorem.en.3.md
