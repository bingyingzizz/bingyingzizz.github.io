# 共鸣定理 $\implies$ 逐点极限的范数界
`imp.fa-ubp-pointwise` · 推出 · strong 边 · 根 `../`

`thm.ubp` 共鸣定理 + `prop.operator-norm` 算子范数与最小有界常数 + `def.limsup-liminf` 数列的上、下极限 + `prop.limsup-criterion` 上下极限与数列收敛 + `def.norm` 范数 + `def.pointwise-convergence` 逐点收敛 + `def.bounded-operator` 有界线性算子 → `cor.ubp-pointwise-limit` 逐点极限的范数界

**范数界。** 由反三角不等式，$\|u_nx\|\to\|ux\|$。若 $\|x\|\le1$，则 $\|u_nx\|\le\|u_n\|$。两边在每个尾部取下确界，不等号方向不变。由下极限的定义和收敛数列的下极限等于极限，
$$\|ux\|=\liminf_{n\to\infty}\|u_nx\|\le\liminf_{n\to\infty}\|u_n\|\le C.$$
故 $u$ 在闭单位球上有界，取上确界得到 $\|u\|\le\liminf_{n\to\infty}\|u_n\|$。

> 逐点极限已在 $F$ 中存在，因而不需要再假设 $F$ 完备。
