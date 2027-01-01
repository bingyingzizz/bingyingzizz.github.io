# 用 $\varepsilon$ 分配与尾段有界性估计误差
`imp.limit-arithmetic` · 推出 · strong 边 · 根 `../`

`def.function-limit` 函数极限 + `def.sequence-limit` 数列极限 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.limit-arithmetic` 极限的四则运算与绝对值

以函数版为例，自变量都取自 $f,g$ 的共同定义域（数列版把去心邻域换成从 $N$ 起的尾段，多个半径 $\delta$ 取最小改为多个起点取最大），记 $A = \lim_{x \to x_0} f(x)$，$B = \lim_{x \to x_0} g(x)$，给定 $\varepsilon > 0$。

**(i) 加法。** 取 $\delta_1, \delta_2$ 分别使 $0 < |x - x_0| < \delta_1$ 时 $|f(x) - A| < \varepsilon / 2$、$0 < |x - x_0| < \delta_2$ 时 $|g(x) - B| < \varepsilon / 2$。

取 $\delta = \min\{\delta_1, \delta_2\}$，则

$$|(f + g)(x) - (A + B)| \le |f(x) - A| + |g(x) - B| < \varepsilon$$

> 续见 proofs/imp.limit-arithmetic.2.md
