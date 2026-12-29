# imp.higher-derivative · implication · draft translation

Hence the difference between the difference quotient and the 'formal derivative' $\dfrac{1}{2\pi i}\oint \dfrac{f(\zeta)}{(\zeta - z)^2}\mathrm{d}\zeta$ is

$$\frac{1}{2\pi i}\oint f(\zeta)\left[ \frac{1}{(\zeta - z - h)(\zeta - z)} - \frac{1}{(\zeta - z)^2} \right]\mathrm{d}\zeta = \frac{h}{2\pi i}\oint \frac{f(\zeta)\,\mathrm{d}\zeta}{(\zeta - z - h)(\zeta - z)^2}.$$

**Uniform lower bound.** When $\zeta \in \partial\Omega$, $|\zeta - z| \ge \delta$ and $|\zeta - z - h| \ge \delta - |h| \ge \delta/2$.

Thus the modulus of the integrand is at most $\dfrac{\|f\|_{\partial\Omega}}{(\delta/2)\delta^2}$, independent of $\zeta$ and $h$.

> continued in proofs/imp.higher-derivative.en.3.md
