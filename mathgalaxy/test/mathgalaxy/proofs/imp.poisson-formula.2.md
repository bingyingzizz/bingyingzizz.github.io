# 两次使用 Cauchy 积分公式，相减得到 Poisson 核
`imp.poisson-formula` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.harmonic-conjugate` 调和函数的共轭 + `def.poisson-kernel` Poisson 核 → `thm.poisson-formula` Poisson 积分公式

**第二步：凑一个零积分。** 当 $z=0$ 时，第一步的权函数与 Poisson 核都恒为一，故可直接跳到第四步。以下设 $z\ne0$。点 $r^2/\overline{z}$ 的模 $r^2/|z|$ 大于 $r$，故 $g(\zeta):=\dfrac{\zeta f(\zeta)}{\zeta - r^2/\overline{z}}$ 在闭圆盘 $|\zeta| \le r$ 的一个开邻域上全纯，且 $g(0)=0$。在圆心对 $g$ 用 Cauchy 积分公式，并同样代入 $\mathrm{d}\zeta = i\zeta\,\mathrm{d}\theta$，得到：

$$0 = \frac{1}{2\pi}\int_0^{2\pi} \frac{\zeta\, f(\zeta)}{\zeta - r^2/\overline{z}}\,\mathrm{d}\theta.$$

> 续见 proofs/imp.poisson-formula.3.md
