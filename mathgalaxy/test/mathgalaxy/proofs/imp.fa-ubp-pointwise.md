# 共鸣定理 $\implies$ 逐点极限的范数界
`imp.fa-ubp-pointwise` · 推出 · strong 边 · 根 `../`

`thm.ubp` 共鸣定理 + `prop.operator-norm` 算子范数与最小有界常数 + `def.limsup-liminf` 数列的上、下极限 + `prop.limsup-criterion` 上下极限与数列收敛 + `def.norm` 范数 + `def.pointwise-convergence` 逐点收敛 + `def.bounded-operator` 有界线性算子 → `cor.ubp-pointwise-limit` 逐点极限的范数界

设 $u_n \in B(E, F)$ 逐点收敛到 $u$。

**线性。** 对 $x,y\in E$、标量 $\alpha,\beta$：$u(\alpha x+\beta y)=\lim_{n\to\infty}u_n(\alpha x+\beta y)=\alpha\lim_{n\to\infty}u_nx+\beta\lim_{n\to\infty}u_ny=\alpha ux+\beta uy$。

**一致有界。** 对每个 $x$，收敛向量列 $(u_nx)$ 有界（尾项与极限的距离至多 $1$，有限个首项另取上界），故 $\sup_n\|u_nx\|<\infty$。由共鸣定理，$C:=\sup_n\|u_n\|<\infty$。

> 续见 proofs/imp.fa-ubp-pointwise.2.md
