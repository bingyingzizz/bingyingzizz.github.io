# Cauchy 中值定理 $\implies$ L'Hôpital 法则
`imp.lhopital` · 推出 · strong 边 · 根 `../`

`thm.cauchy-mvt` Cauchy 中值定理 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.function-limit-onesided` 单侧极限 → `thm.lhopital` L'Hôpital 法则

其中 $\xi$ 严格介于 $x$ 与 $x_0$ 之间，故 $0<|\xi-x_0|<|x-x_0|$。令 $x$ 从指定一侧趋于 $x_0$，由 $q$ 的单侧极限即得 $f(x)/g(x)\to L$，$L$ 为正负无穷时也一样。

> 续见 proofs/imp.lhopital.4.md
