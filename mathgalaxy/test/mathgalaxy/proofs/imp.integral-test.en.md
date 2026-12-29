# imp.integral-test · implication · draft translation

prop.integrable-examples + prop.integral-order + prop.integral-linear + prop.improper-comparison + thm.monotone-convergence ⇒ thm.integral-test

Monotonicity and improper integrals $\implies$ the integral test

Let $f \ge 0$ be decreasing. On every finite closed subinterval it is bounded and monotone, hence integrable. For each $n \ge 1$ and $x \in [n, n+1]$, we have $f(n+1) \le f(x) \le f(n)$; monotonicity of the integral gives

$$f(n+1) \le \int_{n}^{n+1} f \le f(n)$$

Summing over $n = 1, \ldots, N$ and using additivity over intervals yields:

$$\int_1^{N+1} f \le \sum_{n=1}^{N} f(n) \le f(1) + \int_1^{N} f$$

> continued in proofs/imp.integral-test.en.2.md
