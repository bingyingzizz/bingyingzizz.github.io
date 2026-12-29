# $\mathrm{d}^{2}=0$ 给出两条结构方程
`imp.dg-struct` · 推出 · strong 边 · 根 `../`

`def.moving-frame` 活动标架 + `def.connection-form` 联络形式 + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.exterior-graded-product` 外积的良定义与分次交换律 → `thm.structure-equations` 结构方程

在参数域 $U$ 上，向量值形式按环境空间的固定标准基逐分量取外微分。以下两次计算都使用 `prop.exterior-derivative-laws`。

**第一式。** $r$ 为 $C^2$，所以 $\mathrm d^2r=0$。标架为 $C^1$，故 $\omega^i=\langle\mathrm dr,e_i\rangle$ 也是 $C^1$。对 $\mathrm dr=\sum_j\omega^j e_j$ 用分次乘积法则，因 $\omega^j$ 的次数为一，第二项带负号：
$$\begin{aligned}
0&=\sum_j\bigl((\mathrm d\omega^j)e_j-\omega^j\wedge\mathrm de_j\bigr)\\
&=\sum_i\Bigl(\mathrm d\omega^i-\sum_j\omega^j\wedge\omega^i_{\ j}\Bigr)e_i.
\end{aligned}$$
末步代入 $\mathrm de_j=\sum_i\omega^i_{\ j}e_i$。逐点比较标架分量，括号内的二形式都为零。

> 续见 proofs/imp.dg-struct.2.md
