# 示性函数的连续周期逼近与一致逼近
`imp.trigonometric-polynomial-l2-circle-density` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-circle-density` 三角多项式在圆周 L² 中的稠密性

一致稠密。先取连续周期函数 $g$ 满足 $\|f-g\|_2<\varepsilon/2$，再取三角多项式 $T$ 满足 $\sup_{x\in\mathbb T}|g(x)-T(x)|<\varepsilon/2$。归一化测度质量为一，故 $\|g-T\|_2<\varepsilon/2$；由三角不等式即得结论。
