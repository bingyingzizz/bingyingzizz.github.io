# imp.power-series-integral-at-convergent-endpoints · implication · draft translation

By `thm.convergence-radius`, the set $I$ is an interval containing $x_0$, possibly just the center. Apply the first formula to the interval with endpoints $x_0,x$, interpreting the integral as oriented when $x<x_0$. Induction using the product rule in `thm.derivative-rules` shows that the derivative of $a_n(t-x_0)^{n+1}/(n+1)$ is $a_n(t-x_0)^n$. Applying `thm.ftc-riemann-part2` to each term gives the second formula.

**Radius of convergence.** By `lem.power-series-calculus-radius`, the radius after integration is still $R$. This comparison holds even if the original series converges only at the center.

[Chinese original](./imp.power-series-integral-at-convergent-endpoints.md)
