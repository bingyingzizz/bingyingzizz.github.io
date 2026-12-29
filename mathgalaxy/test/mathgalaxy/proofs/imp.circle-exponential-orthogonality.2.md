# 按频率之差计算一个周期的积分
`imp.circle-exponential-orthogonality` · 推出 · strong 边 · 根 `../`

`prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 → `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性

被积函数是 $e_m$，其中 $m=j-k$。当 $m=0$ 时它恒为 $1$。当 $m\ne0$ 时，由复指数的导数公式得 $e_m'=(2\pi im/L)e_m$，故 $Le_m/(2\pi im)$ 是周期原函数。$e_m$ 的两个分量连续有界，故它们可积。对实部和虚部分别用 `thm.ftc-riemann-part2` 得积分为零。连续性和 `prop.riemann-implies-lebesgue` 保证两种积分给出同一结果。
