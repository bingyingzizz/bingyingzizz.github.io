# 从阶梯函数经连续周期函数过渡到三角多项式
`imp.trigonometric-polynomial-l2-density` · 推出 · strong 边 · 根 `../`

`prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.darboux-criterion` Darboux 判据 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-density` 三角多项式对圆周上 Riemann 可积函数的均方逼近

**用阶梯函数逼近。** 先设 $f$ 为实值且 $|f|\le M$。选取分割，在每个小区间 $I$ 的内部令 $s$ 恒等于其中某一点的函数值，在有限个分点处令 $s=0$。区间内部有 $|f-s|\le\operatorname{osc}_I f\le2M$，分点集合为零测集，故
$$\|f-s\|^2\le\frac{2M}{2\pi}\sum_I |I|\operatorname{osc}_I f.$$
右端的和正是 Darboux 上下和之差，由 `thm.darboux-criterion` 可以任意小。

> 续见 proofs/imp.trigonometric-polynomial-l2-density.3.md
