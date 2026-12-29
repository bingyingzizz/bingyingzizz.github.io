# 第一基本形式就是一个 Riemann 度量
`imp.tu-surface-riemannian` · 推出 · strong 边 · 根 `../`

`def.first-fundamental-form` 第一基本形式 + `def.riemannian-metric` Riemann 度量 + `def.manifold-immersion` 流形间的浸入与淹没 → `prop.surface-induced-metric` 浸入曲面的诱导度量

**光滑性**：在一张卡里 $g_{ij} = \langle\partial_{i}r,\partial_{j}r\rangle$ 是 $r$ 的一阶偏导数的内积，$r$ 光滑则 $g_{ij}$ 光滑。局部向量场的分量光滑，因此它们的配对 $\sum_{i,j}g_{ij}X^iY^j$ 也光滑。

于是 $(S,g)$ 是二维黎曼流形，而 $g$ 就是 `def.first-fundamental-form` 里的 $I$。反过来，任何二维黎曼流形在局部取卡，$(g_{ij})$ 也是光滑的正定对称矩阵场。这里的坐标描述并不主张任意此类度量都来自三维欧氏空间中的浸入。∎

> 正则参数化的微分单射，因此用它拉回欧氏内积得到的第一基本形式是正定的。对光滑曲面，这给出诱导的黎曼度量。
