# 用最佳逼近把均方稠密性转为 Parseval 等式
`imp.fourier-parseval-riemann` · 推出 · strong 边 · 根 `../`

`prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.fourier-parseval-l2-circle` 圆周 L² 的 Fourier 均方收敛与 Parseval 等式 → `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式

因此可直接对该 Lebesgue 平方可积等价类应用 `thm.fourier-parseval-l2-circle`，得到 $\|f-S_Nf\|\to0$ 以及 $\|f\|^2=\sum_{k\in\mathbb Z}|a_k|^2$。这里证明的是平方平均收敛，不涉及 $S_Nf$ 在指定点是否收敛到给定的 $f(x)$。
