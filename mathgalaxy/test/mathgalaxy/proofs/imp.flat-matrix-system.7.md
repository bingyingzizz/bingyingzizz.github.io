# 逐线求解，用零曲率和道路同伦消除路径依赖
`imp.flat-matrix-system` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.ratio-test` 比值判别法（d'Alembert） + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.uniform-limit-derivative` 导数与极限交换 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.ftc-riemann-part1` 变上限积分的导数 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 → `lem.flat-matrix-system` 平坦矩阵方程的整体解

**验证另一个方向。** 所构造的 $F$ 为 $C^1$。对竖线积分方程按横坐标求导，再用微积分基本定理，得 $\partial_2\partial_1F=\partial_1(FB_2)$，此处无须预设 $F$ 已有连续二阶导数。令 $Q=\partial_1F-FB_1$，则
$$\partial_2 Q=QB_2+F(\partial_1B_2-\partial_2B_1+B_1B_2-B_2B_1)=QB_2.$$
水平初始线上 $Q=0$，故处处为零。两式同时成立

> 续见 proofs/imp.flat-matrix-system.8.md
