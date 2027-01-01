# 若极限次序颠倒，用半个差距选误差导出矛盾
`imp.limit-order-preservation` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.function-limit` 函数极限 + `def.function-limit-onesided` 单侧极限 → `prop.limit-order-preservation` 极限的保序性

**数列。** 若结论不成立，即 $x>y$，取 $\varepsilon=(x-y)/2>0$。由两个有限极限的定义，存在 $N_1,N_2$，当 $n\ge\max(N_0,N_1,N_2)$ 时，
$$x_n>x-\varepsilon=y+\varepsilon>y_n,$$
与最终成立的 $x_n\le y_n$ 矛盾。

> 续见 proofs/imp.limit-order-preservation.2.md
