# 有限次积测度与方盒环上的唯一扩张
`imp.lebesgue-euclidean-boxes` · 推出 · strong 边 · 根 `../`

`def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.lebesgue-outer-measure` Lebesgue 外测度与 Lebesgue 测度 + `thm.product-measure-construction` 乘积测度的构造与唯一性 + `cor.borel-product` 可数积的 Borel 代数 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 + `thm.completion` 测度完备化定理 + `prop.measure-basic` 测度的基本性质 → `prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造

实轴 Borel 长度测度 $m_1$ 已给出区间长度公式。由 `thm.product-measure-construction` 反复取积，得到 Borel 长度测度的 $n$ 重积，方盒测度按边长相乘。积 Borel 族就是欧氏 Borel 族：可在 `cor.borel-product` 中令第 $n$ 个因子以后均为单点空间。$[a,b)$ 与 $(a,b]$ 只差有限端点，由 $m_1(\{a\})\le m_1((a-\varepsilon,a])=\varepsilon$ 知单点测度为零；故一维两类区间长度相同，取积即得两类方盒体积相同。

> 续见 proofs/imp.lebesgue-euclidean-boxes.2.md
