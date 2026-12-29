# Cauchy 中值定理 $\implies$ L'Hôpital 法则
`imp.lhopital` · 推出 · strong 边 · 根 `../`

`thm.cauchy-mvt` Cauchy 中值定理 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.function-limit-onesided` 单侧极限 → `thm.lhopital` L'Hôpital 法则

**两函数均趋于零。** 补定义 $f(x_0)=g(x_0)=0$，则 $f,g$ 在以 $x,x_0$ 为端点的闭区间上连续。由 Cauchy 中值定理，$g(x)\ne g(x_0)=0$，且

$$\frac{f(x)}{g(x)}=\frac{f(x)-f(x_0)}{g(x)-g(x_0)}=q(\xi),$$

> 续见 proofs/imp.lhopital.3.md
