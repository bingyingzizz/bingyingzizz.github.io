# 拆实部虚部 + Green 公式 $\implies$ Cauchy–Green 恒等式
`imp.complex-cauchy-green` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.stokes` Stokes 定理 + `thm.dct` 控制收敛定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `lem.cauchy-green` Cauchy–Green 恒等式

**为什么分段 $C^1$ 边界也适用？** 写 $\omega=P\,dx+Q\,dy$。先设它的支集远离分段端点和边界速度为零的点。支集与闭区域的交为紧集，可用有限个内圆盘及边界小矩形覆盖。取支集在这些邻域内的光滑非负函数，使其和在所覆盖的紧集上为正，除以该和后乘 $\omega$，即可逐块验证。这样的函数可以在每个邻域内取有限个小圆盘上的光滑截断，使各小圆盘的半径减半后仍覆盖紧集。

> 续见 proofs/imp.complex-cauchy-green.3.md
