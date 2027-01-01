# 示性函数的连续周期逼近与一致逼近
`imp.trigonometric-polynomial-l2-circle-density` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `thm.minkowski` Minkowski 不等式 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `thm.stone-weierstrass-complex` Stone–Weierstrass（复情形） → `prop.trigonometric-polynomial-l2-circle-density` 三角多项式在圆周 L² 中的稠密性

**最后作一致逼近。** 记 $e_k(x)=e^{ikx}$。由 `prop.circle-exponential-orthogonality`，$e_0=1$、$e_je_k=e_{j+k}$、$\overline{e_k}=e_{-k}$，故三角多项式构成含单位、对共轭封闭的连续函数代数。两点的差角可模 $2\pi$ 取在 $[-\pi,\pi]$ 中；若 $e_1$ 在两点取同值，由余弦偶性与 `prop.trig-principal-intervals` 的严格单调性，差角为零。于是该代数分离点，由 `thm.stone-weierstrass-complex` 在连续函数中

> 续见 proofs/imp.trigonometric-polynomial-l2-circle-density.6.md
