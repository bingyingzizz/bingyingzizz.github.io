# 把局部标架补成切丛标架并构造平凡化
`imp.distribution-local-frame` · 推出 · strong 边 · 根 `../`

`def.tangent-distribution` 切分布 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.distribution-local-frame` 切分布的局部标架判据

由 `prop.tangent-bundle-smooth`，切丛坐标中的 $(x,\xi)\mapsto(x,A(x)^{-1}\xi)$ 光滑，逆映射 $(x,c)\mapsto(x,A(x)c)$ 也光滑。这就是切丛的一个光滑局部平凡化，它把 $\sum_jc^jX_j(q)$ 送到 $(q,c)$，所以把 $\mathcal D$ 在该邻域上的部分送到前 $k$ 个坐标构成的子空间。

> 续见 proofs/imp.distribution-local-frame.4.md
