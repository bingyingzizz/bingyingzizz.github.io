# 两次使用 Cauchy 积分公式，相减得到 Poisson 核
`imp.poisson-formula` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.harmonic-conjugate` 调和函数的共轭 + `def.poisson-kernel` Poisson 核 → `thm.poisson-formula` Poisson 积分公式

由调和共轭存在定理在圆盘上的情形，有 $B(0,R)$ 上的全纯函数 $f$ 使 $u = \operatorname{Re} f$。固定 $0<r<R$ 与 $|z| < r$，闭圆盘 $|\zeta|\le r$ 含于 $B(0,R)$。

**第一步：把圆周积分写成 $\theta$。** 在 $|\zeta| = r$ 上 $\mathrm{d}\zeta = i\zeta\,\mathrm{d}\theta$，故

$$f(z) = \frac{1}{2\pi i}\oint_{|\zeta| = r} \frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta = \frac{1}{2\pi}\int_0^{2\pi} \frac{\zeta\, f(\zeta)}{\zeta - z}\,\mathrm{d}\theta.$$

> 续见 proofs/imp.poisson-formula.2.md
