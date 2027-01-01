# imp.complex-taylor · implication · reviewed translation

**Uniform convergence.** Given any nonempty compact set $K \subset B(a, R)$, choose $\rho$ so that $K \subset B(a, \rho) \subset B(a, R)$, and put $c_n=f^{(n)}(a)/n!$. By the integral representation above and `prop.contour-length-estimate`, we have $|c_n| \le \|f\|_{\partial B(a, \rho)}/\rho^n$. The maximum distance from the center on the compact set is strictly less than the chosen radius. Thus a geometric series with ratio equal to the maximum distance divided by the chosen radius, multiplied by the maximum modulus on the circle, gives a convergent majorant on $K$. Uniform convergence follows by the Weierstrass M-test; the conclusion is automatic on the empty set.

[Chinese original](./imp.complex-taylor.md)
