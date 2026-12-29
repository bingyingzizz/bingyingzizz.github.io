# imp.derived-mean-value-poisson · implication (derived) · draft translation

thm.poisson-formula + prop.circle-to-area-mean ⇒ thm.harmonic-mean-value

Set the evaluation point to the center in the Poisson integral formula

**Move the origin to $a$.** Put $v(h) := u(a+h)$. Translation preserves the relations between partial derivatives, so $v$ is harmonic on $B(0, R)$.

**Poisson formula** (for $v$, $0 < \rho < R$, $|z| < \rho$):

$$v(z) = \frac{1}{2\pi}\int_{0}^{2\pi} \frac{\rho^{2}-|z|^{2}}{|\rho e^{i\theta}-z|^{2}}\, v(\rho e^{i\theta})\,\mathrm{d}\theta .$$

**Take $z = 0$:** the kernel becomes $\dfrac{\rho^{2}-0}{\rho^{2}} = 1$, hence

> continued in proofs/imp.derived-mean-value-poisson.en.2.md
