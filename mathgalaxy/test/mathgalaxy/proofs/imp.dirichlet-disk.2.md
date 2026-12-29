# 把加权平均写成全纯函数的实部，再估计边界附近的核
`imp.dirichlet-disk` · 推出 · strong 边 · 根 `../`

`prop.poisson-kernel-properties` Poisson 核的基本性质 + `prop.holomorphic-harmonic` 全纯函数的实部与虚部调和 + `prop.dirichlet-uniqueness` Dirichlet 问题的唯一性 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.dirichlet-disk` 圆盘上的 Dirichlet 问题

**第二步：$F$ 全纯。** 固定 $|z|<r$，令 $d=r-|z|$，取复数 $k$ 满足 $0<|k|<d/2$。通分得

$$\frac1k\left(\frac{\zeta+z+k}{\zeta-z-k}-\frac{\zeta+z}{\zeta-z}\right)=\frac{2\zeta}{(\zeta-z-k)(\zeta-z)}.$$

在圆周上 $|\zeta-z|\ge d$，$|\zeta-z-k|\ge d/2$，所以上式与 $2\zeta/(\zeta-z)^2$ 之差满足

$$\left|\frac{2\zeta k}{(\zeta-z-k)(\zeta-z)^2}\right|\le\frac{4r|k|}{d^3}.$$

> 续见 proofs/imp.dirichlet-disk.3.md
