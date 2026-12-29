# 商构造 + $\mathbb{N}$ 的运算律 $\implies$ $\mathbb{Z}$ 是整环
`imp.int-ring` · 推出 · strong 边 · 根 `../`

`def.int` 整数 ℤ + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 → `thm.int-ring` ℤ 是交换整环

**等价关系。** 自反性、对称性由加法交换律得出。若 $a+d=b+c$ 且 $c+f=d+e$，相加并消去 $c+d$ 即得 $a+f=b+e$，故关系传递。

**良定义。** 若 $[a,b] = [a',b']$、$[c,d] = [c',d']$（即 $a + b' = a' + b$、$c + d' = c' + d$），则把两式相加并重排得 $(a+c) + (b'+d') = (a'+c') + (b+d)$，即加法良定义。

> 续见 proofs/imp.int-ring.2.md
