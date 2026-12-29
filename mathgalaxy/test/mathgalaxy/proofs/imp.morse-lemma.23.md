# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 → `thm.morse-lemma` Morse 引理

$f(x) = x^{\mathsf T}h(0)\,x + o(|x|^{2})$（$h$ 连续）；另一方面 $u(x) = Du(0)x + o(|x|)$，$f(x) = (Du(0)x)^{\mathsf T}\operatorname{diag}(\varepsilon)(Du(0)x) + o(|x|^{2})$。两个二次型

> 续见 proofs/imp.morse-lemma.24.md
