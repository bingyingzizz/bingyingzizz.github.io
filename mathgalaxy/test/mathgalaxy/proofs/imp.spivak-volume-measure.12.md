# 行列式的平方 $\implies$ 密度不依赖定向
`imp.spivak-volume-measure` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.mct` 单调收敛定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.volume-density` 体积密度 + `def.riemannian-metric` Riemann 度量 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `thm.tonelli` Tonelli 定理 → `prop.volume-density-well-defined` 密度与定向无关

内从外逼近，误差依次小于给定容差的一半、四分之一等，取开集之并即得外正则性。由下连续性，先取前有限个邻域与给定集合的交之并，再取其中各交集的紧逼近之并，便得内正则性。因此这是 Radon 测度。任一符合局部公式的测度对每个 $\rho_\alpha f$ 的积分都已确定，按 `thm.mct` 求和便

> 续见 proofs/imp.spivak-volume-measure.13.md
