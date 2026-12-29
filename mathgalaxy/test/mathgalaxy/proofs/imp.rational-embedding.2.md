# 依次确定自然数、整数和分式的像
`imp.rational-embedding` · 推出 · strong 边 · 根 `../`

`def.nat-arith` 自然数的加法与乘法 + `def.int` 整数 ℤ + `thm.int-ring` ℤ 是交换整环 + `prop.nat-order-arithmetic` 自然数的序与运算 + `thm.rat-ordered-field` ℚ 是有序域 + `prop.order-rules` 序与四则运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `thm.induction` 归纳原理与递推定义 → `prop.rational-embedding` 有理数域到有序域的唯一嵌入

**整数。** 令 $j([a,b])=\nu(a)-\nu(b)$。若 $[a,b]=[c,d]$，则 $a+d=b+c$，故 $\nu(a)-\nu(b)=\nu(c)-\nu(d)$，$j$ 有定义。它显然保持加法，且 $j([1,0])=1$。由
$$\nu(ac+bd)-\nu(ad+bc)=(\nu(a)-\nu(b))(\nu(c)-\nu(d)),$$
它也保持乘法。若 $[a,b]>0$，则 $a>b$，由 `prop.nat-order-arithmetic` 有 $p\ne0$ 使 $a=b+p$，故 $j([a,b])=\nu(p)>0$。非零整数或其相反数为正，所以 $j$ 是单射。

任一保幺环同态 $\mathbb Z\to K$ 把 $1$ 送到 $1$，由归纳法在自然数上等于 $\nu$，再取差便知它等于 $j$。

> 续见 proofs/imp.rational-embedding.3.md
