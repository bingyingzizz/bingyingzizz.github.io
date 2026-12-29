# 商构造 + $\mathbb{N}$ 的运算律 $\implies$ $\mathbb{Z}$ 是整环
`imp.int-ring` · 推出 · strong 边 · 根 `../`

`def.int` 整数 ℤ + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 → `thm.int-ring` ℤ 是交换整环

**序。** 由 `prop.nat-well-order`，自然数的序是全序。由 `prop.nat-order-arithmetic`，不等式两边可以同时加上或消去同一个自然数，且 $m\le n$ 时有 $p$ 使 $m+p=n$。下面几次用到这三点。

> 续见 proofs/imp.int-ring.5.md
