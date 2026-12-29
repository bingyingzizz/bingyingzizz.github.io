# 用 $\varepsilon$ 分配与尾段有界性估计误差
`imp.limit-arithmetic` · 推出 · strong 边 · 根 `../`

`def.function-limit` 函数极限 + `def.sequence-limit` 数列极限 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.limit-arithmetic` 极限的四则运算与保序性

取 $\varepsilon = (A - B) / 2$，则对定义域中充分靠近 $x_0$ 且不等于 $x_0$ 的点有 $f(x) > A - \varepsilon = B + \varepsilon > g(x)$。因 $x_0$ 是聚点，这样的点存在，与 $f \le g$ 矛盾。

故 $A \le B$。

**(v) 绝对值。** 由 $|\,|f(x)| - |A|\,| \le |f(x) - A|$（三角不等式的变形）直接得到。

> 「保序性」之所以结论是 $\le$ 而不是 $<$，看证明的最后一步就明白了：反证法只排除了 $A > B$。
