# 三角波级数与差商估计
`imp.continuous-nowhere-differentiable-base4` · 推出 · strong 边 · 根 `../`

`prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.geometric-series` 几何级数 + `def.derivative` 导数 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.continuous-arithmetic` 连续函数的运算 + `def.metric-continuity` 度量空间的连续 → `ex.continuous-nowhere-differentiable-base4` 处处不可导的连续函数

对 $k>n$，位移 $x_n-x_0$ 是 $f_k$ 的周期 $4^{-k}$ 的整数倍，故 $f_k(x_n)=f_k(x_0)$。对 $0\le k\le n$ 有 $I_n\subseteq I_k$，而 $f_k$ 在 $I_k$ 上仿射，斜率 $s_k\in\{-1,1\}$ 与 $n$ 无关。因此
$$\frac{f(x_n)-f(x_0)}{x_n-x_0}=\sum_{k=0}^{n}s_k.$$

> 续见 proofs/imp.continuous-nowhere-differentiable-base4.5.md
