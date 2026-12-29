# imp.cauchy-integral-formula · implication · reviewed translation

Split the right side as
$$f(z)\oint_{|\zeta-z|=r}\frac{\mathrm{d}\zeta}{\zeta - z} + \oint_{|\zeta-z|=r}\frac{f(\zeta) - f(z)}{\zeta - z}\,\mathrm{d}\zeta.$$
The first term equals $2\pi i f(z)$ by substituting $\zeta = z+re^{i\theta}$. Since $f$ is differentiable at $z$, the difference quotient near $z$ is bounded in modulus by some $M$. The second term therefore has modulus $\le M\cdot2\pi r\to0$. The left side is independent of $r$, so taking $r\to0$ gives (1).

> continued in proofs/imp.cauchy-integral-formula.en.3.md
