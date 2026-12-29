# 商构造 + $\mathbb{N}$ 的运算律 $\implies$ $\mathbb{Z}$ 是整环
`imp.int-ring` · 推出 · strong 边 · 根 `../`

`def.int` 整数 ℤ + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 → `thm.int-ring` ℤ 是交换整环

**无零因子。** 设 $x = [a,b]$、$y = [c,d]$ 都不为零。由全序性，每个非零元要么 $> 0$ 要么 $< 0$；又 $-x = [b,a]$，直接验算得 $(-x)(-y) = xy$ 与 $x\cdot(-y) = -(xy)$，所以不妨设 $x, y > 0$：$a = b + p$、$c = d + q$，$p, q \ge 1$。则 $ac + bd = (ad + bc) + pq$，而 `prop.nat-order-arithmetic` 给出 $pq \ne 0$，由消去律 $ac + bd \ne ad + bc$，即 $xy \ne 0$。

**嵌入。** $n \mapsto [n,0]$ 显然单射，且 $[m,0] + [n,0] = [m+n,0]$、$[m,0][n,0] = [mn,0]$、$[m,0] \le [n,0] \iff m \le n$。$\blacksquare$
