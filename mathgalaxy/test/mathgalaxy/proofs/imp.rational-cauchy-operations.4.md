# 用有界性控制乘积，用尾项估计确定符号
`imp.rational-cauchy-operations` · 推出 · strong 边 · 根 `../`

`def.cauchy-null` Cauchy 列与零列 + `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.rational-cauchy-operations` 有理 Cauchy 列的运算与符号

**第 4 条。** 当 $m,n\ge N$ 时，$|x_m|,|x_n|\ge\delta$，故
$$|z_m-z_n|=\frac{|x_n-x_m|}{|x_m|\,|x_n|}\le\frac{|x_m-x_n|}{\delta^2}.$$
由 $x$ 的 Cauchy 条件，$(z_n)$ 是 Cauchy 列。当 $n\ge N$ 时 $x_nz_n=1$，所以 $xz$ 与常数列 $(1,1,1,\ldots)$ 之差从第 $N$ 项起为零，是零列。∎
