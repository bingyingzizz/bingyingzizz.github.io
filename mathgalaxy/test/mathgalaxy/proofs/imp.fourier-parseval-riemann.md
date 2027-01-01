# 用最佳逼近把均方稠密性转为 Parseval 等式
`imp.fourier-parseval-riemann` · 推出 · strong 边 · 根 `../`

`prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.fourier-parseval-l2-circle` 圆周 L² 的 Fourier 均方收敛与 Parseval 等式 → `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式

由 `prop.riemann-implies-lebesgue`，$f$ 的两个分量可测。因 $f$ 有界且归一化测度为 $1$，故 $f\in L^2(\mathbb T)$。每个 $e_k$ 的两个分量连续有界，故它们 Riemann 可积。由 `prop.riemann-product` 与 `prop.integral-linear`，$|f|^2$、$f\overline{e_k}$ 及 $|f-T|^2$（$T$ 为任意三角多项式）的实部、虚部均 Riemann 可积。再逐分量用上述积分比较定理，两种积分给出的范数、系数与逼近误差相同。

> 续见 proofs/imp.fourier-parseval-riemann.2.md
