# 归纳并逐次分部积分
`imp.taylor-integral-remainder` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integration-by-parts` 分部积分 + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.integrable-examples` 哪些函数可积 + `def.higher-derivative` 高阶导数与 C^k + `def.factorial` 阶乘 + `thm.induction` 归纳原理与递推定义 + `prop.continuous-arithmetic` 连续函数的运算 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.taylor-integral-remainder` Taylor 公式（积分余项）

，第二项就是所求余项。∎

> **结论。**

设 $a<b$，$n\ge0$ 为整数，实值函数 $f\in C^{n+1}([a,b])$，端点取单侧导数。则对任意 $x_0,x\in[a,b]$，

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}\,(x-x_0)^{k}+\frac1{n!}\int_{x_0}^{x}(x-t)^{n}f^{(n+1)}(t)\,dt.$$

当 $x<x_0$ 时，积分按 $\int_{x_0}^{x}=-\int_{x}^{x_0}$ 理解。右边最后一项叫**积分余项**。
