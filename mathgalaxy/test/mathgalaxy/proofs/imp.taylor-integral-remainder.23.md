# 归纳并逐次分部积分
`imp.taylor-integral-remainder` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integration-by-parts` 分部积分 + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.integrable-examples` 哪些函数可积 + `def.higher-derivative` 高阶导数与 C^k + `def.factorial` 阶乘 + `thm.induction` 归纳原理与递推定义 + `prop.continuous-arithmetic` 连续函数的运算 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.taylor-integral-remainder` Taylor 公式（积分余项）

$$\int_{x_0}^{x}(x-t)^{n-1}f^{(n)}(t)\,dt=\frac{(x-x_0)^n}{n}f^{(n)}(x_0)+\frac1n\int_{x_0}^{x}(x-t)^{n}f^{(n+1)}(t)\,dt.$$

> 续见 proofs/imp.taylor-integral-remainder.24.md
