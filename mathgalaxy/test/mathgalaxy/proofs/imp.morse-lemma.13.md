# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 → `thm.morse-lemma` Morse 引理

一个基向量；$H$ 变为 $P^{\mathsf T} H P$（仍是 $C^{m}$ 对称，在 $0$ 可逆），写 $s=k+1$，则 $H_{ss}(0) = q(v) \ne 0$，从而 $H_{ss}$ 在 $0$ 附近处处不为零（**这就是

> 续见 proofs/imp.morse-lemma.14.md
