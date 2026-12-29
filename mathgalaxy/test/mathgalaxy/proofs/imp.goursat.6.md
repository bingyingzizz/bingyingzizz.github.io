# 由三角形引理构造局部原函数，以同伦处理闭路、以线段平均处理有孔区域
`imp.goursat` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `lem.goursat-triangle` Goursat 三角形引理 + `lem.cauchy-green` Cauchy–Green 恒等式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `thm.cauchy-goursat` Cauchy–Goursat 积分定理

**逐圈应用 Cauchy–Green 恒等式。** 构造全平面上的 $C^1$ 函数 $g$，使它在 $K$ 附近等于 $f_h$。具体地，选有限个圆盘 $B(p_j,r_j)$ 覆盖 $K$，使半径加倍后的闭盘都在 $f_h$ 的定义域内。令 $\chi_j(z)$ 在 $|z-p_j|\le r_j$ 时为 $1$，在 $|z-p_j|\ge2r_j$ 时为 $0$，其间取 $1-3t^2+2t^3$，其中 $t=|z-p_j|/r_j-1$。两端导数为零，所以 $g=(1-\prod_j(1-\chi_j))f_h$ 向外补零即满足要

> 续见 proofs/imp.goursat.7.md
