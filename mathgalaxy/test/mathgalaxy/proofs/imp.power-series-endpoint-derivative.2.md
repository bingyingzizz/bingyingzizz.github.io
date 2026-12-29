# 对导数级数用闭区间一致收敛，再取单侧导数
`imp.power-series-endpoint-derivative` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.uniform-limit-derivative` 导数与极限交换 + `prop.continuous-arithmetic` 连续函数的运算 + `thm.derivative-rules` 求导法则 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `prop.power-series-endpoint-derivative` 导数级数在端点收敛时的单侧导数

设 $P_N$ 为原级数到 $N$ 次的部分和。由求导法则对次数归纳，$P_N'$ 正是导数级数到 $N-1$ 次的部分和，由连续函数的运算法则知它连续。又 $P_N(x_0)=a_0$，故一致极限的求导定理保证 $P_N$ 一致收敛且和函数的导数为 $T$。端点取区间内的单侧导数，因此 $b>x_0$ 时取左导数，$b<x_0$ 时取右导数。

> 续见 proofs/imp.power-series-endpoint-derivative.3.md
