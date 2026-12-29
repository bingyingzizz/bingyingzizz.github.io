# Cauchy–Goursat $\implies$ Cauchy 积分公式（含绕数形式）
`imp.cauchy-integral-formula` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.winding-number` 绕数 → `thm.cauchy-integral-formula` Cauchy 积分公式

**结论。** $U$ 单连通，由 Cauchy–Goursat，$\oint_\gamma g=0$。而 $z\notin\gamma$，故
$$\oint_\gamma\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}\zeta=f(z)\oint_\gamma\frac{\mathrm{d}\zeta}{\zeta-z}=2\pi i\,\operatorname{Ind}(\gamma,z)\,f(z).$$
$\blacksquare$
