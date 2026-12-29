# 平移一致有界的三角多项式频谱，让部分和截断在频带中央
`imp.fourier-series-divergence-at-point` · 推出 · strong 边 · 根 `../`

`lem.sine-harmonic-partial-bound` 正弦调和级数部分和的全局一致界 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 → `thm.fourier-series-divergence-at-point` Fourier 级数在一点发散的连续函数

**部分和。** 在 $S_{2N_m}g(0)$ 中，此前各块完整出现，值为 $Q_{N_k}(0)=0$，此后各块尚未出现。第 $m$ 块只出现 $-N_m\le n\le-1$ 的项，故
$$S_{2N_m}g(0)=-\frac1{m^2}\sum_{j=1}^{N_m}\frac1j.$$
由 $\sum_{j=1}^N1/j\ge\int_1^{N+1}dt/t$，上式绝对值至少为 $2^m\log(3)/m^2$，趋于无穷。∎
