# imp.cauchy-integral-formula · implication · reviewed translation

**(2) Holomorphic extension of the difference quotient at $z$.** Choose $\rho>0$ with $\overline{B(z,\rho)}\subset U$ and let $C$ be the positively oriented circle $|w-z|=\rho$. For $0<|\zeta-z|<\rho$ apply (1) to $f(\zeta)$ and $f(z)$ and subtract to get
$$g(\zeta):=\frac{f(\zeta)-f(z)}{\zeta-z}=\frac{1}{2\pi i}\oint_C\frac{f(w)\,\mathrm{d}w}{(w-z)(w-\zeta)}=:h(\zeta).$$
The function $h$ is holomorphic on $|\zeta-z|<\rho$. Indeed,
$$\frac{h(\zeta+\eta)-h(\zeta)}{\eta}=\frac{1}{2\pi i}\oint_C\frac{f(w)\,\mathrm{d}w}{(w-z)(w-\zeta)(w-\zeta-\eta)},$$
as $\eta\to0$ the integrand converges uniformly on $C$. The fixed interior point has positive distance from the circle. For 

> continued in proofs/imp.cauchy-integral-formula.en.4.md
