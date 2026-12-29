# 平移一致有界的三角多项式频谱，让部分和截断在频带中央
`imp.fourier-series-divergence-at-point` · 推出 · strong 边 · 根 `../`

`lem.sine-harmonic-partial-bound` 正弦调和级数部分和的全局一致界 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 → `thm.fourier-series-divergence-at-point` Fourier 级数在一点发散的连续函数

取 `lem.sine-harmonic-partial-bound` 中的 $q_N(t)=\sum_{1\le |n|\le N}e^{int}/n$，则 $|q_N(t)|\le\pi+4$，且 $q_N(0)=0$。

> 续见 proofs/imp.fourier-series-divergence-at-point.2.md
