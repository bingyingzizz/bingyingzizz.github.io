# 在正交标架中计算协变导数
`imp.liouville` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `prop.christoffel-frame` 标架下的联络系数 → `thm.liouville-formula` Liouville 公式

由 $\nabla e_{1} = -\omega^{1}_{2}\otimes e_{2}$、$\nabla e_{2} = \omega^{1}_{2}\otimes e_{1}$ 得
$$\nabla_{\dot\gamma}\dot\gamma = \left(-\sin\theta\,\frac{\mathrm{d}\theta}{\mathrm{d}s}+\sin\theta\,\omega^{1}_{2}(\dot\gamma)\right)e_{1}+\left(\cos\theta\,\frac{\mathrm{d}\theta}{\mathrm{d}s}-\cos\theta\,\omega^{1}_{2}(\dot\gamma)\right)e_{2}.$$
（对 $\dot\gamma=\cos\theta\,e_{1}+\sin\theta\,e_{2}$ 用乘积法则，再用 $\nabla_{\dot\gamma}e_{1}=-\omega^{1}_{2}(\dot\gamma)\,e_{2}$、$\nabla_{\dot\gamma}e_{2}=\omega^{1}_{2}(\dot\gamma)\,e_{1}$。）与 

> 续见 proofs/imp.liouville.3.md
