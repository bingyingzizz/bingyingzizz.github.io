# Cauchy–Goursat $\implies$ Cauchy 积分公式（含绕数形式）
`imp.cauchy-integral-formula` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `def.winding-number` 绕数 → `thm.cauchy-integral-formula` Cauchy 积分公式

**(2) 先补上差商在 $z$ 处的全纯性。** 取 $\rho>0$ 使 $\overline{B(z,\rho)}\subset U$，记 $C$ 为正向圆周 $|w-z|=\rho$。对 $0<|\zeta-z|<\rho$，对 $f(\zeta)$ 与 $f(z)$ 各用一次 (1) 并相减，得
$$g(\zeta):=\frac{f(\zeta)-f(z)}{\zeta-z}=\frac{1}{2\pi i}\oint_C\frac{f(w)\,\mathrm{d}w}{(w-z)(w-\zeta)}=:h(\zeta).$$
$h$ 在 $|\zeta-z|<\rho$ 上全纯：
$$\frac{h(\zeta+\eta)-h(\zeta)}{\eta}=\frac{1}{2\pi i}\oint_C\frac{f(w)\,\mathrm{d}w}{(w-z)(w-\zeta)(w-\zeta-\eta)},$$
当 $\eta\to0$ 时被积函数在 $C$ 上一致收敛：固定内点到圆周的距离为正，增量的模小于该距离的一半时，分母中各因子的模一致远离零，而分子在圆周上有界。积分误差至多为圆周长乘以被积函

> 续见 proofs/imp.cauchy-integral-formula.4.md
