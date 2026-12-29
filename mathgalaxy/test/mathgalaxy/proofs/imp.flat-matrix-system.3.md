# 逐线求解，用零曲率和道路同伦消除路径依赖
`imp.flat-matrix-system` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.ratio-test` 比值判别法（d'Alembert） + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.uniform-limit-derivative` 导数与极限交换 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.ftc-riemann-part1` 变上限积分的导数 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 → `lem.flat-matrix-system` 平坦矩阵方程的整体解

若初值、系数及其对横向参数的一阶导数的范数都不超过 $C\ge1$，第 $\ell$ 项范数至多为 $C^{\ell+1}|t-t_0|^\ell/\ell!$，参数导数因可对 $\ell+1$ 个因子逐一求导，估计只多一个因子 $\ell+1$。将 $|t-t_0|$ 换成正的区间长度上界 $L$ 后，两组数值上界相邻项之比都趋于零，故由 `thm.ratio-test` 与 

> 续见 proofs/imp.flat-matrix-system.4.md
