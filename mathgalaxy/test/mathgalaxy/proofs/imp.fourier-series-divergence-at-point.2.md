# 平移一致有界的三角多项式频谱，让部分和截断在频带中央
`imp.fourier-series-divergence-at-point` · 推出 · strong 边 · 根 `../`

`lem.sine-harmonic-partial-bound` 正弦调和级数部分和的全局一致界 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 → `thm.fourier-series-divergence-at-point` Fourier 级数在一点发散的连续函数

**分离频带。** 令 $N_k=3^{2^k}$，$Q_N(t)=e^{2iNt}q_N(t)$。定义
$$g(t)=\sum_{k\ge1}k^{-2}Q_{N_k}(t).$$
因 $k\ge2$ 时 $k^{-2}\le 1/(k-1)-1/k$，故 $\sum k^{-2}$ 收敛。结合 $|Q_{N_k}|\le\pi+4$，由 Weierstrass 判别法，该级数一致收敛，所以 $g$ 连续且以 $2\pi$ 为周期。乘以任一 $e^{-ijt}$ 后仍一致收敛，可在 $[0,2\pi]$ 上逐项积分。由 `prop.circle-exponential-orthogonality`，整数频率 $l$ 的 $e^{ilt}$ 的平均值仅在 $l=0$ 时为 $1$，其余为零。又 $Q_N$ 的各

> 续见 proofs/imp.fourier-series-divergence-at-point.3.md
