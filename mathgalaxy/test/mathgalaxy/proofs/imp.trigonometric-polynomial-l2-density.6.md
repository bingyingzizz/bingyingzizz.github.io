# 从阶梯函数经连续周期函数过渡到三角多项式
`imp.trigonometric-polynomial-l2-density` · 推出 · strong 边 · 根 `../`

`prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.darboux-criterion` Darboux 判据 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-density` 三角多项式对圆周上 Riemann 可积函数的均方逼近

$e_1$ 区分圆周上的点。由 `thm.stone-weierstrass-complex` 得到一致稠密性。给定 $\varepsilon>0$，先取 $\|f-g\|<\varepsilon/2$，再取频率在 $[-K,K]$ 中的三角多项式 $T$ 使 $\sup_x|g(x)-T(x)|<\varepsilon/2$。归一化测度的总质量为 $1$，故 $\|g-T\|<\varepsilon/2$，从而 $\|f-T\|<\varepsilon$。
