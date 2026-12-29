# 用 $\varepsilon$ 分配与尾段有界性估计误差
`imp.limit-arithmetic` · 推出 · strong 边 · 根 `../`

`def.function-limit` 函数极限 + `def.sequence-limit` 数列极限 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.limit-arithmetic` 极限的四则运算与保序性

**(iii) 倒数。** 由 $B \ne 0$，取 $\delta_0$ 使 $0 < |x - x_0| < \delta_0$ 时 $|g(x) - B| < |B| / 2$，于是 $|g(x)| > |B| / 2$，从而

$$\Bigl| \frac{1}{g(x)} - \frac{1}{B} \Bigr| = \frac{|g(x) - B|}{|g(x)|\,|B|} \le \frac{2}{|B|^{2}}\,|g(x) - B|$$

右端趋零，故倒数的极限等于原极限的倒数。再用乘法即得商的极限。

**(iv) 保序性。** 设 $f(x) \le g(x)$ 在去心邻域上成立而 $A > B$。

> 续见 proofs/imp.limit-arithmetic.4.md
