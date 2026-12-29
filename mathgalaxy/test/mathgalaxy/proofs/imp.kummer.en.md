# imp.kummer · implication · reviewed translation

thm.comparison-test ⇒ thm.kummer

The comparison test $\implies$ Kummer's test

Write $K_n := c_n \frac{a_n}{a_{n+1}} - c_{n+1}$.

**Convergence.** Suppose $K_n \ge \delta > 0$ for $n \ge N_0$. Rewrite this as

$$c_n a_n - c_{n+1} a_{n+1} \ge \delta\, a_{n+1}$$

Summing over $n = N_0, \ldots, M-1$ gives a **telescoping** sum on the left, yielding $c_{N_0} a_{N_0} - c_M a_M \ge \delta \sum_{n = N_0}^{M-1} a_{n+1}$. The left side is $\le c_{N_0} a_{N_0}$ since $c_M a_M > 0$, so

$$\sum_{n = N_0}^{M-1} a_{n+1} \le \frac{c_{N_0} a_{N_0}}{\delta}$$

for all $M$. The partial sums are bounded and nondecreasing, hence converge.

> continued in proofs/imp.kummer.en.2.md
