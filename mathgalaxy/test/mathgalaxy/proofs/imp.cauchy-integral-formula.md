# Cauchy–Goursat $\implies$ Cauchy 积分公式（含绕数形式）
`imp.cauchy-integral-formula` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.winding-number` 绕数 → `thm.cauchy-integral-formula` Cauchy 积分公式

**(1) 挖洞。** 固定 $z \in \Omega$，令 $d = \operatorname{dist}(z, \partial\Omega) > 0$，取 $0 < r < d$，令 $\Omega_r = \Omega \setminus \overline{B(z, r)}$。$g(\zeta) := f(\zeta)/(\zeta - z)$ 在包含 $\overline{\Omega_r}$ 的开集上全纯。由多连通 Cauchy–Goursat，

$$\oint_{\partial\Omega} \frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta = \oint_{|\zeta - z| = r} \frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta.$$

> 续见 proofs/imp.cauchy-integral-formula.2.md
