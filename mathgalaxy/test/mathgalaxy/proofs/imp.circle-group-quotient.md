# 用指数参数与平移识别圆群的商拓扑
`imp.circle-group-quotient` · 推出 · strong 边 · 根 `../`

`def.circle-group` 圆群 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-basic-operations` 紧性的基本操作 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.circle-group-quotient` 圆群的指数商表示

单位圆对复乘法与取逆封闭，取逆在单位圆上等于复共轭，因而两个运算都连续；复乘法交换，所以圆群是拓扑阿贝尔群。由 `prop.exp-properties`，复指数的加法公式给出群同态；由 `prop.complex-exp-polar` 的极坐标公式，每个单位模复数为 $e^{2\pi it}$，且核恰是整数群。在 $(-1/4,1/4)$ 上，指数的逆就是在实部为正的弧上连续取反正切再除以 $2\pi$，故同胚到开弧。平移把此局部同胚移到每一点，因此指数是开满射。

> 续见 proofs/imp.circle-group-quotient.2.md
