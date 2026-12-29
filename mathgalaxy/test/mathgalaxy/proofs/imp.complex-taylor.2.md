# 由圆周积分与几何级数展开全纯函数
`imp.complex-taylor` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.geometric-series` 几何级数 + `prop.contour-length-estimate` 围道积分长度估计 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.evt` 最值定理 + `prop.weierstrass-m-test` Weierstrass 判别法 → `thm.taylor-complex` 全纯函数的 Taylor 展开

**几何级数。** $\zeta$ 在圆周上、$z$ 在圆内，故 $\left| \dfrac{z - a}{\zeta - a} \right| = \dfrac{|z - a|}{\rho} =: q < 1$，且这个界与 $\zeta$ 无关。令 $u=(z-a)/(\zeta-a)$，由 $(1-u)\sum_{j=0}^N u^j=1-u^{N+1}$，余项 $u^{N+1}/(1-u)$ 的模至多为 $q^{N+1}/(1-q)$，趋于零。于是

$$\frac{1}{\zeta - z} = \frac{1}{(\zeta - a) - (z - a)} = \frac{1}{\zeta - a}\cdot\frac{1}{1 - \frac{z - a}{\zeta - a}} = \sum_{n=0}^{\infty} \frac{(z - a)^n}{(\zeta - a)^{n+1}},$$

> 续见 proofs/imp.complex-taylor.3.md
