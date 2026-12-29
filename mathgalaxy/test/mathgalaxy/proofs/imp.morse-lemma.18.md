# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 → `thm.morse-lemma` Morse 引理

是 $C^{m}$。在 $z$ 坐标下 $f = \sum_{i \le s}\varepsilon_i z_i^{2} + \sum_{i,j>s}H'_{ij}\,z_i z_j$，其中 $H'_{ij} = H_{ij} - H_{si}H_{sj}/H_{ss}$ 是 $C^{m}$ 函数与 $C^{m}$ 逆映射的复

> 续见 proofs/imp.morse-lemma.19.md
