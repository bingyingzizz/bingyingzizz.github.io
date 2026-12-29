# 取公共尾段，同时控制上下两侧
`imp.squeeze` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.function-limit` 函数极限 → `thm.squeeze` 夹逼定理

**函数版。** 以下自变量都取自 $D$。记夹逼不等式成立的去心邻域半径为 $\delta_0$。由 $g$ 的极限，存在 $\delta_1 > 0$，使 $0<|x-x_0|<\delta_1$ 时 $g(x)>L-\varepsilon$。由 $h$ 的极限，存在 $\delta_2>0$，使 $0<|x-x_0|<\delta_2$ 时 $h(x)<L+\varepsilon$。取 $\delta = \min\{\delta_0, \delta_1, \delta_2\}$，则 $0<|x-x_0|<\delta$ 时 $L-\varepsilon<g(x)\le f(x)\le h(x)<L+\varepsilon$，即 $|f(x)-L|<\varepsilon$。∎

> 两侧的共同极限已知。用极限定义和次序即可证明中间量收敛，无需完备性。
