# 把加权平均写成全纯函数的实部，再估计边界附近的核
`imp.dirichlet-disk` · 推出 · strong 边 · 根 `../`

`prop.poisson-kernel-properties` Poisson 核的基本性质 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `prop.dirichlet-uniqueness` Dirichlet 问题的唯一性 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.dirichlet-disk` 圆盘上的 Dirichlet 问题

记 $\zeta=re^{i\theta}$，$P_r(z,\theta)$ 为 Poisson 核。圆周是有界闭集，因而是紧集。由最值定理取 $M\ge0$，使圆周上 $|b|\le M$。当 $|z|<r$ 时用陈述中的积分定义 $h(z)$，当 $|z|=r$ 时令 $h(z)=b(z)$。

**第一步：$h$ 是一个全纯函数的实部。** 由 Poisson 核的基本性质，$P_r(z,\theta)$ 是 $(\zeta+z)/(\zeta-z)$ 的实部。因 $b$ 取实值，在开圆盘内 $h=\operatorname{Re}F$，其中

$$F(z):=\frac{1}{2\pi}\int_0^{2\pi}\frac{\zeta+z}{\zeta-z}\,b(\zeta)\,\mathrm{d}\theta.$$

> 续见 proofs/imp.dirichlet-disk.2.md
