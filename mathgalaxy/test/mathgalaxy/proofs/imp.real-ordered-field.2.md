# Cauchy 列的等价类 $\implies$ 完备有序域
`imp.real-ordered-field` · 推出 · strong 边 · 根 `../`

`def.real` 实数系 ℝ + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.induction` 归纳原理与递推定义 → `thm.real-ordered-field` ℝ 是完备有序域

**② 域公理。** 结合、交换、分配都是逐项验证后取等价类（$\mathbb{Q}$ 满足，$\mathcal{C}$ 对 $+$、$\cdot$ 封闭）。零元 $0:=[(0,0,0,\ldots)]$，加法逆元逐项取负，零和一不等，因为常数一列不趋于零。乘法单位元为 $1 := [(1,1,1,\ldots)]$。若 $[x]\ne0$，则 $x$ 不是零列，`prop.rational-cauchy-operations` 第 4 条给出有理 Cauchy 列 $z$ 使 $[x][z]=1$。故每个非零元可逆。

> 续见 proofs/imp.real-ordered-field.3.md
