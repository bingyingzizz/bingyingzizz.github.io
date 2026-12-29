# imp.metric-compact-equiv-proof · implication · draft translation

**Sequential compactness implies compactness.** Given an open cover $\mathcal U$, first show that there exists $\delta>0$ such that every open ball of radius $\delta$ is contained in a cover member. If not, by `def.countable-choice` choose for each positive integer $n$ a point $x_n$ such that $B(x_n,1/n)$ is contained in no cover member. Choose a subsequence $x_{n_k}\to x$, then choose $U\in\mathcal U$ and $r>0$ with $B(x,r)\subseteq U$. For sufficiently large $k$, $d(x_{n_k},x)+1/n_k<r$ and the triangle inequality gives $B(x_{n_k},1/n_k)\subseteq U$, a contradiction.

> continued in proofs/imp.metric-compact-equiv-proof.en.5.md
