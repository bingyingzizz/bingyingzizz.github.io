# 行列式的平方 $\implies$ 密度不依赖定向
`imp.spivak-volume-measure` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mct` 单调收敛定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.volume-density` 体积密度 + `def.riemannian-metric` Riemann 度量 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `thm.tonelli` Tonelli 定理 → `prop.volume-density-well-defined` 密度与定向无关

每一项非负，和取值在 $[0,\infty]$（$M$ 不紧时可以是 $\infty$）。与卡的选取无关：把某一项换成另一张卡 $y$ 里的积分，由 (2) 与换元公式相等。与单位分解的选取无关：另取单位分解 $\{\sigma_{\beta}\}$（卡 $y_{\beta}$），两种定义都化为非负项的二重和 

> 续见 proofs/imp.spivak-volume-measure.9.md
