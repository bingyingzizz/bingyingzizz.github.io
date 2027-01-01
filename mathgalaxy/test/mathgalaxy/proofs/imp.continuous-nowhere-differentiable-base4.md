# 三角波级数与差商估计
`imp.continuous-nowhere-differentiable-base4` · 推出 · strong 边 · 根 `../`

`prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.geometric-series` 几何级数 + `def.derivative` 导数 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.continuous-arithmetic` 连续函数的运算 + `def.metric-continuity` 度量空间的连续 → `ex.continuous-nowhere-differentiable-base4` 处处不可导的连续函数

取 $m=\lfloor x\rfloor$，则最近的整数只能是 $m$ 或 $m+1$，故 $\tau(x)=\min\{x-m,m+1-x\}$。它在相邻整数处取零，中点取 $1/2$，其间线性变化。因此 $\tau$ 连续、以 $1$ 为周期，且在每个区间 $[j/2,(j+1)/2]$ 上是斜率为 $\pm1$ 的仿射函数。记 $f_k(x)=4^{-k}\tau(4^kx)$。各项连续，且 $0\le f_k\le 4^{-k}/2$。由几何级数收敛和 Weierstrass 判别法，$\sum f_k$ 一致收敛，故 $f$ 

> 续见 proofs/imp.continuous-nowhere-differentiable-base4.2.md
