# 把反函数的差商倒过来
`imp.inverse-trig-derivatives` · 推出 · strong 边 · 根 `../`

`prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `prop.trig-quotient-rules` 三角函数的平方恒等式与商的导数 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 + `def.inverse-trig` 反三角函数 → `prop.inverse-trig-derivatives` 反三角函数的导数与端点

令 $f$ 是 `prop.trig-principal-intervals` 中的一个限制，$g$ 为其反函数。取 $y=g(x)$，$v=g(t)$。当 $t\to x$ 且 $t\ne x$ 时，反函数 $g$ 的连续性和单射性给出 $v\to y$ 且 $v\ne y$，于是
$$\frac{g(t)-g(x)}{t-x}=\left(\frac{f(v)-f(y)}{v-y}\right)^{-1}.$$
若 $f'(y)\ne0$，右边趋于 $1/f'(y)$。正弦支上 $\cos y>0$，余弦支上 $\sin y>0$（均取区间内部），故由 `prop.trig-quotient-rules` 和 `prop.trig-derivatives`，由两支相应三角函数的平方和为一、符号以及非负平方根的唯一性可知，两支的导数分别为 $\sqrt{1-x^2}$ 和 

> 续见 proofs/imp.inverse-trig-derivatives.2.md
