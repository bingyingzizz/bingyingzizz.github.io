# 在正交基上分解加速度
`imp.curvature-split` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.normal-curvature` 法曲率 + `def.second-fundamental-form` 第二基本形式 + `def.frenet-frame` 曲率与挠率 + `def.cross-product` 叉积 → `prop.curvature-split` 曲率分解

于是 $\{n,\,n\times\dot\gamma\}$ 是 $\dot\gamma^{\perp}$ 的一组单位正交基（这里 $\dot\gamma^{\perp}$ 指 $\mathbb{R}^{3}$ 中与 $\dot\gamma$ 正交的二维空间）。
**分解。** 因此
$$\ddot\gamma = \langle \ddot\gamma,n\rangle n+\langle \ddot\gamma,n\times\dot\gamma\rangle\,(n\times\dot\gamma) = \kappa_{n}n+k_{g}\,(n\times\dot\gamma).$$
两个系数：第一个就是法曲率 $\kappa_{n} = \langle \ddot\gamma,n\rangle$，而 $\langle \ddot\gamma,n\rangle = -\langle \dot\gamma,\mathrm{d}n(\dot\gamma)\rangle = \mathrm{II}(\dot\gamma,\dot\gamma)$ 由 $\langle \dot\gamma,n\rangle\equiv0$ 

> 续见 proofs/imp.curvature-split.3.md
