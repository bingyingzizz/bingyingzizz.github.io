# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 + `def.nondegenerate-critical-point` 非退化临界点 + `def.morse-index` Morse 指数 → `thm.morse-lemma` Morse 引理

$$\sum_{i,j>k} H_{ij}w_i w_j = H_{ss}\Bigl( w_s + \sum_{j > s}\frac{H_{sj}}{H_{ss}} w_j \Bigr)^{2} + \sum_{i,j > s}\Bigl( H_{ij} - \frac{H_{si}H_{sj}}{H_{ss}} \Bigr) w_i w_j.$$

> 续见 proofs/imp.morse-lemma.25.md
