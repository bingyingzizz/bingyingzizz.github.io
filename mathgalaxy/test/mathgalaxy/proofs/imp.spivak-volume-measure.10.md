# 行列式的平方 $\implies$ 密度不依赖定向
`imp.spivak-volume-measure` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mct` 单调收敛定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.volume-density` 体积密度 + `def.riemannian-metric` Riemann 度量 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `thm.tonelli` Tonelli 定理 → `prop.volume-density-well-defined` 密度与定向无关

每一项 $E\mapsto\int(\rho_{\alpha}\mathbf{1}_{E})\circ x_{\alpha}^{-1}\sqrt{\det g}\,\mathrm{d}x$ 是 Borel 测度，非负测度的可数和仍是测度（求和次序可换），故 $\mu_{g}$ 是 $M$ 上的 Borel 测度。紧集 $K$ 只碰到有限多个 $\operatorname{supp}\rho_{\alpha}$（局部有限），且每项在紧集上的积分有限，所以 $\mu_{g}(K)<\infty$；

> 续见 proofs/imp.spivak-volume-measure.11.md
