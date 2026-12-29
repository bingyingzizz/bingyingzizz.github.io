# imp.complex-taylor · implication · draft translation

**Termwise integration.** By continuity of complex-differentiable functions and the extreme value theorem, $|f|$ is bounded on the compact set $\partial B(a, \rho)$. After multiplying the remainder by $f$ and dividing by $\zeta-a$, its modulus still tends uniformly to zero. By `prop.contour-length-estimate` the integral of the remainder tends to zero. Thus

$$f(z) = \sum_{n=0}^{\infty}\left( \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho}\frac{f(\zeta)}{(\zeta - a)^{n+1}}\,\mathrm{d}\zeta \right)(z - a)^n = \sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(z - a)^n,$$

where the last equality uses the formula for higher derivatives with $z$ replaced by $a$.

> continued in proofs/imp.complex-taylor.en.4.md
