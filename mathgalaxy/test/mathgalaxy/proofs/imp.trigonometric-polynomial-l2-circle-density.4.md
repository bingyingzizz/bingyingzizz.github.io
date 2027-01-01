# 示性函数的连续周期逼近与一致逼近
`imp.trigonometric-polynomial-l2-circle-density` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-circle-density` 三角多项式在圆周 L² 中的稠密性

**从示性函数到一般函数。** 由 `prop.dense-simple-compact-support` 取 $p=2$，简单函数在此测度空间的 $L^2$ 中稠密。任一复值简单函数是有限个示性函数的线性组合；逐项使用刚才的连续逼近，再用 `thm.minkowski` 控制有限线性组合的误差。因此连续周期函数在 $L^2(\mathbb T)$ 中稠密。

> 续见 proofs/imp.trigonometric-polynomial-l2-circle-density.5.md
