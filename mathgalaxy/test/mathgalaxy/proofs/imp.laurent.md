# 环域上的 Cauchy 积分公式 + 两个几何级数 $\implies$ Laurent 展开
`imp.laurent` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.geometric-series` 几何级数 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 → `thm.laurent` Laurent 展开定理

**环域上的积分公式。** 取 $r < \rho_1 < |z - a| < \rho_2 < R$。在环域 $A_{\rho_1, \rho_2}(a)$ 内挖去以求值点为中心的小闭圆盘。对积分核乘被展开函数用多连通 Cauchy–Goursat，外圆积分减内圆积分等于小圆积分，再对小圆用 Cauchy 积分公式，得

$$f(z) = \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho_2}\frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta - \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho_1}\frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta.$$

**外圆那一项：非负幂次。** 固定 $|z-a|<\rho_2$ 的 $z$。在外圆 $|\zeta-a|=\rho_2$ 上，公比的模恒为 $|z-a|/\rho_2<1$，故下式关于 $\zeta$ 一致收敛，可逐项积分。

> 续见 proofs/imp.laurent.2.md
