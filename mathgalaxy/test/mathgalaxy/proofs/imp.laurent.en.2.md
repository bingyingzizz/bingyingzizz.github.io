# imp.laurent · implication · reviewed translation

$$f(z) = \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho_2}\frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta - \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho_1}\frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta.$$

**Outer circle and nonnegative powers.** Fix $z$ with $|z-a|<\rho_2$. On the outer circle $|\zeta-a|=\rho_2$ the common ratio has constant modulus $|z-a|/\rho_2<1$, so the following series converges uniformly in $\zeta$ and can be integrated term by term.

$$\frac{1}{\zeta-z}=\sum_{n=0}^{\infty}\frac{(z-a)^n}{(\zeta-a)^{n+1}}.$$

The outer integral gives $\sum_{n \ge 0} c_n (z - a)^n$ with $c_n = \dfrac{1}{2\pi i}\oint_{|\zeta - a| = \rho_2}\dfrac{f(\zeta)}{(\zeta - a)^{n+1}}\mathrm{d}\zeta$.

> continued in proofs/imp.laurent.en.3.md
