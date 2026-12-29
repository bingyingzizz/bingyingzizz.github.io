# imp.comparison-test · implication · reviewed translation

def.series + thm.monotone-convergence ⇒ thm.comparison-test

Nonnegative series and convergence of bounded monotone sequences $\implies$ the comparison test

Assume $0 \le a_n \le b_n$ for $n \ge N_0$. Write $A_N := \sum_{n \le N} a_n$ and $B_N := \sum_{n \le N} b_n$. Both sequences are eventually nondecreasing.

1. If $\sum b_n$ converges, then $\{B_N\}$ is bounded. By $A_N \le B_N + \text{const}$, where the constant is the sum of the differences before index $N_0$, $\{A_N\}$ is bounded as well.
2. Monotonicity and boundedness $\implies$ convergence of $\{A_N\}$, which means $\sum a_n$ converges.
3. The second assertion is the contrapositive of the first.

> continued in proofs/imp.comparison-test.en.2.md
