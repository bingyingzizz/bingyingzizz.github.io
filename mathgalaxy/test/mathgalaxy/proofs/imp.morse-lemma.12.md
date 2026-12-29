# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 → `thm.morse-lemma` Morse 引理

设已有 $k < n$。矩阵 $H(0)$ 可逆，所以二次型 $q(v) = v^{\mathsf T} H(0)\, v$ 不恒为零，取 $v$ 使 $q(v) \ne 0$，对后 $n - k$ 个坐标作常系数线性变换，使 $v$ 成为第

> 续见 proofs/imp.morse-lemma.13.md
