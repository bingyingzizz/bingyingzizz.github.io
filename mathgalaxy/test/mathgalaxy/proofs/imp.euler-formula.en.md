# imp.euler-formula · implication · draft translation

def.exp-function + def.trig-function + prop.exp-convergence + prop.trig-series-radius ⇒ thm.euler-formula

Splitting the series into odd and even terms $\implies$ Euler's formula

Truncate the series in `def.exp-function` at degree $2N+1$. Since $i^{2k}=(-1)^k$ and $i^{2k+1}=i(-1)^k$,
$$\sum_{n=0}^{2N+1}\frac{(i\theta)^n}{n!}
=\sum_{k=0}^N\frac{(-1)^k\theta^{2k}}{(2k)!}
+i\sum_{k=0}^N\frac{(-1)^k\theta^{2k+1}}{(2k+1)!}.$$
By `prop.exp-convergence`, the left side tends to $\exp(i\theta)$. By `prop.trig-series-radius` and `def.trig-function`, the right side tends to $\cos\theta+i\sin\theta$. We split only finite sums before taking limits, so no rearrangement theorem for infinite series is needed.

> continued in proofs/imp.euler-formula.en.2.md
