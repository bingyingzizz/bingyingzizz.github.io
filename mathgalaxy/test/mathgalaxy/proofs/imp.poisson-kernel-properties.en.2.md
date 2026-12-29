# imp.poisson-kernel-properties · implication · draft translation

**Positivity.** By $|z|<r=|\zeta|$, $r^2-|z|^2>0$, and $|\zeta-z|^2>0$.

**Normalization.** On the circle $\mathrm{d}\zeta=i\zeta\,\mathrm{d}\theta$. Applying the Cauchy integral formula to the constant function $1$ gives

$$\frac{1}{2\pi}\int_0^{2\pi}\frac{\zeta}{\zeta-z}\,\mathrm{d}\theta=\frac{1}{2\pi i}\oint_{|\zeta|=r}\frac{\mathrm{d}\zeta}{\zeta-z}=1.$$

Also $\dfrac{\zeta+z}{\zeta-z}=\dfrac{2\zeta}{\zeta-z}-1$, so its circle average is $2-1=1$. Taking real parts and using the first property shows that the circle average of the kernel is one.

> continued in proofs/imp.poisson-kernel-properties.en.3.md
