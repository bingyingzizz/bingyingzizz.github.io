# 先在稠密集上控制尾项，再用像的直径刻画连续点
`imp.fa-baire-pointwise` · 推出 · strong 边 · 根 `../`

`lem.countable-closed-cover` 闭覆盖的内点 + `def.baire-space` Baire 空间 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `def.pointwise-convergence` 逐点收敛 + `def.continuous-map` 连续映射 + `def.metric-space` 距离空间 + `def.g-delta` Gδ 集与 Fσ 集 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.interior` 内部 → `thm.pointwise-limit-continuity` 连续点集是稠密 Gδ 集

取 $x\in O$ 和 $\varepsilon>0$，由阿基米德性质选 $3/k<\varepsilon$。再由 $x\in O_k$ 取下标 $n$ 及含 $x$ 的开集 $U\subseteq F_{n,k}$。对每个 $y\in U$ 固定 $i=n$，令 $j\to\infty$，由距离的连续性得 $d(f(y),f_n(y))\le1/k$。再缩小 $U$ 使 $d(f_n(y),f_n(x))<1/k$，由三角不等式得 $d(f(y),f(x))<\varepsilon$

> 续见 proofs/imp.fa-baire-pointwise.5.md
