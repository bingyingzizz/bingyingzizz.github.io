# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 + `def.nondegenerate-critical-point` 非退化临界点 + `def.morse-index` Morse 指数 → `thm.morse-lemma` Morse 引理

$$f(x) = \varphi(1) - \varphi(0) = \varphi'(0) + \int_0^1 (1 - t)\,\varphi''(t)\,dt = \sum_{i,j} h_{ij}(x)\,x_i x_j, \qquad h_{ij}(x) := \int_0^1 (1 - t)\,\partial_i\partial_j f(tx)\,dt.$$

> 续见 proofs/imp.morse-lemma.7.md
