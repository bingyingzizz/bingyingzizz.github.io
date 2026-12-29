# imp.exp-real-range · implication · draft translation

Restricting the complex difference quotient to real increments yields the real derivative $(\exp t)'=\exp t>0$. By `prop.differentiable-implies-continuous` and `prop.derivative-monotone`, the real exponential function is continuous and strictly increasing, hence injective.

Given $y>0$, choose $T>\max\{y,1/y\}$. From the nonnegative terms of the series, $\exp T\ge1+T$, hence
$$\exp(-T)=1/\exp T\le 1/(1+T)<y<1+T\le\exp T.$$
On $[-T,T]$, apply `thm.ivt` to obtain $t$ satisfying $\exp t=y$. This proves surjectivity. Letting $T\to+\infty$, we obtain both limits from $\exp T\ge1+T$ and $0<\exp(-T)\le1/(1+T)$.

[Chinese original](./imp.exp-real-range.md)
