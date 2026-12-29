# 对合分布　`def.involutive-distribution`　·　说明
根 `../`

**反例（Heisenberg 接触分布）**：$\mathbb{R}^{3}$ 上令 $\mathcal{D} = \ker\omega$，$\omega = \mathrm{d}z - x\,\mathrm{d}y$。

$X = \partial_{x}$ 与 $Y = \partial_{y} + x\,\partial_{z}$ 满足 $\omega(X) = 0$、$\omega(Y) = -x + x = 0$，所以它们是 $\mathcal{D}$ 的生成元；

但

$$[X,Y] = [\partial_{x},\ \partial_{y} + x\,\partial_{z}] = \partial_{z},\qquad \omega(\partial_{z}) = 1 \ne 0,$$

这一括号在每一点都不属于分布，故 $\mathcal D$ 不对合。由 `lem.integral-manifold-involutive`，沿积分流形，分布内两个场的括号仍属于分布，所以这个分布没有任何积分曲面。
