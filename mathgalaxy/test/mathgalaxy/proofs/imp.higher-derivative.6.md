# Cauchy 积分公式 $\implies$ 高阶导数公式（在积分号下求导）
`imp.higher-derivative` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.factorial` 阶乘 → `thm.cauchy-higher-derivative` 高阶导数公式

**归纳。** 取 $\varphi = f|_{\partial\Omega}$。Cauchy 积分公式给 $f = \dfrac{1}{2\pi i}G_{1}$。设 $f^{(n)} = \dfrac{n!}{2\pi i}G_{n+1}$，由引理 $f^{(n)}$ 复可微，$f^{(n+1)} = \dfrac{n!}{2\pi i}(n+1)G_{n+2} = \dfrac{(n+1)!}{2\pi i}G_{n+2}$。即
$$f^{(n)}(z) = \frac{n!}{2\pi i}\oint_{\partial\Omega}\frac{f(\zeta)}{(\zeta - z)^{n+1}}\,\mathrm{d}\zeta .$$

这里仅用边界上函数的连续性，它来自边界邻域内的全纯性。
