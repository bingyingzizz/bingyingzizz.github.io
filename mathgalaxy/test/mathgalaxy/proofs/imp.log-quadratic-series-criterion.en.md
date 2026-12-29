# imp.log-quadratic-series-criterion · implication · reviewed translation

thm.comparison-test + thm.taylor + prop.log-properties + thm.derivative-rules ⇒ prop.log-quadratic-series-criterion

Obtain a quadratic estimate from Taylor's formula

Put $h(t)=t-\log(1+t)$. By the derivative formula for the logarithm and the differentiation rules, $h(0)=h'(0)=0$ and $h''(t)=1/(1+t)^2$. For $0<|t|\le1/2$ Taylor’s theorem gives some $c$ between $0$ and $t$ with $h(t)=\frac{t^2}{2(1+c)^2},$ so $(2/9)t^2\le h(t)\le2t^2$. This holds also for $t=0$. Since $a_n\to0$, all but finitely many terms satisfy $|a_n|\le1/2$. Both tails are nonnegative, so comparison shows that the two series converge or diverge together. ∎

[Chinese original](./imp.log-quadratic-series-criterion.md)
