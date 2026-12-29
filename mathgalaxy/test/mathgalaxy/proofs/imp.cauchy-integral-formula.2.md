# Cauchy–Goursat $\implies$ Cauchy 积分公式（含绕数形式）
`imp.cauchy-integral-formula` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.winding-number` 绕数 → `thm.cauchy-integral-formula` Cauchy 积分公式

右端拆成
$$f(z)\oint_{|\zeta-z|=r}\frac{\mathrm{d}\zeta}{\zeta - z} + \oint_{|\zeta-z|=r}\frac{f(\zeta) - f(z)}{\zeta - z}\,\mathrm{d}\zeta.$$
第一项等于 $2\pi i f(z)$（代 $\zeta = z+re^{i\theta}$）。$f$ 在 $z$ 处可微，故差商在 $z$ 附近有界 $M$，第二项的模 $\le M\cdot2\pi r\to0$。左端与 $r$ 无关，令 $r\to0$ 即得 (1)。

> 续见 proofs/imp.cauchy-integral-formula.3.md
