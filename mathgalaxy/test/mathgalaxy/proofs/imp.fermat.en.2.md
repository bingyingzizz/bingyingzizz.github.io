# imp.fermat · implication · draft translation

Since $f$ is differentiable at $x_0$, the two one-sided limits of the difference quotient exist and both equal $f'(x_0)$. Since limits preserve order,

$$f'(x_0)=\lim_{h \to 0^{+}} \frac{f(x_0 + h) - f(x_0)}{h} \le 0, \qquad f'(x_0)=\lim_{h \to 0^{-}} \frac{f(x_0 + h) - f(x_0)}{h} \ge 0.$$

Hence $f'(x_0) = 0$. ∎

**Conclusion.**

Suppose a real-valued function $f$ is defined on a neighborhood of $x_0$ and differentiable at $x_0$. If $x_0$ is a point of local extremum of $f$, then

$$f'(x_0) = 0$$

At an interior point, $h$ may have either sign. If $x_0$ is an endpoint, only one side is available for difference quotients and the conclusion may fail, as for $f(x)=x$ at the endpoints of $[0,1]$.

[Chinese original](./imp.fermat.md)
