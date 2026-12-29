# 用积分控制上界，反向在正弦因子交替取正一和负一处取分点
`imp.bv-oscillation` · 推出 · strong 边 · 根 `../`

`def.bounded-variation` 有界变差函数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.p-series` p-级数 + `prop.trig-derivatives` 正弦与余弦的复导数 + `prop.trig-period` 正弦、余弦的周期与 Euler 恒等式 → `prop.bv-oscillation` 幂次振荡函数有界变差的临界指数

对 $u(x)=x^a\sin(x^{-b})$，$a,b>0$，在 $x>0$ 有 $|u^{\prime}(x)|\le ax^{a-1}+bx^{a-b-1}$。若 $a>b$，右边在 $(0,R]$ 积分有限。对正端点的每一小段由微积分基本定理用该积分控制增量；首段左端为零时令正端点向零趋近，利用 $u(0)=0$ 处的连续性。对分割求和即得变差有限。

> 续见 proofs/imp.bv-oscillation.2.md
