# 由三角形引理构造局部原函数，以同伦处理闭路、以线段平均处理有孔区域
`imp.goursat` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `lem.goursat-triangle` Goursat 三角形引理 + `lem.cauchy-green` Cauchy–Green 恒等式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `thm.cauchy-goursat` Cauchy–Goursat 积分定理

起点后，任意两条同终点路径一正一反拼接成闭路，故积分与路径无关。所得函数在每个小圆盘上与局部原函数只差常数，因而是原函数。

> 续见 proofs/imp.goursat.4.md
