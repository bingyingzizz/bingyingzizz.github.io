# 留数定理 $\implies$ 三角有理函数的积分
`imp.integral-trig` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `prop.residue-at-pole` 极点处的留数公式 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `def.contour-integral` 复围道积分 + `prop.trig-derivatives` 正弦与余弦的复导数 → `thm.integral-trig` 三角有理函数的积分

被积函数是 $z$ 的有理函数（$z^{\pm 1}$ 经有限次加、减、乘、除得到）。取题设中分母在实单位圆上非零的表示。当 $|z|=1$ 时，代入的两个变量正是 $\cos\theta,\sin\theta$，而 $iz\ne0$，所以新分母也不为零。

**第三步：用留数定理。** 把代换后的被积函数记作 $g(z)$。由上一步，$g$ 在单位圆上无极点，故积分 $= 2\pi i \sum_{|a_k| < 1} \operatorname{Res}(g, a_k)$，只对**圆内**的极点求和。

**第四步：检验一个算例。** 对 $a > 1$，代换后

$$\int_0^{2\pi}\frac{\mathrm{d}\theta}{a + \cos\theta} = \frac{2}{i}\oint_{|z|=1}\frac{\mathrm{d}z}{z^2 + 2az + 1}.$$

> 续见 proofs/imp.integral-trig.3.md
