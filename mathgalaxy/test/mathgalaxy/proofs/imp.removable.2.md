# Cauchy 积分公式 $\implies$ Riemann 可去奇点定理
`imp.removable` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 → `thm.riemann-removable` Riemann 可去奇点定理

$$f(z) = \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho}\frac{f(\zeta)}{\zeta - z}\mathrm{d}\zeta - \frac{1}{2\pi i}\oint_{|\zeta - a| = \varepsilon}\frac{f(\zeta)}{\zeta - z}\mathrm{d}\zeta =: I_\rho(z) - I_\varepsilon(z).$$

**$I_\rho$ 在外圆内全纯。** 分母 $\zeta - z$ 在 $|\zeta - a| = \rho$ 上不为零（因为 $|z - a| < \rho$），故 $I_\rho$ 在 $B(a, \rho)$ 上定义且全纯（在任一严格内含的同心闭盘上，分母的模有统一正下界。增量充分小时，核的差商 $1/((\zeta-z-h)(\zeta-z))$ 在积分圆周上一致趋于 $1/(\zeta-z)^2$，而分子连续有界，故可在积分号下求导）。

> 续见 proofs/imp.removable.3.md
