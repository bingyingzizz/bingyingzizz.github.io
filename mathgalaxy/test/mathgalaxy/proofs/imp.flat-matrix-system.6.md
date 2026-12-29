# 逐线求解，用零曲率和道路同伦消除路径依赖
`imp.flat-matrix-system` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.ratio-test` 比值判别法（d'Alembert） + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.uniform-limit-derivative` 导数与极限交换 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.ftc-riemann-part1` 变上限积分的导数 + `lem.lebesgue-number` Lebesgue 数引理 + `prop.simply-connected-paths` 单连通的道路同伦判据 → `lem.flat-matrix-system` 平坦矩阵方程的整体解

**沿线唯一性。** 两解之差从零初值出发，将积分方程迭代 $\ell$ 次，差的范数不超过其上确界乘 $C^\ell|t-t_0|^\ell/\ell!$，故解唯一。同一估计也适用于一般线性系统 $P'=L(t)P$，其中 $L(t)$ 是作用在矩阵空间上的连续线性算子，取其算子范数的上界即可。

> 续见 proofs/imp.flat-matrix-system.7.md
