# imp.higher-derivative · implication · draft translation

thm.cauchy-integral-formula + prop.contour-sum-estimate + def.factorial ⇒ thm.cauchy-higher-derivative

Cauchy’s integral formula $\implies$ formulas for higher derivatives by differentiation under the integral sign

**$n = 1$: Compute the difference between the difference quotient and the formal derivative.** Write $F(z) = \dfrac{1}{2\pi i}\oint_{\partial\Omega}\dfrac{f(\zeta)}{\zeta - z}\mathrm{d}\zeta$, so $F = f$.

For $h \ne 0$ with $|h| < \delta/2$ ($\delta = \operatorname{dist}(z, \partial\Omega)$),

$$\frac{1}{\zeta - z - h} - \frac{1}{\zeta - z} = \frac{h}{(\zeta - z - h)(\zeta - z)},$$

> continued in proofs/imp.higher-derivative.en.2.md
