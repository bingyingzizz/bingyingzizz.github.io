# 行列式的平方 $\implies$ 密度不依赖定向
`imp.spivak-volume-measure` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mct` 单调收敛定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.volume-density` 体积密度 + `def.riemannian-metric` Riemann 度量 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `thm.tonelli` Tonelli 定理 → `prop.volume-density-well-defined` 密度与定向无关

取支撑在开集内、紧集上为一且介于零与一之间的光滑函数。取积分的上确界得开集测度相同，再由外正则性得到 Borel 集上的等式。因而 $\mathrm{d}y^{1}\cdots\mathrm{d}y^{n} = |\det(\partial y/\partial x)|\,\mathrm{d}x^{1}\cdots\mathrm{d}x^{n} = |\det J|^{-1}\mathrm{d}x^{1}\cdots\mathrm{d}x^{n}$。

> 续见 proofs/imp.spivak-volume-measure.4.md
