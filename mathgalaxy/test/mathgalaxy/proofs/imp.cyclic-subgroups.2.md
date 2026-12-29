# 寻找落入子群的最小正指数
`imp.cyclic-subgroups` · 推出 · strong 边 · 根 `../`

`prop.cyclic-model` 循环子群与元素的阶 + `thm.int-division` 整数的带余除法 + `prop.nat-well-order` 自然数的良序性 → `prop.cyclic-subgroups` 循环群的子群

有限情形下 $n\in D$，故 $d\mid n$。由循环子群与元素的阶的关系，$g^{dm}=e$ 恰好当 $n\mid dm$，即 $n/d\mid m$。所以 $H$ 的阶为 $n/d$，也就从 $H$ 的阶唯一确定了 $d$。

> 循环群的每个子群都循环。若 $G=\langle g\rangle$ 的阶为 $n<\infty$，则每个子群唯一写成 $\langle g^d\rangle$，其中 $d$ 是 $n$ 的正因子，其阶为 $n/d$。
