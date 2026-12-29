# 留数定理 $\implies$ 实轴上有理函数的积分
`imp.integral-rational` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `prop.improper-comparison` 反常积分的比较判敛 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integrable-examples` 哪些函数可积 → `thm.integral-rational` 实轴上有理函数的积分

**第一步：围道。** 取 $\Gamma_{\rho}$ 为 $[-\rho, \rho]$ 加以上半平面的半圆弧 $C_{\rho}$（逆时针）。$\rho$ 充分大时 $\Gamma_{\rho}$ 围住 $R(z)$ 的全部上半平面极点。

**第二步：$C_{\rho}$ 上一致趋零。** $\deg Q \ge \deg P + 2$。将分子、分母分别除以各自最高次幂，则二者在无穷远处都趋于非零首项系数（零分子情形显然），因而存在 $C$、$\rho_0$ 使 $|R(z)| \le C/|z|^2$（$|z| \ge \rho_0$）。由围道积分的长度估计，得

> 续见 proofs/imp.integral-rational.2.md
