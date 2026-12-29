# Cauchy 列的等价类 $\implies$ 完备有序域
`imp.real-ordered-field` · 推出 · strong 边 · 根 `../`

`def.real` 实数系 ℝ + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.induction` 归纳原理与递推定义 → `thm.real-ordered-field` ℝ 是完备有序域

固定 $n$，所有后续端点都在 $[a_n,b_n]$ 中，由正性的定义可知 $a_n\le\alpha\le b_n$。若某个 $x\in S$ 大于 $\alpha$，由稠密性可取正有理数 $q<x-\alpha$。取区间长度小于 $q$，则 $b_n\le\alpha+(b_n-a_n)<x$，矛盾。若 $y<\alpha$，同样可取区间长度小于 $\alpha-y$，于是 $y<a_n$。因 $a_n$ 不是上界，$y$ 也不是上界。所以 $\alpha=\sup S$。
