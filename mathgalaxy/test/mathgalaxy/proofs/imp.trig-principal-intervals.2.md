# 先确定余弦的符号，再平移区间
`imp.trig-principal-intervals` · 推出 · strong 边 · 根 `../`

`def.trig-function` 正弦与余弦 + `prop.trig-period` 正弦、余弦的周期与 Euler 恒等式 + `prop.trig-quotient-rules` 三角函数的平方恒等式与商的导数 + `prop.trig-derivatives` 正弦与余弦的复导数 + `thm.derivative-rules` 求导法则 + `thm.mvt` Lagrange 中值定理 + `thm.monotone-inverse` 反函数连续 + `def.pi` 圆周率 π + `thm.ivt` 介值定理 → `prop.trig-principal-intervals` 三角函数在主值区间上的双射

令 $h(x)=\cos(x+a)+\sin x$，$k(x)=\sin(x+a)-\cos x$。则 $h'=-k$，$k'=h$，由乘积求导法则，$(h^2+k^2)'=2h(-k)+2kh=0$。在零点两项均为零，由中值定理得 $h=k=0$。因此 $\cos(x+a)=-\sin x$，且 $\sin(x+a)=\cos x$（由 $k=0$），故正弦在 $(0,\pi)$ 内为正。又 $\cos y=-\sin(y-a)$。当 $y$ 从 $0$ 到 $\pi$ 时，$y-a$ 从 $-a$ 到 $a$，故余弦严格递减，端值为 $1,-1$。

> 续见 proofs/imp.trig-principal-intervals.3.md
