# Lebesgue 判据 $\implies$ Riemann 积分是 Lebesgue 积分的特例
`imp.riemann-implies-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测 + `def.integrable` 可积 / L¹ + `thm.darboux-criterion` Darboux 判据 + `thm.completion` 测度完备化定理 + `def.integral-simple` 简单函数的积分 + `def.integral-nonneg` 非负函数的积分 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 → `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积

反之，在 $[0,1]$ 上有理数集的示性函数 Lebesgue 积分为零，因为有理数集可数。每段都含有理数与无理数，所以下和恒为零、上和恒为一，该函数不 Riemann 可积。

> 这里用的是区间阶梯函数。写成各段互不相交的形式后，积分为 $\sum c_j m(E_j)$，其中 $m(E_j)$ 是第 $j$ 段的长度。一般可测简单函数未必 Riemann 可积。
