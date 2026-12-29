# imp.poisson-formula · implication · draft translation

thm.cauchy-integral-formula + thm.harmonic-conjugate + def.poisson-kernel ⇒ thm.poisson-formula

Apply the Cauchy integral formula twice and subtract to obtain the Poisson kernel

By existence of harmonic conjugates on a disk, there is a holomorphic function $f$ on $B(0,R)$ such that $u = \operatorname{Re} f$. Fix $0<r<R$ and $|z| < r$. The closed disk $|\zeta|\le r$ is contained in $B(0,R)$.

**Step 1: Express the circle integral in terms of $\theta$.** On $|\zeta| = r$, $\mathrm{d}\zeta = i\zeta\,\mathrm{d}\theta$, hence

$$f(z) = \frac{1}{2\pi i}\oint_{|\zeta| = r} \frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta = \frac{1}{2\pi}\int_0^{2\pi} \frac{\zeta\, f(\zeta)}{\zeta - z}\,\mathrm{d}\theta.$$

> continued in proofs/imp.poisson-formula.en.2.md
