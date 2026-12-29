# 由分配律与加法消去计算
`imp.vector-scalar-laws` · 推出 · strong 边 · 根 `../`

`prop.group-basic` 群的基本性质 + `def.vector-space` 向量空间 → `prop.vector-scalar-laws` 零标量、零向量与非零数乘

由分配律 $0_Kv=(0_K+0_K)v=0_Kv+0_Kv$，在加法群中消去 $0_Kv$ 得 $0_Kv=0_V$。对 $a(0_V+0_V)$ 同理。于是
$$av+(-a)v=(a-a)v=0_V,\qquad av+a(-v)=a(v-v)=0_V.$$
逆元唯一给出负号公式。若 $a\ne0$，由结合律与单位律，$a^{-1}(av)=v$ 且 $a(a^{-1}w)=w$。故 $av=0_V$ 时必有 $v=a^{-1}0_V=0_V$，反向已由前两式证明。

> **结论。**

设 $V$ 是域 $K$ 上的向量空间。对 $a\in K$ 和 $v\in V$，
$$0_Kv=0_V,\qquad a0_V=0_V,\qquad (-a)v=-(av)=a(-v).$$
当 $a\ne0$ 时，数乘 $v\mapsto av$ 是双射，其逆为 $w\mapsto a^{-1}w$。特别地，$av=0_V$ 当且仅当 $a=0_K$ 或 $v=0_V$。
