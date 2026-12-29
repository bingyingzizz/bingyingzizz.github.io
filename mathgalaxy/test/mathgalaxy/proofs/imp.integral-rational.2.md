# 留数定理 $\implies$ 实轴上有理函数的积分
`imp.integral-rational` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `prop.improper-comparison` 反常积分的比较判敛 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integrable-examples` 哪些函数可积 → `thm.integral-rational` 实轴上有理函数的积分

$$\left| \int_{C_{\rho}} R(z)\,\mathrm{d}z \right| \le \frac{C}{\rho^2}\cdot \pi \rho = \frac{\pi C}{\rho} \to 0.$$

**第三步：留数定理。** 由留数定理

$$\int_{-\rho}^{\rho} R(x)\,\mathrm{d}x + \int_{C_{\rho}} R(z)\,\mathrm{d}z = 2\pi i \sum_{\operatorname{Im} a_k > 0} \operatorname{Res}(R, a_k).$$

> 续见 proofs/imp.integral-rational.3.md
