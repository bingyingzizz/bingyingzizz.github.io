# 由三角形引理构造局部原函数，以同伦处理闭路、以线段平均处理有孔区域
`imp.goursat` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `lem.goursat-triangle` Goursat 三角形引理 + `lem.cauchy-green` Cauchy–Green 恒等式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `thm.cauchy-goursat` Cauchy–Goursat 积分定理

**单连通情形。** 取闭路到常路的连续同伦。将上述圆盘的原像作为参数正方形的开覆盖，按 Lebesgue 数细分，使每个小格的像落在某个圆盘内。用线段连接相邻顶点的像。每格四边的积分和为零，相邻格共边抵消，左右两边因同伦始终闭合也抵消。底边各段可在相应圆盘内换成弦，顶边是常路，故原闭路积分为零。这里不要求同伦可微。固定

> 续见 proofs/imp.goursat.3.md
