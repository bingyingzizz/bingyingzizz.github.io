# imp.abel-alternating-harmonic · implication · draft translation

By the Archimedean property, $1/n$ decreases to zero, so the alternating harmonic series converges by `thm.leibniz-alternating-series`. When $0\le x<1$, integrate the geometric series $\sum_{k\ge0}(-t)^k=1/(1+t)$ termwise from zero to $x$. The geometric series converges precisely for $|t|<1$, so by `thm.power-series-analytic` the integrated series still has radius of convergence one, and
$$\sum_{n\ge1}(-1)^{n-1}x^n/n=\int_0^x\frac{dt}{1+t}=\log(1+x).$$
In the final expression, the difference quotient of $\log(1+t)$ is the difference quotient of the logarithm at $1+t$; by `prop.log-properties` its derivative is $1/(1+t)$. The integrand is the sum of the uniformly convergent geometric series above, 

> continued in proofs/imp.abel-alternating-harmonic.en.3.md
