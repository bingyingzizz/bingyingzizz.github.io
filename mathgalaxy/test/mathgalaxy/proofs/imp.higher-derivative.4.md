# Cauchy 积分公式 $\implies$ 高阶导数公式（在积分号下求导）
`imp.higher-derivative` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.factorial` 阶乘 → `thm.cauchy-higher-derivative` 高阶导数公式

**一般 $n$：引理。** 设 $\varphi$ 在 $\partial\Omega$ 上连续，对 $k\ge1$、$z\notin\partial\Omega$ 令
$$G_{k}(z) := \oint_{\partial\Omega}\frac{\varphi(\zeta)}{(\zeta-z)^{k}}\,\mathrm{d}\zeta .$$
则 $G_{k}$ 复可微且 $G_{k}' = k\,G_{k+1}$。证明：固定 $z$，$\delta = \operatorname{dist}(z,\partial\Omega)$，$0<|h|<\delta/2$，记 $u = \zeta-z$、$v = \zeta-z-h$，则 $u-v = h$，$|u|\ge\delta$，$|v|\ge\delta/2$。由 $u^{k}-v^{k} = h\sum_{j=0}^{k-1}u^{j}v^{k-1-j}$，


> 续见 proofs/imp.higher-derivative.5.md
