# 有界区间阶梯逼近与频率一致误差界
`imp.riemann-lebesgue-l1` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-l1` L¹ 函数的 Fourier 变换 + `thm.dct` 控制收敛定理 + `thm.approximation-L1` L¹ 里的逼近 + `prop.integral-abs-ineq` 积分绝对值不等式 → `thm.riemann-lebesgue-l1` L¹ 函数的 Riemann–Lebesgue 引理

给定 $\varepsilon>0$，取这样的 $s$ 使 $\|f-s\|_1<\varepsilon/2$。由 `prop.integral-abs-ineq`，对每个 $\xi$ 有

$$|\hat f(\xi)-\hat s(\xi)|\le\|f-s\|_1<\varepsilon/2.$$

当 $|\xi|$ 充分大时 $|\hat s(\xi)|<\varepsilon/2$，故 $|\hat f(\xi)|<\varepsilon$。
