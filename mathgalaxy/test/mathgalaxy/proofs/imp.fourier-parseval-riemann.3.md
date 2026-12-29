# 用最佳逼近把均方稠密性转为 Parseval 等式
`imp.fourier-parseval-riemann` · 推出 · strong 边 · 根 `../`

`prop.trigonometric-polynomial-l2-density` 三角多项式对圆周上 Riemann 可积函数的均方逼近 + `prop.fourier-partial-sum-best-approximation` Fourier 部分和的最佳平方逼近 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 → `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式

给定 $\varepsilon>0$，用 `prop.trigonometric-polynomial-l2-density` 选取频率在 $[-K,K]$ 内的三角多项式 $T$，使 $\|f-T\|<\varepsilon$。对每个 $N\ge K$，`prop.fourier-partial-sum-best-approximation` 给出 $\|f-S_Nf\|\le\|f-T\|<\varepsilon$。再在最佳逼近恒等式中取 $T=0$，得到
$$\|f\|^2=\|f-S_Nf\|^2+\sum_{|k|\le N}|a_k|^2.$$
令 $N\to\infty$ 即得 Parseval 等式。这里证明的是平方平均收敛，不涉及 $S_Nf$ 在

> 续见 proofs/imp.fourier-parseval-riemann.4.md
