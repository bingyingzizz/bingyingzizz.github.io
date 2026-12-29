# Cauchy 列的等价类 $\implies$ 完备有序域
`imp.real-ordered-field` · 推出 · strong 边 · 根 `../`

`def.real` 实数系 ℝ + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.induction` 归纳原理与递推定义 → `thm.real-ordered-field` ℝ 是完备有序域

**③ 序良定义 + 全序。** 由 `prop.rational-cauchy-operations` 第 3 条，一个有理 Cauchy 列要么是零列，要么从某项起不小于某个正有理数，要么从某项起不大于某个负有理数。三种情形恰有一种成立，等价的列属于同一种情形。故「$> 0$」与代表元无关，对 $[y_n-x_n]$ 应用这一结论，便知任意两个实数可比。

序与运算的相容性（$\alpha \le \beta \implies \alpha + \gamma \le \beta + \gamma$；$\alpha \ge 0, \beta \ge 0 \implies \alpha\beta \ge 0$）由作差及正元的和、积仍有最终正有理下界得出。正元对加法封闭也给出序的传递性。

> 续见 proofs/imp.real-ordered-field.4.md
