# 在正交标架中计算协变导数
`imp.liouville` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `prop.christoffel-frame` 标架下的联络系数 → `thm.liouville-formula` Liouville 公式

$\cos\theta,\sin\theta$）。所以
$$\omega^{1}_{2}(\dot\gamma) = \frac{(\ln E)_{v}}{2\sqrt G}\cos\theta-\frac{(\ln G)_{u}}{2\sqrt E}\sin\theta ,$$
代回第一步即得
$$k_{g}(\gamma) = \frac{\mathrm{d}\theta}{\mathrm{d}s}-\frac{(\ln E)_{v}}{2\sqrt G}\cos\theta+\frac{(\ln G)_{u}}{2\sqrt E}\sin\theta .$$
**第三步：测地线的判据。** 由 $\gamma$ 是测地线 $\iff k_{g}\equiv0$，上式为零就是测地线在这组坐标下的方程 —— 一个关于 $\theta$ 的一阶方程，与单位切向量给出的 $u'=\cos\theta/\sqrt E$ 和 $v'=\sin\theta/\sqrt G$ 合成一阶方程组。$\blacksquare$
