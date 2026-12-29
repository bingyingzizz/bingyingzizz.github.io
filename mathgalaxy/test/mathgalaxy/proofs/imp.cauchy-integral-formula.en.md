# imp.cauchy-integral-formula · implication · reviewed translation

thm.cauchy-goursat + prop.contour-sum-estimate + def.winding-number ⇒ thm.cauchy-integral-formula

Cauchy–Goursat $\implies$ Cauchy’s integral formula, including the winding number version

**(1) Excising a disk.** Fix $z \in \Omega$ and put $d = \operatorname{dist}(z, \partial\Omega) > 0$. Choose $0 < r < d$ and set $\Omega_r = \Omega \setminus \overline{B(z, r)}$. Then $g(\zeta) := f(\zeta)/(\zeta - z)$ is holomorphic on an open set containing $\overline{\Omega_r}$. By Cauchy–Goursat for multiply connected domains,

$$\oint_{\partial\Omega} \frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta = \oint_{|\zeta - z| = r} \frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta.$$

> continued in proofs/imp.cauchy-integral-formula.en.2.md
