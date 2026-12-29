# 依次确定自然数、整数和分式的像
`imp.rational-embedding` · 推出 · strong 边 · 根 `../`

`def.nat-arith` 自然数的加法与乘法 + `def.int` 整数 ℤ + `thm.int-ring` ℤ 是交换整环 + `prop.nat-order-arithmetic` 自然数的序与运算 + `thm.rat-ordered-field` ℚ 是有序域 + `prop.order-rules` 序与四则运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `thm.induction` 归纳原理与递推定义 → `prop.rational-embedding` 有理数域到有序域的唯一嵌入

**分式。** $\mathbb Z$ 是整环，`def.rat` 中分式的相等条件与运算就是 $\operatorname{Frac}(\mathbb Z)$ 的相等条件与运算。由 `prop.fraction-field-universal`，$j$ 唯一地延拓为 $\iota_K(a/b)=j(a)j(b)^{-1}$，且 $\iota_K$ 是单射。任一保幺环同态 $\mathbb Q\to K$ 限制到 $\mathbb Z$ 上都等于 $j$，所以就是 $\iota_K$。

> 续见 proofs/imp.rational-embedding.4.md
