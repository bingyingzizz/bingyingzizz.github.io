# 从阶梯函数经连续周期函数过渡到三角多项式
`imp.trigonometric-polynomial-l2-density` · 推出 · strong 边 · 根 `../`

`prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.darboux-criterion` Darboux 判据 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-density` 三角多项式对圆周上 Riemann 可积函数的均方逼近

**把给定的函数视为平方可积函数。** 对 $f$ 的实部和虚部分别用 `prop.riemann-implies-lebesgue`，知 $f$ 可测。它有界且圆周的归一化测度为 $1$，故确定一个 $L^2(\mathbb T)$ 元素。

以下取给定的点值代表元，记 $\operatorname{osc}_I f=\sup_I f-\inf_I f$（实值情形）。

> 续见 proofs/imp.trigonometric-polynomial-l2-density.2.md
