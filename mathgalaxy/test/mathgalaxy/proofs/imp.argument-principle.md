# 提取全部零极点因子，用留数定理求对数导数的积分
`imp.argument-principle` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `thm.residue` 留数定理 + `def.winding-number` 绕数 + `prop.zero-isolated` 零点的孤立性与阶 → `thm.argument-principle` 辐角原理

设 $f$ 在 $\gamma$ 内部的零点为 $a_1, \ldots, a_N$（重数 $m_1, \ldots, m_N$），极点为 $b_1, \ldots, b_M$（阶 $n_1, \ldots, n_M$），$\gamma$ 上既无零点也无极点。内部零点只有有限个，否则由闭区域紧性会有聚点。边界和极点各有无零点的去心邻域，内部全纯点处的聚集则由零点孤立性迫使函数在去掉有限极点的连通内部恒为零，与边界非零矛盾。

**第一步：把零极点一次剥掉。** 令

$$g(z) := f(z)\cdot\prod_{k=1}^{N} (z - a_k)^{-m_k}\cdot\prod_{j=1}^{M} (z - b_j)^{n_j}.$$

> 续见 proofs/imp.argument-principle.2.md
