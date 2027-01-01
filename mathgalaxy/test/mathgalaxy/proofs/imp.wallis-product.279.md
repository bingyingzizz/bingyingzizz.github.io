# 正弦幂积分递推与夹逼
`imp.wallis-product` · 推出 · strong 边 · 根 `../`

`def.pi` 圆周率 π + `def.trig-function` 正弦与余弦 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `prop.trig-period` 正弦、余弦的周期与 Euler 恒等式 + `prop.trig-quotient-rules` 三角函数的平方恒等式与商的导数 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `thm.derivative-rules` 求导法则 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-order` 积分的保序与估计 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integration-by-parts` 分部积分 + `def.factorial` 阶乘 + `thm.squeeze` 夹逼定理 + `prop.limit-arithmetic` 极限的四则运算与绝对值 → `thm.wallis-product` Wallis 乘积公式

。

> **结论。**

对正整数 $n$，置 $c_n=(2n)!/(4^n(n!)^2)$。则
$$\lim_{n\to\infty}nc_n^2=\frac{1}{\pi}.$$
等价地，Wallis 乘积满足
$$\lim_{n\to\infty}\prod_{k=1}^n\frac{(2k)^2}{(2k-1)(2k+1)}=\frac{\pi}{2}.$$
