# imp.lp-banach · implication · reviewed translation

**Summation.** Suppose $\sum_k\|f_k\|_p^s=B<\infty$, choose measurable representatives, and put $G_n=\sum_{k\le n}|f_k|$. Repeatedly applying the preceding triangle inequality gives $\|G_n\|_p^s\le B$. Take $G=\lim_n G_n$; by monotone convergence,

$$\int G^p=\lim_n\int G_n^p\le B^{p/s}.$$

Thus $G$ is finite almost everywhere. Where $G$ is finite, $\sum_k f_k$ is absolutely convergent; denote its sum by $F$. On the measurable null set $\{G=\infty\}$, set $F=0$. Then $F$ is measurable and $|F|\le G$, hence $F\in L^p$. The partial sums $S_n$ satisfy $|F-S_n|^p\le (2G)^p$, whose right side is integrable. Dominated convergence gives $\|F-S_n\|_p^p\to0$, hence $d(F,S_n)\to0$.

> continued in proofs/imp.lp-banach.en.3.md
