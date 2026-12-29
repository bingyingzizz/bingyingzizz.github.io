# 逐线求解，用零曲率和道路同伦消除路径依赖
`imp.flat-matrix-system` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.ratio-test` 比值判别法（d'Alembert） + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.uniform-limit-derivative` 导数与极限交换 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.ftc-riemann-part1` 变上限积分的导数 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 → `lem.flat-matrix-system` 平坦矩阵方程的整体解

**整体延拓。** 沿任意连续道路分段选取上述矩形，以前一段终值作为下一段初值。两矩形的非空交仍为矩形，解在交内按一点初值唯一，故细分或更换覆盖不改变终值。对端点固定的道路同伦，把矩形覆盖拉回单位方形，由 `lem.lebesgue-number`细分网格，使每个小方格的像落在同一矩形中。沿每格相

> 续见 proofs/imp.flat-matrix-system.10.md
