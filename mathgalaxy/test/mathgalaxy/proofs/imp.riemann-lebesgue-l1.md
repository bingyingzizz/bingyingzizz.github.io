# 有界区间阶梯逼近与频率一致误差界
`imp.riemann-lebesgue-l1` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-l1` L¹ 函数的 Fourier 变换 + `thm.dct` 控制收敛定理 + `thm.approximation-L1` L¹ 里的逼近 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.riemann-lebesgue-l1` L¹ 函数的 Riemann–Lebesgue 引理

由 `def.fourier-transform-l1`，$|\hat f(\xi)|\le\|f\|_1$。若 $\xi_j\to\xi$，被积函数逐点收敛，且被 $|f|$ 控制，由 `thm.dct` 得 $\hat f(\xi_j)\to\hat f(\xi)$。

对有界区间的示性函数，当 $\xi\ne0$，

$$\int_a^b e^{-2\pi ix\xi}\,dx=\frac{e^{-2\pi ia\xi}-e^{-2\pi ib\xi}}{2\pi i\xi},\qquad \left|\int_a^b e^{-2\pi ix\xi}\,dx\right|\le\frac1{\pi|\xi|}.$$

故有限个有界区间示性函数的线性组合的变换趋于零。由 `thm.approximation-L1`，Lebesgue 测度下可用各集合为有限个有界开区间之并的简单函数作 $L^1$ 逼近。把有限并在除有限个端点外拆成不交区间，它们的示性函数几乎处处就是上述线性组合。

> 续见 proofs/imp.riemann-lebesgue-l1.2.md
