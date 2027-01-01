# imp.poisson-kernel-properties · implication · reviewed translation

def.poisson-kernel + thm.cauchy-integral-formula + prop.complex-triangle ⇒ prop.poisson-kernel-properties

Combine the fractions and take real parts; apply the Cauchy integral formula to a constant function

**Expression as a real part.** Since $|\zeta|=r$, we have $(\zeta+z)(\overline{\zeta}-\overline{z})=r^2-|z|^2+(z\overline{\zeta}-\zeta\overline{z})$. The two terms inside the parentheses are conjugate to one another, so their difference is purely imaginary. Hence

$$\operatorname{Re}\frac{\zeta+z}{\zeta-z}=\operatorname{Re}\frac{(\zeta+z)(\overline{\zeta}-\overline{z})}{|\zeta-z|^2}=\frac{r^2-|z|^2}{|\zeta-z|^2}=P_r(z,\theta).$$

> continued in proofs/imp.poisson-kernel-properties.en.2.md
