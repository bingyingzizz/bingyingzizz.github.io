# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 → `thm.morse-lemma` Morse 引理

分误差至多为该差的上确界，所以可在积分号下逐阶求导至 $m$ 阶，得到 $h_{ij} \in C^{m}$（比 $f$ 少两阶光滑度）。由 `thm.mixed-partials`，$h_{ij} = h_{ji}$。并

> 续见 proofs/imp.morse-lemma.8.md
