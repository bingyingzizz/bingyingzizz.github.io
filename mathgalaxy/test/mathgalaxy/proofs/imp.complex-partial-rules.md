# 复偏导数的定义 $\implies$ 运算法则
`imp.complex-partial-rules` · 推出 · strong 边 · 根 `../`

`def.complex-partial` 复偏导数 + `prop.wirtinger-expansion` Wirtinger 导数与实微分 → `prop.complex-partial-rules` 复偏导数的运算法则

两种复偏导都是实坐标偏导的常系数复线性组合。实坐标偏导与乘复常数交换并满足乘积法则，按定义取线性组合后仍然成立，故得 (2)、(4)。取共轭时，实坐标偏导与共轭交换，而虚数单位变号，故两种算子互换，得到 (3)。

**(1) 坐标。** $z = x + iy$ 给出 $z_x = 1$、$z_y = i$，故 $\partial z/\partial z = \frac{1}{2}(1 - i \cdot i) = \frac{1}{2}(1 + 1) = 1$，$\partial z/\partial \bar z = \frac{1}{2}(1 + i \cdot i) = 0$；

$\bar z = x - iy$ 给出 $\bar z_x = 1$、$\bar z_y = -i$，同样算得 $\partial \bar z/\partial \bar z = 1$、$\partial \bar z/\partial z = 0$。

**(5) 复合。** 设 $w = f(z)$，由 $g$ 的实可微性

> 续见 proofs/imp.complex-partial-rules.2.md
