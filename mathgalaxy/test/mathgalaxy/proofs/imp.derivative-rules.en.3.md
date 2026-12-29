# imp.derivative-rules · implication · draft translation

**Chain rule.** Write $y_0 = f(x_0)$. Since $g$ is differentiable at $y_0$, define $\varepsilon(y)$ for $y\ne y_0$ as the difference quotient minus the derivative at $y_0$ and set it equal to zero for $y=y_0$. This keeps the following identity valid even when the inner function takes that value. Then $\varepsilon(y) \to 0$ as $y \to y_0$ and

$$g(y) - g(y_0) = \bigl(g'(y_0) + \varepsilon(y)\bigr)(y - y_0).$$

Substitute $y = f(x)$ and $y_0 = f(x_0)$ and divide by $x - x_0$ to get

$$\frac{g(f(x)) - g(f(x_0))}{x - x_0} = \bigl(g'(f(x_0)) + \varepsilon(f(x))\bigr)\,\frac{f(x) - f(x_0)}{x - x_0}.$$

> continued in proofs/imp.derivative-rules.en.4.md
