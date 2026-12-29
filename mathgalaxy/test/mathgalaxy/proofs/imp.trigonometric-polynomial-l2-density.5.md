# 从阶梯函数经连续周期函数过渡到三角多项式
`imp.trigonometric-polynomial-l2-density` · 推出 · strong 边 · 根 `../`

`prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.darboux-criterion` Darboux 判据 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-density` 三角多项式对圆周上 Riemann 可积函数的均方逼近

**用三角多项式逼近。** 圆周是紧 Hausdorff 空间。令 $e_k(x)=e^{ikx}$。由 `prop.circle-exponential-orthogonality` 中的 $e_0=1$、$e_je_k=e_{j+k}$、$\overline{e_k}=e_{-k}$，三角多项式构成含单位且对共轭封闭的连续函数代数。两点之差可模 $2\pi$ 取在 $[-\pi,\pi]$ 中。若两点的 $e_1$ 相同，则差角的余弦为 $1$，由余弦的偶性和 `prop.trig-principal-intervals` 的严格单调性，差角只能为零。故 

> 续见 proofs/imp.trigonometric-polynomial-l2-density.6.md
