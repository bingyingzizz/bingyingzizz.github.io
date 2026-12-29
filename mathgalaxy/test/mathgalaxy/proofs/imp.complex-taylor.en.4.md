# imp.complex-taylor · implication · draft translation

**Uniform convergence.** For any nonempty compact set $K \subset B(a, R)$, choose $\rho$ so that $K \subset B(a, \rho) \subset B(a, R)$, and put $c_n=f^{(n)}(a)/n!$. By the integral representation above and `prop.contour-length-estimate`, we have $|c_n| \le \|f\|_{\partial B(a, \rho)}/\rho^n$. The maximum distance from the center on the compact set is strictly less than the chosen radius. Hence the geometric series whose ratio is this maximum distance divided by the radius, multiplied by the maximum modulus of the function on the circle, is a convergent majorant on $K$. The Weierstrass M-test gives uniform convergence. On the empty set the conclusion is automatic.

[Chinese original](./imp.complex-taylor.md)
