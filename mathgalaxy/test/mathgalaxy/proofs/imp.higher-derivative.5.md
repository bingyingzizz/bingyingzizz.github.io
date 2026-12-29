# Cauchy 积分公式 $\implies$ 高阶导数公式（在积分号下求导）
`imp.higher-derivative` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.factorial` 阶乘 → `thm.cauchy-higher-derivative` 高阶导数公式

$$\frac{G_{k}(z+h)-G_{k}(z)}{h} = \oint_{\partial\Omega}\varphi(\zeta)\,\frac{u^{k}-v^{k}}{h\,u^{k}v^{k}}\,\mathrm{d}\zeta = \oint_{\partial\Omega}\varphi(\zeta)\sum_{j=0}^{k-1}\frac{1}{u^{\,k-j}\,v^{\,j+1}}\,\mathrm{d}\zeta .$$
当 $h\to0$ 时 $v\to u$ 对 $\zeta\in\partial\Omega$ 一致，每一项一致收敛到 $u^{-(k+1)}$（分母的每个因子模至少为 $\delta/2$，故乘积的模至少为 $(\delta/2)^{k+1}$）；$\varphi$ 有界、$\partial\Omega$ 长度有限，所以积分收敛到 $k\oint\varphi(\zeta)(\zeta-z)^{-(k+1)}\mathrm{d}\zeta = kG_{k+1}(z)$。

> 续见 proofs/imp.higher-derivative.6.md
