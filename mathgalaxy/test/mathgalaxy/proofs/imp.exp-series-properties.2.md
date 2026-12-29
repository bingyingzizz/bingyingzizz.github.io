# Cauchy 乘积与原点处的差商
`imp.exp-series-properties` · 推出 · strong 边 · 根 `../`

`def.exp-function` 指数函数 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `thm.series-product` Cauchy 乘积 + `thm.binomial` 二项式定理 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `def.holomorphic` 全纯函数 + `def.binomial-coefficient` 二项式系数 + `def.factorial` 阶乘 + `prop.complex-field` 复数域与模的乘法性 → `prop.exp-properties` 指数函数的加法公式与复导数

这里先以绝对收敛级数的模估计控制余项，再用 $|h|^{n-1}\le |h|$（$n\ge2$）。取 $z=1$ 的指数级数可知右端的常数因子有限，故右端趋于零。由加法公式，$\exp$ 在 $z$ 的差商等于 $\exp z$ 乘以 $(\exp h-1)/h$，故复导数为 $\exp z$。
