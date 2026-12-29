# 把加权平均写成全纯函数的实部，再估计边界附近的核
`imp.dirichlet-disk` · 推出 · strong 边 · 根 `../`

`prop.poisson-kernel-properties` Poisson 核的基本性质 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `prop.dirichlet-uniqueness` Dirichlet 问题的唯一性 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.dirichlet-disk` 圆盘上的 Dirichlet 问题

这个上界与 $\theta$ 无关。乘以 $b(\zeta)$ 再取圆周平均，误差的模不超过 $4rM|k|/d^3$，当 $k\to0$ 时趋于零。因此 $F$ 在 $z$ 复可微，导数为 $\frac{1}{2\pi}\int_0^{2\pi}\frac{2\zeta\,b(\zeta)}{(\zeta-z)^2}\,\mathrm{d}\theta$。$z$ 任意，故 $F$ 在开圆盘内全纯。由全纯函数的实部调和，$h$ 在开圆盘内调和。

**第三步：$h$ 连续取到边值。** 固定圆周上一点 $\xi$ 与 $\varepsilon>0$。由 $b$ 连续取 $\delta>0$，使圆周上 $|\zeta-\xi|<\delta$ 时 $|b(\zeta)-b(\xi)|<\varepsilon$。设 $|z|<r$ 且 $|z-\xi|<\delta/2$。由 Poisson 核为正且圆周平均为一，

> 续见 proofs/imp.dirichlet-disk.4.md
