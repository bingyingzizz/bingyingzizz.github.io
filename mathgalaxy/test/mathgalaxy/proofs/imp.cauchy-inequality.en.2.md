# imp.cauchy-inequality · implication · reviewed translation

Take $0 < r < R$. The higher derivative formula on the circle $|\zeta - z_0| = r$ gives
$$f^{(n)}(z_0) = \frac{n!}{2\pi i}\oint_{|\zeta - z_0| = r}\frac{f(\zeta)}{(\zeta - z_0)^{n+1}}\,\mathrm{d}\zeta.$$
Taking absolute values and using the total length $2\pi r$ for $|\mathrm{d}\zeta|$ and the denominator modulus $r^{n+1}$ yields
$$\left| f^{(n)}(z_0) \right| \le \frac{n!}{2\pi} \cdot \frac{\max_{|\zeta - z_0| = r}|f(\zeta)|}{r^{n+1}} \cdot 2\pi r \le \frac{n!\,M(r)}{r^n},$$
where $M(r) = \sup_{B(z_0, r)}|f|$. Approaching each point of the circle radially from the open disk shows by continuity that the maximum on the circle is at most the supremum over the open disk. Since $M(r)$ is nonde

> continued in proofs/imp.cauchy-inequality.en.3.md
