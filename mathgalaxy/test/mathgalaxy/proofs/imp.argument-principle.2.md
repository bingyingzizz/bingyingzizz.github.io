# 提取全部零极点因子，用留数定理求对数导数的积分
`imp.argument-principle` · 推出 · strong 边 · 根 `../`

`thm.cauchy-higher-derivative` 高阶导数公式 + `prop.laurent-singularity` Laurent 主部判别孤立奇点 + `thm.residue` 留数定理 + `def.winding-number` 绕数 + `prop.zero-isolated` 零点的孤立性与阶 → `thm.argument-principle` 辐角原理

由零点的局部分解和 Laurent 主部判别，各零极点处补值后，$g$ 在闭区域的开邻域上全纯且无零点。这里可缩小邻域，因为边界上 $f$ 全纯且非零，边界又是紧集。

**第二步：取对数导数。** 乘积的导数给出

$$\frac{f'(z)}{f(z)} = \sum_{k=1}^{N} \frac{m_k}{z - a_k} - \sum_{j=1}^{M} \frac{n_j}{z - b_j} + \frac{g'(z)}{g(z)}.$$

**第三步：逐项算留数。** 前两个和式的每一项分别在相应点有一阶极点：$\operatorname{Res}\left( \dfrac{m_k}{z - a_k}, a_k \right) = m_k$，$\operatorname{Res}\left( \dfrac{-n_j}{z - b_j}, b_j \right) = -n_j$；

> 续见 proofs/imp.argument-principle.3.md
