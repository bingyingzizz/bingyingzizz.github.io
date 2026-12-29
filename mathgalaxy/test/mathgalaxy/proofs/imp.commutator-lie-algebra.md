# 展开双重交换子，按三重乘积配对相消
`imp.commutator-lie-algebra` · 推出 · strong 边 · 根 `../`

`def.lie-algebra` Lie 代数 + `def.algebra-over-ring` 环上的代数 → `prop.commutator-lie-algebra` 交换子 Lie 代数

$A$ 的乘法双线性，故 $[\cdot,\cdot]$ 实双线性。又 $[b,a]=ba-ab=-[a,b]$，所以反称。

由结合律，三重乘积不必加括号。于是
$$\begin{aligned}[a,[b,c]]&=abc-acb-bca+cba,\\ [b,[c,a]]&=bca-bac-cab+acb,\\ [c,[a,b]]&=cab-cba-abc+bac.\end{aligned}$$
右边共十二项，六种排列的乘积各出现两次且符号相反，故三式之和为零。这就是 Jacobi 恒等式。

若子空间 $W$ 对交换子封闭，则括号限制为 $W\times W\to W$，上述恒等式对 $W$ 中的元素仍然成立。∎
