# 依次确定自然数、整数和分式的像
`imp.rational-embedding` · 推出 · strong 边 · 根 `../`

`def.nat-arith` 自然数的加法与乘法 + `def.int` 整数 ℤ + `thm.int-ring` ℤ 是交换整环 + `prop.nat-order-arithmetic` 自然数的序与运算 + `thm.rat-ordered-field` ℚ 是有序域 + `prop.order-rules` 序与四则运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `thm.induction` 归纳原理与递推定义 → `prop.rational-embedding` 有理数域到有序域的唯一嵌入

**次序。** 设 $q<r$，把 $r-q$ 写成 $a/b$，其中 $b>0$，则 $a>0$。于是 $\iota_K(r)-\iota_K(q)=j(a)j(b)^{-1}>0$。反过来，若 $\iota_K(q)<\iota_K(r)$，则 $r\le q$ 会给出 $\iota_K(r)\le\iota_K(q)$，矛盾，所以 $q<r$。

最后，$g\circ\iota_K$ 是 $\mathbb Q\to L$ 的保幺环同态，由唯一性它等于 $\iota_L$。∎
