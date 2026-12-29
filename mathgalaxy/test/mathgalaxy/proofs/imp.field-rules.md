# 环公理 $\implies$ 基本等式
`imp.field-rules` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `prop.group-basic` 群的基本性质 → `prop.field-rules` 环与域的基本等式

**(i)** $0 \cdot a = (0 + 0)\cdot a = 0 \cdot a + 0 \cdot a$。两边加上 $-(0 \cdot a)$ 得 $0 = 0 \cdot a$；$a \cdot 0 = 0$ 同理。

**(ii)** $(-a)b + ab = ((-a) + a)b = 0 \cdot b = 0$，故 $(-a)b = -(ab)$（加法逆元唯一）。同理 $a(-b) = -(ab)$。再用一次：

$$(-a)(-b) = -\bigl(a(-b)\bigr) = -\bigl(-(ab)\bigr) = ab.$$

**(iii)** $(-1)a = -(1 \cdot a) = -a$（用 (ii) 与幺元）。
