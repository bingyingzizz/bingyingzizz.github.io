# 留数定理 $\implies$ 实轴上有理函数的积分
`imp.integral-rational` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 + `prop.improper-comparison` 反常积分的比较判敛 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integrable-examples` 哪些函数可积 → `thm.integral-rational` 实轴上有理函数的积分

$$\int_{-\infty}^{\infty} R(x)\,\mathrm{d}x = 2\pi i \sum_{\operatorname{Im} a_k > 0} \operatorname{Res}(R, a_k).$$

**第五步：为什么右边是实数。** $R$ 取实值 $\implies$ 左边是实数；由上式，留数和等于这个实数除以 $2\pi i$，故其实部为零。∎

> $\deg Q \ge \deg P + 2$ 保证大半圆弧上的积分为 $O(1/R)$。条件 $Q$ 在实轴上无零点排除了积分路径上的极点。
