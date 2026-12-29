# 行列式的平方 $\implies$ 密度不依赖定向
`imp.spivak-volume-measure` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mct` 单调收敛定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.volume-density` 体积密度 + `def.riemannian-metric` Riemann 度量 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `thm.tonelli` Tonelli 定理 → `prop.volume-density-well-defined` 密度与定向无关

**（1）局部变换。** 设 $y$ 是另一张卡，$J := \partial x/\partial y$。

由 $\partial_{y^{i}} = \sum_{k}J_{ki}\,\partial_{x^{k}}$ 与度量的双线性得 $g^{y} = J^{\mathsf T}g^{x}J$，取行列式：$\det g^{y} = (\det J)^{2}\det g^{x}$。

两边开方（$\det g>0$，因为 $g$ 正定），

$$\sqrt{\det g^{y}} = |\det J|\,\sqrt{\det g^{x}} .$$

> 续见 proofs/imp.spivak-volume-measure.2.md
