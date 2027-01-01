# imp.absolute-implies · implication · reviewed translation

thm.cauchy-criterion-series + thm.triangle + thm.comparison-test + prop.complex-triangle + prop.limit-arithmetic + prop.limit-order-preservation ⇒ thm.absolute-implies-convergent

The real Cauchy criterion and componentwise comparison for complex series

**Real case.** Let $(a_n)$ be a real sequence and suppose $\sum |a_n|$ converges. By the Cauchy criterion for series, given $\varepsilon > 0$ there exists $N$ such that $n > m \ge N$ implies $\sum_{k=m+1}^{n} |a_k| < \varepsilon$. The triangle inequality gives

$$\Bigl| \sum_{k=m+1}^{n} a_k \Bigr| \le \sum_{k=m+1}^{n} |a_k| < \varepsilon$$

Applying the Cauchy criterion again shows that $\sum a_n$ converges.

> continued in proofs/imp.absolute-implies.en.2.md
