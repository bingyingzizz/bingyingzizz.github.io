# imp.semifinite-part · implication · reviewed translation

Let $E=\bigsqcup_{j\ge1}E_j$. For every measurable subset $F\subseteq E$ of finite measure,
$$\mu(F)=\sum_j\mu(F\cap E_j)\le\sum_j\mu_0(E_j).$$
Take the supremum over $F$ to get $\mu_0(E)\le\sum_j\mu_0(E_j)$. Conversely in the first $n$ pieces choose measurable finite-measure subsets $F_j\subseteq E_j$. Their union has finite measure, so $\mu_0(E)\ge\sum_{j=1}^n\mu(F_j)$. Take the supremum in each term in succession, then let $n\to\infty$ to obtain the reverse inequality. Hence $\mu_0$ is a measure.

If $\mu_0(E)=\infty$, choose $F\subseteq E$ with $0<\mu(F)<\infty$. Then $\mu_0(F)=\mu(F)$, so $\mu_0$ is semifinite. This also gives necessity of the equality condition.

> continued in proofs/imp.semifinite-part.en.3.md
