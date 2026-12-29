# 拆实部虚部 + Green 公式 $\implies$ Cauchy–Green 恒等式
`imp.complex-cauchy-green` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.stokes` Stokes 定理 + `thm.dct` 控制收敛定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `lem.cauchy-green` Cauchy–Green 恒等式

**第一步：拆成两条实线积分。** $f = u + iv$，$\mathrm{d}z = \mathrm{d}x + i\,\mathrm{d}y$，于是

$$\int_{\partial\Omega} f\,\mathrm{d}z = \int_{\partial\Omega}(u\,\mathrm{d}x - v\,\mathrm{d}y) + i\int_{\partial\Omega}(v\,\mathrm{d}x + u\,\mathrm{d}y).$$

**第二步：两条都套 Green 公式** $\oint_{\partial\Omega}(P\,\mathrm{d}x + Q\,\mathrm{d}y) = \iint_\Omega (Q_x - P_y)\,\mathrm{d}x\mathrm{d}y$（$\partial\Omega$ 取正向）。

> 续见 proofs/imp.complex-cauchy-green.2.md
