# 留数定理 $\implies$ 三角有理函数的积分
`imp.integral-trig` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `prop.residue-at-pole` 极点处的留数公式 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `def.contour-integral` 复围道积分 + `prop.trig-derivatives` 正弦与余弦的复导数 → `thm.integral-trig` 三角有理函数的积分

**第一步：代换。** 令 $z = e^{i\theta}$，$\theta$ 从 $0$ 走到 $2\pi$ 时 $z$ 逆时针走完单位圆一圈。此时

$$\cos\theta = \frac{z + z^{-1}}{2}, \qquad \sin\theta = \frac{z - z^{-1}}{2 i}, \qquad \mathrm{d}\theta = \frac{\mathrm{d}z}{i z}.$$

**第二步：化成有理函数的围道积分。** 代入得

$$\int_0^{2\pi} R(\cos\theta, \sin\theta)\,\mathrm{d}\theta = \oint_{|z| = 1} R\left( \frac{z + z^{-1}}{2}, \frac{z - z^{-1}}{2i} \right)\frac{\mathrm{d}z}{i z},$$

> 续见 proofs/imp.integral-trig.2.md
