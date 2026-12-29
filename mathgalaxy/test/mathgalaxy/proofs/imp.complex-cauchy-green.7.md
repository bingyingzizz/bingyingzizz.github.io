# 拆实部虚部 + Green 公式 $\implies$ Cauchy–Green 恒等式
`imp.complex-cauchy-green` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.stokes` Stokes 定理 + `thm.dct` 控制收敛定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `lem.cauchy-green` Cauchy–Green 恒等式

**第四步：用 CR 得为零。** 全纯时 $u_x = v_y$、$u_y = -v_x$，两对被积函数都恒等于 $0$，故 $\oint_{\partial\Omega} f\,\mathrm{d}z = 0$。∎
