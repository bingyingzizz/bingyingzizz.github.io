# 依次确定自然数、整数和分式的像
`imp.rational-embedding` · 推出 · strong 边 · 根 `../`

`def.nat-arith` 自然数的加法与乘法 + `def.int` 整数 ℤ + `thm.int-ring` ℤ 是交换整环 + `prop.nat-order-arithmetic` 自然数的序与运算 + `thm.rat-ordered-field` ℚ 是有序域 + `prop.order-rules` 序与四则运算 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `thm.induction` 归纳原理与递推定义 → `prop.rational-embedding` 有理数域到有序域的唯一嵌入

记 $1=1_K$。由 `thm.induction` 递推定义 $\nu:\mathbb N\to K$，使 $\nu(0)=0$、$\nu(S(n))=\nu(n)+1$。固定 $m$ 对 $n$ 归纳，得 $\nu(m+n)=\nu(m)+\nu(n)$，再由此得 $\nu(mn)=\nu(m)\nu(n)$。由 `prop.order-rules`，$K$ 中 $0<1$ 且正元之和为正，所以 $n\ne0$ 时 $\nu(n)>0$。

> 续见 proofs/imp.rational-embedding.2.md
