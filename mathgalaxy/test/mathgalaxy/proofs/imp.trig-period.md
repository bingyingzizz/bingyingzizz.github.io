# 从余弦的首个正零点计算指数的周期
`imp.trig-period` · 推出 · strong 边 · 根 `../`

`prop.pi-exists` 余弦的首个正零点 + `def.pi` 圆周率 π + `def.trig-function` 正弦与余弦 + `thm.euler-formula` Euler 公式 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.trig-series-radius` 正弦与余弦的收敛半径 → `prop.trig-period` 正弦、余弦的周期与 Euler 恒等式

由 `prop.pi-exists` 和 `def.pi`，令 $a=\pi/2\in(0,2)$，则 $\cos a=0$。正弦级数第三项起两两相加为正，故 $\sin a\ge a-a^3/6>0$。由 `thm.euler-formula`及奇偶性，$1=\exp(ia)\exp(-ia)=\sin^2 a$，所以 $\sin a=1$。于是 $\exp(ia)=i$，由 `prop.exp-properties` 平方得 $\exp(i\pi)=-1$，再平方得 $\exp(2\pi i)=1$。从而 $\exp(\pm i(z+2\pi))=\exp(\pm iz)$，将两式相加、相减并用 `thm.euler-formula`，即得两个周期等式。
