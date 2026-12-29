# imp.continuous-arithmetic · implication · draft translation

**Quotient.** By $g(x_0) \ne 0$ and preservation of sign, $g$ is nonzero near $x_0$; apply the quotient rule for limits.

**Composition.** Given $\varepsilon > 0$:

$g$ is continuous at $y_0 := f(x_0)$, so there exists $\eta > 0$ such that $|y - y_0| < \eta \implies |g(y) - g(y_0)| < \varepsilon$.

$f$ is continuous at $x_0$, so there exists $\delta > 0$ such that $|x - x_0| < \delta \implies |f(x) - f(x_0)| < \eta$.

Therefore $|x - x_0| < \delta \implies |g(f(x)) - g(f(x_0))| < \varepsilon$.

∎

[Chinese original](./imp.continuous-arithmetic.md)
