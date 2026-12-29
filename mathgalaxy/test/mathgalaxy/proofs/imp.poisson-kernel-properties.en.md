# imp.poisson-kernel-properties · implication · draft translation

def.poisson-kernel + thm.cauchy-integral-formula + prop.complex-triangle ⇒ prop.poisson-kernel-properties

Combine fractions and take real parts; then apply the Cauchy integral formula to a constant function

**Real-part representation.** Since $|\zeta|=r$, $(\zeta+z)(\overline{\zeta}-\overline{z})=r^2-|z|^2+(z\overline{\zeta}-\zeta\overline{z})$. The two terms in parentheses are complex conjugates, so their difference is purely imaginary. Hence

$$\operatorname{Re}\frac{\zeta+z}{\zeta-z}=\operatorname{Re}\frac{(\zeta+z)(\overline{\zeta}-\overline{z})}{|\zeta-z|^2}=\frac{r^2-|z|^2}{|\zeta-z|^2}=P_r(z,\theta).$$

> continued in proofs/imp.poisson-kernel-properties.en.2.md
