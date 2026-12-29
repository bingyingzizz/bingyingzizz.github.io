# 由圆周积分与几何级数展开全纯函数
`imp.complex-taylor` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.geometric-series` 几何级数 + `prop.contour-length-estimate` 围道积分长度估计 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.evt` 最值定理 + `prop.weierstrass-m-test` Weierstrass 判别法 → `thm.taylor-complex` 全纯函数的 Taylor 展开

右端关于 $\zeta \in \partial B(a, \rho)$ **一致收敛**（优级数 $\sum q^n/\rho$）。

**逐项积分。** 由复可微蕴含连续和最值定理，$|f|$ 在紧集 $\partial B(a, \rho)$ 上有界。把余项乘以 $f$ 再除以 $\zeta-a$，其模仍一致趋于零。由`prop.contour-length-estimate`，余项的积分趋于零，故

$$f(z) = \sum_{n=0}^{\infty}\left( \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho}\frac{f(\zeta)}{(\zeta - a)^{n+1}}\,\mathrm{d}\zeta \right)(z - a)^n = \sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(z - a)^n,$$

> 续见 proofs/imp.complex-taylor.4.md
