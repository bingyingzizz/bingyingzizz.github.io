# imp.limit-arithmetic · implication · draft translation

**(i) Addition.** Take $\delta_1, \delta_2$ so that $|f(x) - A| < \varepsilon / 2$ whenever $0 < |x - x_0| < \delta_1$ and $|g(x) - B| < \varepsilon / 2$ whenever $0 < |x - x_0| < \delta_2$, respectively.

Take $\delta = \min\{\delta_1, \delta_2\}$, then

$$|(f + g)(x) - (A + B)| \le |f(x) - A| + |g(x) - B| < \varepsilon$$

**(ii) Multiplication.** Using error $1$ in the limit definition gives $\delta_0>0$. In the associated punctured neighborhood $|f(x)|\le|A|+|f(x)-A|<|A|+1=:M$. Thus

$$|f(x)g(x) - AB| \le |f(x)|\,|g(x) - B| + |B|\,|f(x) - A| \le M\,|g(x) - B| + |B|\,|f(x) - A|$$

> continued in proofs/imp.limit-arithmetic.en.3.md
