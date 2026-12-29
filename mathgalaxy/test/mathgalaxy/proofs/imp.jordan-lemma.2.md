# 围道积分 $\implies$ Jordan 引理
`imp.jordan-lemma` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.trig-derivatives` 正弦与余弦的复导数 + `thm.convex-criterion` 凸性的导数判据 + `prop.integral-order` 积分的保序与估计 + `prop.integration-substitution` 换元积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.contour-length-estimate` 围道积分长度估计 → `lem.jordan` Jordan 引理

**第二步：关键不等式。** 对 $0 \le \theta \le \pi/2$ 有 $\sin\theta \ge \dfrac{2\theta}{\pi}$（正弦的二阶导数非正，对负正弦应用凸函数的二阶判据可知，正弦图像在端点连线之上），左半段可反射到右半段（用 $\sin(\pi - \theta) = \sin\theta$）。于是右半段上

> 续见 proofs/imp.jordan-lemma.3.md
