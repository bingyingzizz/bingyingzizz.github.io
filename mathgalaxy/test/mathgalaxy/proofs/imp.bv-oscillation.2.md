# 用积分控制上界，反向在正弦因子交替取正一和负一处取分点
`imp.bv-oscillation` · 推出 · strong 边 · 根 `../`

`def.bounded-variation` 有界变差函数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.p-series` p-级数 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.trig-period` 正弦、余弦的周期与 Euler 恒等式 → `prop.bv-oscillation` 幂次振荡函数有界变差的临界指数

反之，取 $x_k=(\pi/2+k\pi)^{-1/b}$，从充分大的 $k$ 开始均在 $(0,R]$。相邻点函数值异号，增量的模为 $x_k^a+x_{k+1}^a$，由 $\pi/2+k\pi\le 2\pi k$（$k\ge1$），该增量至少为 $(2\pi k)^{-a/b}$。当 $a\le b$，这些增量的有限和无界，特别是 $x\sin(1/x)$ 在原点附近变差无限。对 $\sin(1/x)$ 本身，相邻增量的模更恒为二。
