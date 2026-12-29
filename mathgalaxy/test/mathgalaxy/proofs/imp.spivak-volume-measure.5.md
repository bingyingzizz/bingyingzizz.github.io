# 行列式的平方 $\implies$ 密度不依赖定向
`imp.spivak-volume-measure` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mct` 单调收敛定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.volume-density` 体积密度 + `def.riemannian-metric` Riemann 度量 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `thm.tonelli` Tonelli 定理 → `prop.volume-density-well-defined` 密度与定向无关

**关键**：开方给出 $|\det J|$ 而不是 $\det J$ —— 这一步就是「密度不换号」的全部来源。若换成带定向的 $n$-形式，坐标楔积的变换因子是有符号的雅可比行列式；用各卡的定向符号补偿，所得全局黎曼体积形式相容。

> 续见 proofs/imp.spivak-volume-measure.6.md
