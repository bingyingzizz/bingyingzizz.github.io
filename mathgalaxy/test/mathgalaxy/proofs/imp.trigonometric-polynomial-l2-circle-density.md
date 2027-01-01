# 示性函数的连续周期逼近与一致逼近
`imp.trigonometric-polynomial-l2-circle-density` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-circle-density` 三角多项式在圆周 L² 中的稠密性

**先逼近示性函数。** 设 $E\subseteq\mathbb T$ 可测。在半开区间 $[0,2\pi)$ 取其示性函数，并在区间外延拓为零，得到实轴上的 $L^1$ 函数 $\chi_E$。由 `thm.approximation-L1`，可取紧支撑连续函数 $h$ 使 $\int_{\mathbb R}|\chi_E-h|\,dx$ 任意小。将实部截断到区间 $[0,1]$，记 $u=\max(0,\min(1,\operatorname{Re}h))$。逐点有 $|\chi_E-u|\le|\chi_E-h|$ 以及 $|\chi_E-u|\le1$，故

> 续见 proofs/imp.trigonometric-polynomial-l2-circle-density.2.md
