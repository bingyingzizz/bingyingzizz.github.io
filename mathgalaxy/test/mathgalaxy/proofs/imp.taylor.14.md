# 反复应用 Rolle 定理得到 Lagrange 余项
`imp.taylor` · 推出 · strong 边 · 根 `../`

`thm.rolle` Rolle 中值定理 + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.continuous-arithmetic` 连续函数的运算 + `def.derivative` 导数 + `def.higher-derivative` 高阶导数与 C^k + `def.factorial` 阶乘 → `thm.taylor` Taylor 公式

$0=f^{(n+1)}(\xi)-(n+1)!M$，将 $M$ 代回即得公式。∎

> **结论。**

设 $a<b$，$n\ge0$ 为整数，实值函数 $f$ 在 $[a, b]$ 上有 $n$ 阶连续导数（端点取单侧导数）、在 $(a, b)$ 内 $n+1$ 阶可导，取 $x_0 \in [a, b]$。则对每个 $x \in [a, b]$，$x \ne x_0$，存在严格介于 $x_0$ 与 $x$ 之间的 $\xi$，使

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^{k} + \frac{f^{(n+1)}(\xi)}{(n+1)!}\,(x - x_0)^{n+1}$$

右边第二项叫 **Lagrange 余项**。

每步使用两个不同的零点：固定的 $x_0$ 与上一步找到的点。高阶导数在 $x_0$ 消失保证这一过程能继续。
