# 通分取实部，再对常值函数用 Cauchy 积分公式
`imp.poisson-kernel-properties` · 推出 · strong 边 · 根 `../`

`def.poisson-kernel` Poisson 核 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `prop.complex-triangle` 模长的三角不等式 → `prop.poisson-kernel-properties` Poisson 核的基本性质

**实部表示。** 因 $|\zeta|=r$，$(\zeta+z)(\overline{\zeta}-\overline{z})=r^2-|z|^2+(z\overline{\zeta}-\zeta\overline{z})$。括号中的两项互为共轭，差是纯虚数。故

$$\operatorname{Re}\frac{\zeta+z}{\zeta-z}=\operatorname{Re}\frac{(\zeta+z)(\overline{\zeta}-\overline{z})}{|\zeta-z|^2}=\frac{r^2-|z|^2}{|\zeta-z|^2}=P_r(z,\theta).$$

**正性。** 由 $|z|<r=|\zeta|$，$r^2-|z|^2>0$，且 $|\zeta-z|^2>0$。

**归一性。** 在圆周上 $\mathrm{d}\zeta=i\zeta\,\mathrm{d}\theta$。对常值函数 $1$ 用 Cauchy 积分公式，得

> 续见 proofs/imp.poisson-kernel-properties.2.md
