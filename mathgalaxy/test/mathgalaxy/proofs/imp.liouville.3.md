# 在正交标架中计算协变导数
`imp.liouville` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `prop.christoffel-frame` 标架下的联络系数 → `thm.liouville-formula` Liouville 公式

$J\dot\gamma=-\sin\theta\,e_{1}+\cos\theta\,e_{2}$ 作内积，两个分量各提出因子 $\bigl(\tfrac{\mathrm{d}\theta}{\mathrm{d}s}-\omega^{1}_{2}(\dot\gamma)\bigr)$，剩 $\sin^{2}\theta+\cos^{2}\theta=1$：
$$k_{g} = \langle \nabla_{\dot\gamma}\dot\gamma,\,J\dot\gamma\rangle = \frac{\mathrm{d}\theta}{\mathrm{d}s}-\omega^{1}_{2}(\dot\gamma).$$
**第二步：代入 $\omega^{1}_{2}$。** 由「标架下的联络系数」那一条，
$$\omega^{1}_{2} = \frac{(\ln E)_{v}}{2\sqrt G}\,\omega^{1}-\frac{(\ln G)_{u}}{2\sqrt E}\,\omega^{2},$$
而 $\omega^{1}(\dot\gamma) = \cos\theta$、$\omega^{2}(\dot\gamma) = \sin\theta$（因为 $\dot\gamma$ 在这组单位正交余标架下的分量就是 

> 续见 proofs/imp.liouville.4.md
