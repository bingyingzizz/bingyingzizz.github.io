# 围道积分 $\implies$ Jordan 引理
`imp.jordan-lemma` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.trig-derivatives` 正弦与余弦的复导数 + `thm.convex-criterion` 凸性的导数判据 + `prop.integral-order` 积分的保序与估计 + `prop.integration-substitution` 换元积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-length-estimate` 围道积分长度估计 → `lem.jordan` Jordan 引理

**第五步：结论。** 于是 $\left| \int_{C_R} f e^{iaz}\mathrm{d}z \right| \le \dfrac{\pi M_R}{a} \to 0$（因为 $M_R \to 0$）。∎

> 指数因子的积分抵消了弧长 $\pi R$ 带来的增长。因此只需函数在弧上的最大模随 $R \to \infty$ 趋于零，不必指定衰减速度。
