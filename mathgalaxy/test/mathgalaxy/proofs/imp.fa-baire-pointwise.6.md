# 先在稠密集上控制尾项，再用像的直径刻画连续点
`imp.fa-baire-pointwise` · 推出 · strong 边 · 根 `../`

`lem.countable-closed-cover` 闭覆盖的内点 + `def.baire-space` Baire 空间 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `def.pointwise-convergence` 逐点收敛 + `def.continuous-map` 连续映射 + `def.metric-space` 距离空间 + `def.g-delta` Gδ 集与 Fσ 集 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.interior` 内部 → `thm.pointwise-limit-continuity` 连续点集是稠密 Gδ 集

为说明整个连续点集也是 $G_\delta$，令 $A_k$ 是所有满足 $\operatorname{diam}f(U)\le1/k$ 的非空开集 $U$ 的并，即只取像中任意两点相距不超过 $1/k$ 的开集。连续点有开邻域映入半径 $1/(2k)$ 的球，故属于每个 $A_k$。反过来，属于所有 $A_k$ 的点有像直径任意小的开邻域，故为

> 续见 proofs/imp.fa-baire-pointwise.7.md
