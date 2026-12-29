# imp.series-cauchy · implication · reviewed translation

thm.cauchy-criterion + def.series ⇒ thm.cauchy-criterion-series

The Cauchy criterion for real numbers $\implies$ the Cauchy criterion for series

Put $s_N = \sum_{n \le N} a_n$. By definition, $\sum a_n$ converges $\iff$ the sequence $\{s_N\}$ converges. By the Cauchy criterion for real sequences, $\{s_N\}$ converges $\iff$ $\{s_N\}$ is Cauchy, meaning

$$\forall \varepsilon > 0,\ \exists N,\ \forall n > m \ge N :\ |s_n - s_m| < \varepsilon$$

Substituting $s_n - s_m = \sum_{k=m+1}^{n} a_k$ proves the assertion.

**Necessary condition.** If $\sum a_n$ converges, then $a_n = s_n - s_{n-1} \to 0$ since the two sequences have the same limit. ∎

> continued in proofs/imp.series-cauchy.en.2.md
