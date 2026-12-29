# imp.dense-simple-compact-support · implication · reviewed translation

By simple function approximation choose $s_n\to f$ pointwise with $|s_n|\le |f|$. Set $g_n=s_n\mathbf1_{E_n}$. This still takes only finitely many values and its nonzero set lies in $E_n$. If $f(x)\ne0$ then for sufficiently large $n$ we have $x\in E_n$, so $g_n(x)=s_n(x)\to f(x)$. If $f(x)=0$ every $g_n(x)$ is zero.

Thus $|f-g_n|^p\to0$ pointwise and
$$|f-g_n|^p\le (|f|+|g_n|)^p\le 2^p|f|^p.$$
The right side is integrable and independent of the index. Dominated convergence gives $\|f-g_n\|_p^p=\int|f-g_n|^p\,\mathrm d\mu\to0$. Taking the $p$-th root proves the claim.

[Chinese original](./imp.dense-simple-compact-support.md)
