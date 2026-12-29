# 逐线求解，用零曲率和道路同伦消除路径依赖
`imp.flat-matrix-system` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.ratio-test` 比值判别法（d'Alembert） + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.uniform-limit-derivative` 导数与极限交换 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.ftc-riemann-part1` 变上限积分的导数 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 → `lem.flat-matrix-system` 平坦矩阵方程的整体解

`prop.weierstrass-m-test`，原级数和参数导数级数在紧子矩形上都一致收敛。对各矩阵元的部分和应用 `thm.uniform-limit-integral` 和 `thm.uniform-limit-derivative`，便可逐项积分和对参数逐项求导（每一项的积分对参数可导，因为被积函数的参数导数连续，差商由 `thm.mvt` 与参数导数的一致连续性在紧矩形上一致趋

> 续见 proofs/imp.flat-matrix-system.5.md
