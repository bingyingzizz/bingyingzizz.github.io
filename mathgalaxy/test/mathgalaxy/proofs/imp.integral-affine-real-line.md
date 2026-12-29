# 先对模换元，再对复值函数取极限
`imp.integral-affine-real-line` · 推出 · strong 边 · 根 `../`

`prop.integration-substitution` 换元积分 + `prop.integrable-examples` 哪些函数可积 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 → `lem.integral-affine-real-line` 全实轴上的仿射换元

令 $I_N=[b-|a|N,b+|a|N]$。对 $H=|h|$ 或 $h$，用 `prop.integration-substitution` 作 $u=ax+b$ 的换元。$a<0$ 时交换端点，得到
$$\int_{-N}^NH(ax+b)\,dx=|a|^{-1}\int_{I_N}H(u)\,du.$$
复值情形分别计算实部和虚部。闭区间上各函数连续有界，故各分量 Riemann 可积，再由 `prop.riemann-implies-lebesgue` 可将两边视作 Lebesgue 积分。两列区间均递增耗尽实轴，对 $|h|$ 用 `thm.mct` 得第一式。于是 $|h(ax+b)|$ 与 $|h(u)|$ 分别给出左右两边的可积控制函数，对 $h$ 用 `thm.dct` 得第二式。
