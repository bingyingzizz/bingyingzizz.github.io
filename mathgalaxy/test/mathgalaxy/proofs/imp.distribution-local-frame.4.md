# 把局部标架补成切丛标架并构造平凡化
`imp.distribution-local-frame` · 推出 · strong 边 · 根 `../`

`def.tangent-distribution` 切分布 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.distribution-local-frame` 切分布的局部标架判据

**$\mathcal D$ 是向量丛。** 上述平凡化使 $\mathcal D$ 局部成为 $U\times\mathbb R^n$ 中的切片 $U\times(\mathbb R^k\times\{0\})$，由此继承光滑结构，$\Phi$ 的限制给出它的局部平凡化。两个这样的平凡化之间的转移矩阵保持 $\mathbb R^k\times\{0\}$，左上角的 $k$ 阶块光滑且可逆，正是 $\mathcal D$ 的转移函数。
