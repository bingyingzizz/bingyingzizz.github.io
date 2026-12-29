# 先确定余弦的符号，再平移区间
`imp.trig-principal-intervals` · 推出 · strong 边 · 根 `../`

`def.trig-function` 正弦与余弦 + `prop.trig-period` 正弦、余弦的周期与 Euler 恒等式 + `prop.trig-quotient-rules` 三角函数的平方恒等式与商的导数 + `prop.trig-derivatives` 正弦与余弦的复导数 + `thm.derivative-rules` 求导法则 + `thm.mvt` Lagrange 中值定理 + `thm.monotone-inverse` 反函数连续 + `def.pi` 圆周率 π + `thm.ivt` 介值定理 → `prop.trig-principal-intervals` 三角函数在主值区间上的双射

记 $a=\pi/2$。由 `def.pi`，$a$ 是余弦的首个正零点。余弦连续且为偶函数，在原点取值 $1$，由 `thm.ivt` 可知它在 $(-a,a)$ 内为正。由 `prop.trig-derivatives` 与 `thm.mvt`，正弦在闭区间 $[-a,a]$ 上严格递增。由 `prop.trig-period` 和奇性，两端的值是 $-1,1$。

> 续见 proofs/imp.trig-principal-intervals.2.md
