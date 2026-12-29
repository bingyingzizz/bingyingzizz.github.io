# Cauchy 中值定理 $\implies$ L'Hôpital 法则
`imp.lhopital` · 推出 · strong 边 · 根 `../`

`thm.cauchy-mvt` Cauchy 中值定理 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.function-limit-onesided` 单侧极限 → `thm.lhopital` L'Hôpital 法则

**$|g(x)|\to\infty$。** 取靠近 $x_0$ 的固定点 $y$，再令 $x$ 介于 $x_0$ 与 $y$ 之间且 $g(x)\ne0$。由 Cauchy 中值定理，某个介于 $x,y$ 之间的 $\xi$ 满足 $f(x)-f(y)=q(\xi)(g(x)-g(y))$，除以 $g(x)$ 得

> 续见 proofs/imp.lhopital.5.md
