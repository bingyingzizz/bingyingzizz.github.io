# 用有界性控制乘积，用尾项估计确定符号
`imp.rational-cauchy-operations` · 推出 · strong 边 · 根 `../`

`def.cauchy-null` Cauchy 列与零列 + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号

**第 2 条。** 同样有
$$|(x_n+y_n)-(x'_n+y'_n)|\le|x_n-x'_n|+|y_n-y'_n|,$$
$$|x_ny_n-x'_ny'_n|\le|x_n|\,|y_n-y'_n|+|y'_n|\,|x_n-x'_n|\le M\bigl(|y_n-y'_n|+|x_n-x'_n|\bigr).$$
$(x_n-x'_n)$ 与 $(y_n-y'_n)$ 是零列，所以左端给出的两列也是零列。

> 续见 proofs/imp.rational-cauchy-operations.3.md
