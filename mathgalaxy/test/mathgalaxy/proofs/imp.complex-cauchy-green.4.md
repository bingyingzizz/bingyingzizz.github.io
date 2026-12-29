# 拆实部虚部 + Green 公式 $\implies$ Cauchy–Green 恒等式
`imp.complex-cauchy-green` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.stokes` Stokes 定理 + `thm.dct` 控制收敛定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `lem.cauchy-green` Cauchy–Green 恒等式

**去掉支集限制。** 分段端点和速度为零的点在曲线上的像可用有限个圆盘覆盖，使半径之和小于任意给定的 $\varepsilon>0$。事实上，端点只有有限个。对每个 $C^1$ 参数段作足够细的等分，由 Heine–Cantor 定理，速率在该闭参数段上具有一致连续性。故凡含零速度点的小段，其速度上界可同时取得任意小。其像可用半径为该段长度乘以这个统一上界的圆盘覆盖，总半径因而可任意小。圆心均取在要覆盖的点集上。

> 续见 proofs/imp.complex-cauchy-green.5.md
