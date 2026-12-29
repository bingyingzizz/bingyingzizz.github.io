# 利用指数的正性、单调性和介值定理
`imp.exp-real-range` · 推出 · strong 边 · 根 `../`

`def.exp-function` 指数函数 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.derivative-monotone` 导数符号 ⟹ 单调性 + `thm.ivt` 介值定理 → `prop.exp-real-range` 实指数函数的单调性与值域

对实数 $t$，`def.exp-function` 的级数由 `prop.exp-convergence` 绝对收敛，各项均为实数。由 `prop.exp-properties`，$\exp(t)=(\exp(t/2))^2$ 且 $\exp(t)\exp(-t)=1$，故 $\exp(t)>0$。

将复差商限制为实增量，得实导数 $(\exp t)'=\exp t>0$。由 `prop.differentiable-implies-continuous` 和 `prop.derivative-monotone`，实指数函数连续且严格递增，因而是单射。

> 续见 proofs/imp.exp-real-range.2.md
