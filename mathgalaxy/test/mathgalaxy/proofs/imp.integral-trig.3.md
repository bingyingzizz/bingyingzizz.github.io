# 留数定理 $\implies$ 三角有理函数的积分
`imp.integral-trig` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `prop.residue-at-pole` 极点处的留数公式 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `def.contour-integral` 复围道积分 + `prop.trig-derivatives` 正弦与余弦的复导数 → `thm.integral-trig` 三角有理函数的积分

分母的两个实根中，较小者小于负一，而两根之积为 $1$，故恰有一根 $z_{+} = -a + \sqrt{a^2 - 1}$ 在圆内。由极点留数公式，圆内单极点处的留数等于分母导数在该点取值的倒数，即 $\dfrac{1}{2\sqrt{a^2 - 1}}$。

于是积分 $= \dfrac{2}{i}\cdot\dfrac{2\pi i}{2\sqrt{a^2 - 1}} = \dfrac{2\pi}{\sqrt{a^2 - 1}}$。

∎
