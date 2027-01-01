# 以 Riemann 函数的 Lebesgue 平方可积性作特例转换
`imp.trigonometric-polynomial-l2-riemann-specialization` · 推出 · strong 边 · 根 `../`

`prop.trigonometric-polynomial-l2-circle-density` 三角多项式在圆周 L² 中的稠密性 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integrable-examples` 哪些函数可积 → `prop.trigonometric-polynomial-l2-density` 三角多项式对圆周上 Riemann 可积函数的均方逼近

对给定的 Riemann 可积复值周期函数 $f$ 的实部、虚部分别用 `prop.riemann-implies-lebesgue`，得可测性。因 $f$ 有界且圆周归一化测度为一，故确定 $L^2(\mathbb T)$ 元素。应用 `prop.trigonometric-polynomial-l2-circle-density`，得到所需三角多项式。三角多项式的两个分量连续，故由 `prop.integrable-examples` Riemann 可积；再由 `prop.riemann-product` 与 `prop.integral-linear`，差的模平方 Riemann 可积。由 

> 续见 proofs/imp.trigonometric-polynomial-l2-riemann-specialization.2.md
