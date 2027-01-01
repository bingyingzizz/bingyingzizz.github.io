# 闭区间 Riemann 函数的零延拓特例
`imp.riemann-lebesgue-l1-specialization` · 推出 · strong 边 · 根 `../`

`thm.riemann-lebesgue-l1` L¹ 函数的 Riemann–Lebesgue 引理 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 → `thm.riemann-lebesgue` Riemann–Lebesgue 引理

若 $a=b$，积分恒为零。若 $a<b$，对给定 Riemann 可积函数的实部、虚部分别用 `prop.riemann-implies-lebesgue`，在区间外补零，得到 $L^1(\mathbb R)$ 元素 $F$。指数连续且有界，乘积及实虚部分解由 `prop.riemann-product`、`prop.integrable-examples` 和 `prop.integral-linear` 保证 Riemann 可积，两种积分一致。按归一化，

$$\int_a^b f(x)e^{i\lambda x}\,dx=\widehat F(-\lambda/(2\pi)).$$

> 续见 proofs/imp.riemann-lebesgue-l1-specialization.2.md
