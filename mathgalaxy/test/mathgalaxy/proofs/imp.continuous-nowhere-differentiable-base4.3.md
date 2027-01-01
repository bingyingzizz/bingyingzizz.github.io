# 三角波级数与差商估计
`imp.continuous-nowhere-differentiable-base4` · 推出 · strong 边 · 根 `../`

`prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.geometric-series` 几何级数 + `def.derivative` 导数 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.continuous-arithmetic` 连续函数的运算 + `def.metric-continuity` 度量空间的连续 → `ex.continuous-nowhere-differentiable-base4` 处处不可导的连续函数

固定 $x_0$。令 $j_n=\lfloor 2\cdot4^nx_0\rfloor$，$I_n=[j_n/(2\cdot4^n),(j_n+1)/(2\cdot4^n)]$。这些闭区间套住 $x_0$ 且逐层嵌套。$I_n$ 的长度是 $2\cdot4^{-(n+1)}$，故 $x_0$ 到某一侧端点的距离至少为 $4^{-(n+1)}$，从而可取 $x_n\in I_n$ 使 $|x_n-x_0|=4^{-(n+1)}$。

> 续见 proofs/imp.continuous-nowhere-differentiable-base4.4.md
