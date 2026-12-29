# 指数和裂项与周期积分换元
`imp.dirichlet-kernel-partial-sum` · 推出 · strong 边 · 根 `../`

`prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.riemann-product` Riemann 可积函数的乘积仍可积 → `prop.dirichlet-kernel-partial-sum` Dirichlet 核与 Fourier 部分和的误差公式

由 `prop.riemann-product`，系数积分中的乘积可积。代入并交换有限和与积分得
$$S_Nf(x)=\frac1{2\pi}\int_0^{2\pi} f(s)D_N(x-s)\,ds.$$
令 $t=x-s$。反射平移保留小区间长度并反转分割次序，故带标记的 Riemann 和对应，积分变为 $[x-2\pi,x]$ 上 $f(x-t)D_N(t)$ 的积分。被积函数以 $2\pi$ 为周期，将区间按整周期平移，再把超出 $[-\pi,\pi]$ 的一段平移到另一端，积分不变。最后减去 $f(x)$ 乘核的平均即得。
