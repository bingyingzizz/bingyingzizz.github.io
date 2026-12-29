# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 → `thm.morse-lemma` Morse 引理

合，仍是 $C^{m}$、对称。$H'(0)$ 可逆：否则二次型 $\varepsilon_s z_s^{2} + q'(z_{>s})$ 退化。这里 $q'$ 的矩阵为 $H'(0)$。在配方恒等式中把系数冻结为零点的值，

> 续见 proofs/imp.morse-lemma.20.md
