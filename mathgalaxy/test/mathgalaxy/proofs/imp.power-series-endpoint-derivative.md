# 对导数级数用闭区间一致收敛，再取单侧导数
`imp.power-series-endpoint-derivative` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.uniform-limit-derivative` 导数与极限交换 + `prop.continuous-arithmetic` 连续函数的运算 + `thm.derivative-rules` 求导法则 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `prop.power-series-endpoint-derivative` 导数级数在端点收敛时的单侧导数

先设系数为实数。由收敛半径定理，导数级数在 $b$ 收敛，其半径至少是 $|b-x_0|$。因此它在 $x_0$ 与 $b$ 之间的开区间及中心也收敛。由幂级数在闭区间上的一致收敛定理，它在整个闭区间上一致收敛到 $T$。

> 续见 proofs/imp.power-series-endpoint-derivative.2.md
