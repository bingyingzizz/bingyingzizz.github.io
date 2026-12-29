# 留数定理 $\implies$ 实轴上有理函数的积分
`imp.integral-rational` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `prop.improper-comparison` 反常积分的比较判敛 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integrable-examples` 哪些函数可积 → `thm.integral-rational` 实轴上有理函数的积分

**第四步：令 $\rho \to \infty$。** 实轴上无极点，故 $R$ 在每个有限闭区间上连续可积。两端都有 $|R(x)|\le C/x^2$。对充分大的 $T>0$，由原函数 $-C/x$ 可知 $C/x^2$ 在 $[T,+\infty)$ 和 $(-\infty,-T]$ 上的积分均为 $C/T$。由反常积分的比较判据，左右两端分别绝对收敛。因此第一项趋于通常的反常积分，第二项趋零，右端保持不变。于是

> 续见 proofs/imp.integral-rational.4.md
