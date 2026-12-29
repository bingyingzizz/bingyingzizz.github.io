# 用有界性控制乘积，用尾项估计确定符号
`imp.rational-cauchy-operations` · 推出 · strong 边 · 根 `../`

`def.cauchy-null` Cauchy 列与零列 + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号

由 `prop.rational-cauchy-classes`，取正有理数 $M$ 使 $|x_n|,|y_n|\le M$ 对一切 $n$ 成立，讨论第 2 条时还要求 $|x'_n|,|y'_n|\le M$。以下 $\varepsilon$ 表示任意正有理数。

**第 1 条。** $-x$ 的各项之差与 $x$ 的绝对值相同。对和与积分别有
$$|(x_m+y_m)-(x_n+y_n)|\le|x_m-x_n|+|y_m-y_n|,$$
$$|x_my_m-x_ny_n|\le|x_m|\,|y_m-y_n|+|y_n|\,|x_m-x_n|\le M\bigl(|y_m-y_n|+|x_m-x_n|\bigr).$$
取两列各自的阈值中较大者，使尾部的 $|x_m-x_n|$ 与 $|y_m-y_n|$ 都小于 $\varepsilon/2$ 和 $\varepsilon/(2M)$ 中较小的一个，右端便都小于 $\varepsilon$。

> 续见 proofs/imp.rational-cauchy-operations.2.md
