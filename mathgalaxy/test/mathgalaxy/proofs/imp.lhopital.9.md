# Cauchy 中值定理 $\implies$ L'Hôpital 法则
`imp.lhopital` · 推出 · strong 边 · 根 `../`

`thm.cauchy-mvt` Cauchy 中值定理 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.function-limit-onesided` 单侧极限 → `thm.lhopital` L'Hôpital 法则

若 $L=+\infty$，任给 $M>0$，先选 $y$ 使它与 $x_0$ 之间处处有 $q>2(M+1)$，再取 $x$ 充分靠近 $x_0$，使括号大于 $1/2$、末项绝对值小于 $1$，即得 $f(x)/g(x)>M$。若 $L=-\infty$，对 $-f$ 应用这

> 续见 proofs/imp.lhopital.10.md
