# 拆实部虚部 + Green 公式 $\implies$ Cauchy–Green 恒等式
`imp.complex-cauchy-green` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.stokes` Stokes 定理 + `thm.dct` 控制收敛定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `lem.cauchy-green` Cauchy–Green 恒等式

内圆盘上的形式在边界附近为零，由紧致带边流形上的 Stokes 定理，外微分的积分为零。边界小矩形可平移、旋转，使正向边界从左到右写作 $y=h(x)$，区域位于上方。此处 $h$ 为 $C^1$，因为横坐标的导数非零。记矩形上边高为 $b$，下式只对支集落在该矩形内的一块计算。先对 $y$ 积分，得
$$-\int_{h(x)}^b P_y(x,y)\,dy=P(x,h(x)).$$
对 $\int_{h(x)}^b Q(x,y)\,dy$ 关于 $x$ 求导，再对 $x$ 积分。两端值为零，所以
$$\iint_{y>h(x)} Q_x\,dx\,dy=\int Q(x,h(x))h'(x)\,dx.$$
相加就是沿该段边界的积分。

> 续见 proofs/imp.complex-cauchy-green.4.md
