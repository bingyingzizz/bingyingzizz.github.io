# 在局部标架中展开两截面的括号
`imp.mf2-involutive-frame` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 → `prop.involutive-frame` 对合性的局部标架判据

由 `prop.distribution-local-frame`，$\mathcal D$ 是光滑向量丛，$X_1,\ldots,X_k$ 是它在 $U$ 上的整体标架。由 `prop.bundle-section-frame`，$\mathcal D$ 在 $U$ 上的每个光滑截面都由标架唯一表示，系数是光滑函数。

若分布在 $U$ 上对合，则各标架场的括号都是截面，故可写成所述形式。反之，对任意开集 $V\subseteq U$，把两个截面在限制标架中展开。由双线性只需计算
$$[fX_i,gX_j]=fg[X_i,X_j]+f(X_i g)X_j-g(X_j f)X_i.$$
每项仍在分布中。秩一时唯一须检验的括号 $[X_1,X_1]$ 恒为零，而对合性可逐点在邻域检验。
