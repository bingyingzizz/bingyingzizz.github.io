# 商构造 + $\mathbb{N}$ 的运算律 $\implies$ $\mathbb{Z}$ 是整环
`imp.int-ring` · 推出 · strong 边 · 根 `../`

`def.int` 整数 ℤ + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 → `thm.int-ring` ℤ 是交换整环

- 与代表元无关：设 $a + b' = a' + b$、$c + d' = c' + d$，且 $a + d \le b + c$。则 $(a'+d') + (b+c) = (a'+b) + (c+d') = (a+b') + (c'+d) = (b'+c') + (a+d) \le (b'+c') + (b+c)$，消去 $b + c$ 得 $a' + d' \le b' + c'$。
- 全序：自反、反对称（$a+d = b+c$ 即 $[a,b]=[c,d]$），任意两元可比由自然数的序是全序得出；传递性：$a + d \le b + c$ 与 $c + f \le d + e$ 相加再消去 $c + d$ 得 $a + f \le b + e$。
- 与加法相容：$[a,b] \le [c,d]$ 两边加 $e + f$ 得 $[a+e, b+f] \le [c+e, d+f]$。
- 与乘法相容：设 $x = [a,b] \le y = [c,d]$、$0 \le z$。则 $t := y - x = [c+b,\ d+a] \ge 0$，$yz = xz + tz$，而两个非负元的积非负：$[p,q] \cdot [e,f]$ 当 $p = q + r$、$e = f + s$ 时等于

> 续见 proofs/imp.int-ring.6.md
