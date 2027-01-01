# imp.termwise-L1 · implication · draft translation

By the consequences of a finite integral, $g < \infty \text{a.e.}$, that is, $\sum_j |f_j(x)| < \infty$ for almost every $x$. Hence $\sum_j f_j(x)$ **converges absolutely** for almost every $x$.

**(2) Define $f$.** Set $f(x) = \sum_j f_j(x)$ on the measurable set $\{g<\infty\}$, and zero elsewhere. It is the pointwise limit of the measurable partial sums set to zero on the complement, hence is measurable. Moreover $|f| \le g$, so by `prop.integrable-domination`, $f \in L^{1}$.

**(3) Dominate the partial sums.** By closure of integrable functions under linear operations, the partial sums $s_N = \sum_{j\le N} f_j$ are integrable and by the triangle inequality satisfy $|s_N| \le g \in L^1$.

> continued in proofs/imp.termwise-L1.en.3.md
