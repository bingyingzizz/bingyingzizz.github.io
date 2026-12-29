# 行列式的平方 $\implies$ 密度不依赖定向
`imp.spivak-volume-measure` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mct` 单调收敛定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.volume-density` 体积密度 + `def.riemannian-metric` Riemann 度量 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `thm.tonelli` Tonelli 定理 → `prop.volume-density-well-defined` 密度与定向无关

**（4）与 $\mathrm{d}V$ 对照。** 正维且有定向时，由黎曼体积形式的存在唯一性，任意定向符号为 $\varepsilon$ 的坐标卡中 $\mathrm{d}V=\varepsilon\sqrt{\det g}\,\mathrm{d}x^1\wedge\cdots\wedge\mathrm{d}x^n$，绝对系数恰为密度的系数，故 $\mu_{g} = |\mathrm{d}V|$。零维时每点的体积形式取其定向符号，积分再乘以同一

> 续见 proofs/imp.spivak-volume-measure.15.md
