# 先在稠密集上控制尾项，再用像的直径刻画连续点
`imp.fa-baire-pointwise` · 推出 · strong 边 · 根 `../`

`lem.countable-closed-cover` 闭覆盖的内点 + `def.baire-space` Baire 空间 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `def.pointwise-convergence` 逐点收敛 + `def.continuous-map` 连续映射 + `def.metric-space` 距离空间 + `def.g-delta` Gδ 集与 Fσ 集 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.interior` 内部 → `thm.pointwise-limit-continuity` 连续点集是稠密 Gδ 集

记靶空间的度量为 $d$。对正整数 $k,n$ 令

$$F_{n,k}=\bigcap_{i,j\ge n}\{x:d(f_i(x),f_j(x))\le1/k\}.$$

> 续见 proofs/imp.fa-baire-pointwise.2.md
