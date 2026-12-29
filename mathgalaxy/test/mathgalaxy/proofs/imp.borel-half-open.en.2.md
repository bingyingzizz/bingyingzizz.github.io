# imp.borel-half-open · implication · draft translation

**Every open set belongs to the generated $\sigma$-algebra.** For each $n\ge0$ consider the grid cells $(k2^{-n},(k+1)2^{-n}]$, $k\in\mathbb Z$. Each grid level partitions the real line. If $x$ is in the open set $U$, choose $r>0$ such that $(x-r,x+r)\subseteq U$, and by the Archimedean property choose $n$ such that $2^{-n}<r$. The level $n$ cell containing $x$ has length less than $r$ and hence lies entirely in $U$. Thus $U$ is the union of all grid cells contained in $U$. Their indices belong to the countable set $\mathbb N_0\times\mathbb Z$, so $U\in\mathcal M(\mathcal H)$. By minimality again, $\mathfrak B_{\mathbb R}\subseteq\mathcal M(\mathcal H)$.

> continued in proofs/imp.borel-half-open.en.3.md
