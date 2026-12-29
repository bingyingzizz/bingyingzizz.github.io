# 由圆周积分与几何级数展开全纯函数
`imp.complex-taylor` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.geometric-series` 几何级数 + `prop.contour-length-estimate` 围道积分长度估计 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.evt` 最值定理 + `prop.weierstrass-m-test` Weierstrass 判别法 → `thm.taylor-complex` 全纯函数的 Taylor 展开

**取一个稍小的圆。** 固定 $z \in B(a, R)$，取 $\rho$ 使 $|z - a| < \rho < R$。由 Cauchy 积分公式（在 $B(a, \rho)$ 上）

$$f(z) = \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho}\frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta.$$

> 续见 proofs/imp.complex-taylor.2.md
