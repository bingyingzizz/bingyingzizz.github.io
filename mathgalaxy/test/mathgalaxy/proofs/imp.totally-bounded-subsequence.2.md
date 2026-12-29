# 从有限网抽取子列，反向构造分离序列
`imp.totally-bounded-subsequence` · 推出 · strong 边 · 根 `../`

`def.complete` 完备 + `def.totally-bounded` 全有界 + `ax.choice` 选择公理 → `prop.totally-bounded-subsequence` 全有界的 Cauchy 子列判据

无限。有限球覆盖只用来证明这样的下标存在。每次取满足条件的最小 $p$，使 $I_k$ 唯一确定，因此这个方向不需要选择公理。令 $n_k$ 为 $I_k$ 中第 $k$ 小的下标。下一集合是当前集合的子集，它的第 $k+1$ 小下标不小于当前集合的第 $k+1$ 小下标，故 $n_k$ 严格递增，且对 $j,\ell\ge k$ 有 $n_j,n_\ell\in I_k$，从而 $d(x_{n_j},x_{n_\ell})<2/k$。

**反向。** 若 $X$ 不全有界，取 $\varepsilon>0$ 使有限个半径 $\varepsilon$ 的球不能覆盖 $X$。由 `ax.choice`，在 $X$ 的所有非空子集组成的集合上固定一个选择函数 $c$。从空列开始递归定义

$$A_n=X\setminus\bigcup_{j=1}^{n}B(x_j,\varepsilon),\qquad x_{n+1}=c(A_n).$$

> 续见 proofs/imp.totally-bounded-subsequence.3.md
