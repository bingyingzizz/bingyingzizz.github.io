# 通分取实部，再对常值函数用 Cauchy 积分公式
`imp.poisson-kernel-properties` · 推出 · strong 边 · 根 `../`

`def.poisson-kernel` Poisson 核 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `prop.complex-triangle` 模长的三角不等式 → `prop.poisson-kernel-properties` Poisson 核的基本性质

$$\frac{1}{2\pi}\int_0^{2\pi}\frac{\zeta}{\zeta-z}\,\mathrm{d}\theta=\frac{1}{2\pi i}\oint_{|\zeta|=r}\frac{\mathrm{d}\zeta}{\zeta-z}=1.$$

又 $\dfrac{\zeta+z}{\zeta-z}=\dfrac{2\zeta}{\zeta-z}-1$，所以它的圆周平均是 $2-1=1$。取实部并用第一条，即得核的圆周平均为一。

**边界附近的估计。** 设 $|\zeta-\xi|\ge\delta$ 且 $|z-\xi|<\delta/2$。由三角不等式，$|\zeta-z|\ge|\zeta-\xi|-|z-\xi|>\delta/2$，代入核的定义即得 $P_r(z,\theta)\le4(r^2-|z|^2)/\delta^2$。右端与 $\zeta$ 无关。当 $z\to\xi$ 时 $|z|\to r$，右端趋于零，故收敛是一致的。
