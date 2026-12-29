# imp.kummer-gauss · implication · reviewed translation

thm.raabe-test + thm.p-series + thm.comparison-test + thm.absolute-implies-convergent + prop.log-properties + prop.exp-real-range + def.log-function ⇒ thm.gauss-test

Gauss's test via Raabe's test for $\mu\ne1$ and a separate comparison for $\mu=1$

When $\mu\ne1$, the Raabe quantity $n(a_n/a_{n+1}-1)=\mu+O(n^{-\delta})$ tends to $\mu$, so the series converges for $\mu>1$ and diverges for $\mu<1$.

If $\mu=1$, set $b_n=na_n$. Then

$$\frac{b_n}{b_{n+1}}=\frac{n}{n+1}\left(1+\frac1n+O(n^{-1-\delta})\right)=1+O(n^{-1-\delta}).$$

> continued in proofs/imp.kummer-gauss.en.2.md
