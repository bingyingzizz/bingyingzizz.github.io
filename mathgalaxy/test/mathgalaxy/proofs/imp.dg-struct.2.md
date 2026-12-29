# $\mathrm{d}^{2}=0$ 给出两条结构方程
`imp.dg-struct` · 推出 · strong 边 · 根 `../`

`def.moving-frame` 活动标架 + `def.connection-form` 联络形式 + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.exterior-graded-product` 外积的良定义与分次交换律 → `thm.structure-equations` 结构方程

**第二式。** 若标架为 $C^2$，则 $\mathrm d^2 e_j=0$，且 $\omega^i_{\ j}$ 为 $C^1$。固定 $j$，对同一展开式求导得
$$\begin{aligned}
0&=\sum_k\bigl((\mathrm d\omega^k_{\ j})e_k-\omega^k_{\ j}\wedge\mathrm de_k\bigr)\\
&=\sum_i\Bigl(\mathrm d\omega^i_{\ j}-\sum_k\omega^k_{\ j}\wedge\omega^i_{\ k}\Bigr)e_i.
\end{aligned}$$
由 `prop.exterior-graded-product`，交换两个一形式使楔积变号。再比较各 $e_i$ 的系数，即得 $\mathrm d\omega^i_{\ j}+\sum_k\omega^i_{\ k}\wedge\omega^k_{\ j}=0$。
