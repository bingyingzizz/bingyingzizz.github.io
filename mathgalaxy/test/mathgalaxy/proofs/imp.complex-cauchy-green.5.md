# 拆实部虚部 + Green 公式 $\implies$ Cauchy–Green 恒等式
`imp.complex-cauchy-green` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.stokes` Stokes 定理 + `thm.dct` 控制收敛定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `lem.cauchy-green` Cauchy–Green 恒等式

对各圆盘取光滑截断因子，半径 $r_j$ 以内为零，$2r_j$ 以外为一，取值在 $[0,1]$，梯度模不超过 $C/r_j$。将这些因子之积记为 $\chi$，对 $\chi\omega$ 使用刚证的公式。因 $\int|\nabla\chi|\le C'\sum_j r_j$，含 $d\chi$ 的面积积分趋零。其余面积项由控制收敛趋于原值。边界参数积分也如此，因为除有限个端点外，截断未必趋于一的点都满足速度为零，此时线积分的被积函数本身为零。

第一条：$P = u$、$Q = -v$，得 $\iint(-v_x - u_y)$。第二条：$P = v$、$Q = u$，得 $\iint(u_x - v_y)$。合起来

> 续见 proofs/imp.complex-cauchy-green.6.md
