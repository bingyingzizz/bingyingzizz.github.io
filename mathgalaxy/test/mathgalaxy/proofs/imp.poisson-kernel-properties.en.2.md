# imp.poisson-kernel-properties · implication · reviewed translation

**Positivity.** Because $|z|<r=|\zeta|$, we have $r^2-|z|^2>0$ and $|\zeta-z|^2>0$.

**Normalization.** Along the circle, $\mathrm{d}\zeta=i\zeta\,\mathrm{d}\theta$. Apply the Cauchy integral formula to the constant function $1$ to find

$$\frac{1}{2\pi}\int_0^{2\pi}\frac{\zeta}{\zeta-z}\,\mathrm{d}\theta=\frac{1}{2\pi i}\oint_{|\zeta|=r}\frac{\mathrm{d}\zeta}{\zeta-z}=1.$$

Furthermore, $\dfrac{\zeta+z}{\zeta-z}=\dfrac{2\zeta}{\zeta-z}-1$, so its average over the circle is $2-1=1$. Taking real parts and using the first property proves that the average of the kernel is one.

> continued in proofs/imp.poisson-kernel-properties.en.3.md
