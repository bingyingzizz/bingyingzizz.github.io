# Cauchy 列的等价类 $\implies$ 完备有序域
`imp.real-ordered-field` · 推出 · strong 边 · 根 `../`

`def.real` 实数系 ℝ + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.induction` 归纳原理与递推定义 → `thm.real-ordered-field` ℝ 是完备有序域

记 $\mathcal{C}$ 为有理 Cauchy 列的全体。下面把 $\mathbb{R} := \mathcal{C}/\sim$ 逐条查一遍。

**① 运算良定义。** 由 `prop.rational-cauchy-classes`，$\sim$ 是等价关系。由 `prop.rational-cauchy-operations` 第 1、2 条，有理 Cauchy 列的逐项和与逐项积仍是有理 Cauchy 列，所得的类与代表元无关。

> 续见 proofs/imp.real-ordered-field.2.md
