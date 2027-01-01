# 导数定义 + 极限四则运算 $\implies$ 求导法则
`imp.derivative-rules` · 推出 · strong 边 · 根 `../`

`def.derivative` 导数 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.continuous-arithmetic` 连续函数的运算 → `thm.derivative-rules` 求导法则

$(g \circ f)'(x_0) = g'(f(x_0))f'(x_0)$。

> **结论。**

设 $I$ 为非退化实区间，$x_0\in I$，$f,g:I\to\mathbb R$ 在 $x_0$ 可导，$c \in \mathbb{R}$。在区间端点取相应的单侧导数。则

$$(f \pm g)'(x_0) = f'(x_0) \pm g'(x_0), \qquad (cf)'(x_0) = c\,f'(x_0),$$

$$(fg)'(x_0) = f'(x_0)\,g(x_0) + f(x_0)\,g'(x_0),$$

$$\left(\frac{f}{g}\right)'(x_0) = \frac{f'(x_0)\,g(x_0) - f(x_0)\,g'(x_0)}{g(x_0)^{2}} \quad (g(x_0) \ne 0),$$

对于复合函数，设 $J$ 也是非退化实区间，$f:I\to J$ 在 $x_0$ 可导，$g:J\to\mathbb R$ 在 $f(x_0)$ 可导，则

$$(g \circ f)'(x_0) = g'(f(x_0))\,f'(x_0).$$
