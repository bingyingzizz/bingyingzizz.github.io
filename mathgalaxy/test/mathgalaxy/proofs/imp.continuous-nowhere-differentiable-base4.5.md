# 三角波级数与差商估计
`imp.continuous-nowhere-differentiable-base4` · 推出 · strong 边 · 根 `../`

`prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.geometric-series` 几何级数 + `def.derivative` 导数 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.continuous-arithmetic` 连续函数的运算 + `def.metric-continuity` 度量空间的连续 → `ex.continuous-nowhere-differentiable-base4` 处处不可导的连续函数

相邻两个差商之差是 $s_{n+1}$，绝对值恒为 $1$。若差商列收敛到有限实数，按极限的减法法则，相邻差应趋于零，矛盾。由于 $x_n\ne x_0$ 且 $x_n\to x_0$，由函数极限的 Heine 判据，$f$ 在 $x_0$ 没有有限导数。这里不排除无穷导数。
