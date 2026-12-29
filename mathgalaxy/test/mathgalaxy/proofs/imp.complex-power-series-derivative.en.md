# imp.complex-power-series-derivative · implication · draft translation

lem.power-series-calculus-radius + thm.convergence-radius + prop.complex-field + prop.complex-triangle + def.holomorphic + thm.absolute-implies-convergent ⇒ thm.complex-power-series-derivative

Estimating the complex difference quotient using the absolute-value series of the second formal derivative

Put $w=z-z_0$ and choose $|w|<r<R$. Applying `lem.power-series-calculus-radius` twice, we see that the series obtained by differentiating termwise once and twice both have radius $R$. By `thm.convergence-radius` and the fact that absolute convergence implies convergence, the original and derivative series both have sums in the open disk, and
$$C=\frac12\sum_{n\ge2}n(n-1)|a_n|r^{n-2}<\infty.$$

> continued in proofs/imp.complex-power-series-derivative.en.2.md
