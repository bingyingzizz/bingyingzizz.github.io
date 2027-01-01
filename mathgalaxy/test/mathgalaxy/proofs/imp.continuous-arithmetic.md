# 连续的定义 + 极限四则运算 $\implies$ 连续函数的运算
`imp.continuous-arithmetic` · 推出 · strong 边 · 根 `../`

`def.metric-continuity` 度量空间的连续 + `def.function-limit` 函数极限 + `def.limit-point` 聚点 + `prop.limit-arithmetic` 极限的四则运算与绝对值 → `prop.continuous-arithmetic` 连续函数的运算

若 $x_0$ 不是 $D$ 的聚点，取充分小的邻域就只需比较 $x_0$ 处的函数值，各结论都成立。否则，连续等价于 $\lim_{x \to x_0} f(x) = f(x_0)$，因为在 $x_0$ 本身误差为零。由 `prop.limit-arithmetic` 即得和、差、数乘、积与绝对值的结论。

**商。** 由 $g(x_0) \ne 0$ 与保号性，$g$ 在 $x_0$ 附近不为零，再用极限的商法则。

**复合。** 给定 $\varepsilon > 0$。

$g$ 在 $y_0 := f(x_0)$ 连续，故存在 $\eta > 0$ 使 $|y - y_0| < \eta \implies |g(y) - g(y_0)| < \varepsilon$。

$f$ 在 $x_0$ 连续，故存在 $\delta > 0$ 使 $|x - x_0| < \delta \implies |f(x) - f(x_0)| < \eta$。

> 续见 proofs/imp.continuous-arithmetic.2.md
