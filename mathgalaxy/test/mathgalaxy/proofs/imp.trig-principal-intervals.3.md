# 先确定余弦的符号，再平移区间
`imp.trig-principal-intervals` · 推出 · strong 边 · 根 `../`

`def.trig-function` 正弦与余弦 + `prop.trig-period` 正弦、余弦的周期与 Euler 恒等式 + `prop.trig-quotient-rules` 三角函数的平方恒等式与商的导数 + `prop.trig-derivatives` 正弦与余弦的复导数 + `thm.derivative-rules` 求导法则 + `thm.mvt` Lagrange 中值定理 + `thm.monotone-inverse` 反函数连续 + `def.pi` 圆周率 π + `thm.ivt` 介值定理 → `prop.trig-principal-intervals` 三角函数在主值区间上的双射

由 `prop.trig-quotient-rules`，正切在 $(-a,a)$ 上导数为正。靠近任一端点，分母从正侧趋于零，分子趋于相应的 $-1$ 或 $1$。故两端极限如上；由连续性与介值定理，正切的像是整个实数集。最后用 `thm.monotone-inverse`，三个像都是区间，反函数连续。
