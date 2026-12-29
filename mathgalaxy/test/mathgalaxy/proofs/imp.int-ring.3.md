# 商构造 + $\mathbb{N}$ 的运算律 $\implies$ $\mathbb{Z}$ 是整环
`imp.int-ring` · 推出 · strong 边 · 根 `../`

`def.int` 整数 ℤ + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 → `thm.int-ring` ℤ 是交换整环

**环公理。** 加法按分量计算，故结合、交换。乘法公式交换两对代表元后不变。再取 $[e,f]$ 为第三个因子，按两种顺序展开三者的乘积，第一分量都是 $ace+bde+adf+bcf$，第二分量都是 $acf+bdf+ade+bce$，故乘法结合。固定 $[a,b]$ 后，乘积两分量 $ac+bd$ 和 $ad+bc$ 都对 $(c,d)$ 的分量加法可加，故有分配律。上述整理只用自然数运算律。零元是 $[0,0]$，幺元是 $[1,0]$，且 $[1,0] \ne [0,0]$（否则 $1 + 0 = 0 + 0$，而 $1 = S(0) \ne 0$）。加法逆元是 $-[a,b] = [b,a]$（因 $[a,b] + [b,a] = [a+b,\ a+b] = 0$）。

> 续见 proofs/imp.int-ring.4.md
