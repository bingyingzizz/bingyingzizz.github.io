# 先在稠密集上控制尾项，再用像的直径刻画连续点
`imp.fa-baire-pointwise` · 推出 · strong 边 · 根 `../`

`lem.countable-closed-cover` 闭覆盖的内点 + `def.baire-space` Baire 空间 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `def.pointwise-convergence` 逐点收敛 + `def.continuous-map` 连续映射 + `def.metric-space` 距离空间 + `def.g-delta` Gδ 集与 Fσ 集 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.interior` 内部 → `thm.pointwise-limit-continuity` 连续点集是稠密 Gδ 集

由三角不等式，
$$|d(a,b)-d(a',b')|\le d(a,a')+d(b,b').$$
所以 $f_i,f_j$ 连续时，$x\mapsto d(f_i(x),f_j(x))$ 连续。于是 $F_{n,k}$ 是闭集的交，仍闭。对每个 $x$，逐点收敛给出 $f_n(x)\to f(x)$，而收敛列是 Cauchy 列，故固定 $k$ 时这些闭集覆盖 $X$。由可数闭覆盖引理，

> 续见 proofs/imp.fa-baire-pointwise.3.md
