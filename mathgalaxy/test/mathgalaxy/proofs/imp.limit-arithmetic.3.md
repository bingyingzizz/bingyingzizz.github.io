# 用 $\varepsilon$ 分配与尾段有界性估计误差
`imp.limit-arithmetic` · 推出 · strong 边 · 根 `../`

`def.function-limit` 函数极限 + `def.sequence-limit` 数列极限 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.limit-arithmetic` 极限的四则运算与绝对值

$$\Bigl| \frac{1}{g(x)} - \frac{1}{B} \Bigr| = \frac{|g(x) - B|}{|g(x)|\,|B|} \le \frac{2}{|B|^{2}}\,|g(x) - B|$$

右端趋零，故倒数的极限等于原极限的倒数。再用乘法即得商的极限。

**(iv) 绝对值。** 由 $|\,|f(x)| - |A|\,| \le |f(x) - A|$（三角不等式的变形）直接得到。

> 商法则要求分母的极限非零，并保证分母最终不为零。
