# 周期化后计算 Fourier 系数，用 Parseval 确定连续函数
`imp.poisson-summation-schwartz` · 推出 · strong 边 · 根 `../`

`prop.schwartz-periodization` Schwartz 函数的周期化与整数频率采样 + `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式 → `thm.poisson-summation-schwartz` Poisson 求和公式

由 `prop.schwartz-periodization`，左边是连续的 $1$ 周期函数 $F$，第 $m$ 个 Fourier 系数为 $\hat f(m)$。由 `thm.fourier-transform-schwartz-to-schwartz`，$\hat f\in\mathcal S$。对 $\hat f$ 用同一周期化命题，在 $x=0$ 得 $\sum_n|\hat f(n)|<\infty$。

> 续见 proofs/imp.poisson-summation-schwartz.2.md
