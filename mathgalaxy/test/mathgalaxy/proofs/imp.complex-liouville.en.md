# imp.complex-liouville · implication · reviewed translation

thm.cauchy-inequality ⇒ thm.liouville

Cauchy estimate for $n = 1$ $\implies$ Liouville’s theorem

Suppose $f$ is holomorphic on $\mathbb{C}$ with $|f| \le M$.

**Pointwise estimate.** Fix any $z \in \mathbb{C}$ and $R > 0$. Since $f$ is holomorphic on $B(z, R)$, the Cauchy estimate for $n = 1$ gives

$$|f'(z)| \le \frac{1!}{R^{1}}\,M(R) \le \frac{M}{R}.$$

**Let $R \to \infty$.** The upper bound is independent of $z$ and the left side independent of $R$. Thus $f'(z) = 0$ at every $z$.

> continued in proofs/imp.complex-liouville.en.2.md
