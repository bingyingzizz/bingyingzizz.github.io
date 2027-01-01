# 示性函数的连续周期逼近与一致逼近
`imp.trigonometric-polynomial-l2-circle-density` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-circle-density` 三角多项式在圆周 L² 中的稠密性

$$\|\chi_E-u\|_2^2\le\frac1{2\pi}\int_0^{2\pi}|\chi_E-u|\,dx\le\frac1{2\pi}\int_{\mathbb R}|\chi_E-h|\,dx.$$

$u$ 不一定在圆周的接缝处连续。对 $0<\delta<\pi$，取连续函数 $\theta_\delta:[0,2\pi]\to[0,1]$，在 $[\delta,2\pi-\delta]$ 恒为一，在两个端点为零（两端作线性插值）。$v=\theta_\delta u$ 可连续延拓为周期函数；它与 $u$ 只在总长至多 $2\delta$ 的两端区间不同，差的绝对值至多一，所以

> 续见 proofs/imp.trigonometric-polynomial-l2-circle-density.3.md
