# 两次使用 Cauchy 积分公式，相减得到 Poisson 核
`imp.poisson-formula` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.harmonic-conjugate` 调和函数的共轭 + `def.poisson-kernel` Poisson 核 → `thm.poisson-formula` Poisson 积分公式

其中 $(\zeta - z)(\overline{z} - \overline{\zeta}) = -(\zeta - z)\overline{(\zeta - z)} = -|\zeta - z|^2$。右端正是 Poisson 核 $P_r(z,\theta)$，它取实值。于是

$$f(z) = \frac{1}{2\pi}\int_0^{2\pi} \frac{r^2 - |z|^2}{|r e^{i\theta} - z|^2}\, f(r e^{i\theta})\,\mathrm{d}\theta.$$

**第四步：取实部。** 核取实值，两端取实部即得 $u$ 的公式。
