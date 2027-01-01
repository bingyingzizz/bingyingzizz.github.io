# imp.integral-test · implication · draft translation

1. If $\int_1^{+\infty} f$ converges, the right-hand inequality bounds the partial sums $\sum_{n \le N} f(n)$. Since all terms are nonnegative, the sequence of partial sums is increasing and convergence follows because every bounded monotone sequence of real numbers converges.
2. If $\int_1^{+\infty} f$ diverges, the improper-integral criterion for nonnegative functions implies that the truncated integrals are unbounded above. Given any real $R>1$, choose an integer $N$ such that $N+1\ge R$; then $\int_1^R f\le\int_1^{N+1}f$. Hence the integrals truncated at integer endpoints are also unbounded above, and the left-hand inequality shows that partial sums are unbounded. The series diverges. ∎

> continued in proofs/imp.integral-test.en.3.md
