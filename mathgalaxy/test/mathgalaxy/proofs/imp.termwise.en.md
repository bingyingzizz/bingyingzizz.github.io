# imp.termwise · implication · reviewed translation

prop.nonnegative-integral-linearity + thm.mct + prop.measurable-closure ⇒ thm.termwise-integration

MCT $\implies$ termwise integration

By `prop.nonnegative-integral-linearity`, induction on the number of terms gives

$$\int\sum_{n=1}^{N} f_n=\sum_{n=1}^{N}\int f_n.$$

The partial sums are nonnegative and increase pointwise to the measurable function $\sum_{n=1}^\infty f_n$. By monotone convergence,

$$\int\sum_{n=1}^{\infty} f_n=\lim_{N\to\infty}\int\sum_{n=1}^{N} f_n=\lim_{N\to\infty}\sum_{n=1}^{N}\int f_n=\sum_{n=1}^{\infty}\int f_n.$$

Both sides may be positive infinity.

[Chinese original](./imp.termwise.md)
