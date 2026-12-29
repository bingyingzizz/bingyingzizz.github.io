# 把局部标架补成切丛标架并构造平凡化
`imp.distribution-local-frame` · 推出 · strong 边 · 根 `../`

`def.tangent-distribution` 切分布 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.distribution-local-frame` 切分布的局部标架判据

**由标架得到子丛。** 若 $n=0$，则 $k=0$，空标架对应整个零切丛。以下设 $n>0$。 设 $X_1,\ldots,X_k$ 是 $p$ 附近的标架。在含 $p$ 的图卡中，从坐标向量场里选出 $X_{k+1},\ldots,X_n$，使 $(X_1)_p,\ldots,(X_n)_p$ 成为 $T_pM$ 的基。以各 $X_j$ 的分量为列组成矩阵 $A(x)$，它的元素是光滑函数，且 $\det A$ 在 $p$ 处非零。行列式连续，故在 $p$ 的某个开邻域上仍非零。由 `prop.det-invertible`，$A(x)$ 在那里可逆；由 `lem.matrix-inverse-regularity`，其逆矩阵光滑。

> 续见 proofs/imp.distribution-local-frame.3.md
