# 行列式的平方 $\implies$ 密度不依赖定向
`imp.spivak-volume-measure` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mct` 单调收敛定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.volume-density` 体积密度 + `def.riemannian-metric` Riemann 度量 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `thm.tonelli` Tonelli 定理 → `prop.volume-density-well-defined` 密度与定向无关

**（2）与体积元配平。** 在每个连通换卡片上对紧支撑光滑测试函数用 `thm.change-of-variables-manifold`，把定向符号并入行列式，得到两侧的积分相等。这个等式也决定了 Borel 测度。事实上，两侧的测度在紧集上都有限，因而都是正则 Borel 测度。在开集内对每个紧子集用 `thm.smooth-partition-unity` 

> 续见 proofs/imp.spivak-volume-measure.3.md
