# 逐线求解，用零曲率和道路同伦消除路径依赖
`imp.flat-matrix-system` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.ratio-test` 比值判别法（d'Alembert） + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.uniform-limit-derivative` 导数与极限交换 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.ftc-riemann-part1` 变上限积分的导数 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 → `lem.flat-matrix-system` 平坦矩阵方程的整体解

**矩形上的构造。** 在闭包紧且位于 $U$ 内的开矩形上给定一点的初值。先沿过该点的水平线解 $\partial_1F=FB_1$，再沿各竖线解 $\partial_2F=FB_2$。这里 $B_i$ 为 $C^1$，所需的常微分方程事实可直接看出。对 $P'=PB$ 取 Frobenius 范数，使用 `prop.matrix-norm-basic` 的次乘性。令 $P_0$ 等于初值且不随时间变化，递推

> 续见 proofs/imp.flat-matrix-system.2.md
