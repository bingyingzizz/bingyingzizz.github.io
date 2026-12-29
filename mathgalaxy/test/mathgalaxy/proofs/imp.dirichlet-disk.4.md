# 把加权平均写成全纯函数的实部，再估计边界附近的核
`imp.dirichlet-disk` · 推出 · strong 边 · 根 `../`

`prop.poisson-kernel-properties` Poisson 核的基本性质 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `prop.dirichlet-uniqueness` Dirichlet 问题的唯一性 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.dirichlet-disk` 圆盘上的 Dirichlet 问题

$$|h(z)-b(\xi)|\le\frac{1}{2\pi}\int_0^{2\pi}P_r(z,\theta)\,|b(\zeta)-b(\xi)|\,\mathrm{d}\theta.$$

把圆周分成两部分。在 $|\zeta-\xi|<\delta$ 的部分，积分的贡献不超过 $\varepsilon$。在 $|\zeta-\xi|\ge\delta$ 的部分，由核在边界附近的估计，$P_r(z,\theta)\le4(r^2-|z|^2)/\delta^2$，贡献不超过 $8M(r^2-|z|^2)/\delta^2$。当 $z\to\xi$ 时 $|z|\to r$，后一上界趋于零，所以 $z$ 充分接近 $\xi$ 时 $|h(z)-b(\xi)|<2\varepsilon$。圆周上的点趋于 $\xi$ 时，由 $b$ 连续也有 $h(z)=b(z)\to b(\xi)$。故 $h$ 在圆周各点连续，在开圆盘内因调和而连续。存在性得证。

> 续见 proofs/imp.dirichlet-disk.5.md
