# 导数定义 $\implies$ 可导蕴含连续
`imp.differentiable-continuous` · 推出 · strong 边 · 根 `../`

`def.derivative` 导数 + `def.metric-continuity` 度量空间的连续 + `prop.complex-field` 复数域与模的乘法性 + `prop.complex-triangle` 模长的三角不等式 → `prop.differentiable-implies-continuous` 可导 ⟹ 连续

对 $x \ne x_0$，

$$f(x) - f(x_0) = \frac{f(x) - f(x_0)}{x - x_0}\,(x - x_0).$$

由可导性，存在 $r>0$，使 $x\in I$ 且 $0<|x-x_0|<r$ 时，第一个因子与 $f'(x_0)$ 之差的模小于一。由模长的三角不等式和模的乘法性，

$$|f(x)-f(x_0)|\le (|f'(x_0)|+1)|x-x_0|.$$

在 $x=x_0$ 时此式也成立。任给 $\varepsilon>0$，取 $\delta=\min\{r,\varepsilon/(|f'(x_0)|+1)\}$ 就得到 $|f(x)-f(x_0)|\to0$，即 $f(x) \to f(x_0)$。

> **结论。**

设 $I$ 为非退化实区间，$f:I\to\mathbb C$。若 $f$ 在 $x_0\in I$ 可导，则 $f$ 在 $x_0$ 连续。若 $x_0$ 是区间的端点，导数和连续性都从区间内单侧理解。
