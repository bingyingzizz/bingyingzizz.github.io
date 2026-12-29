# 逐线求解，用零曲率和道路同伦消除路径依赖
`imp.flat-matrix-system` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.ratio-test` 比值判别法（d'Alembert） + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.uniform-limit-derivative` 导数与极限交换 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.ftc-riemann-part1` 变上限积分的导数 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 → `lem.flat-matrix-system` 平坦矩阵方程的整体解

邻两边到对角点的两种走法给出相同终值，逐格替换可知同伦两端的终值相同。由 `prop.simply-connected-paths`，从固定基点到同一点的任意两条道路都相对端点同伦，故得到与路径无关的解。在任一小矩形内从一个已到达的点继续延拓，所得值与该点确定的局部解相同，因而整体解仍为 $C^2$。任何其他

> 续见 proofs/imp.flat-matrix-system.11.md
