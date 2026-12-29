# 辗转相除法：反复做带余除，余数严格下降
`imp.nt-division-euclid` · 推出 · strong 边 · 根 `../`

`thm.int-division` 整数的带余除法 + `prop.integer-divisibility-laws` 整除的基本性质 + `prop.nat-well-order` 自然数的良序性 + `prop.wellorder-descent` 良序与严格递减序列 + `thm.induction` 归纳原理与递推定义 → `thm.euclid-algorithm` 辗转相除法

**$r_n=\gcd(a,b)$。** 由 $r_{i-1}=q_ir_i+r_{i+1}$，整数 $d$ 同时整除 $r_{i-1}$ 与 $r_i$ 当且仅当它同时整除 $r_i$ 与 $r_{i+1}$。所以 $a,b$ 的公因数集合等于 $r_n$ 与 $r_{n+1}=0$ 的公因数集合，即 $r_n$ 的全部因数。于是 $r_n$ 本身是公因数，并且任何公因数 $d$ 都整除 $r_n$，故 $d\le r_n$。所以 $r_n$ 是最大公因数。

**Bézout。** 由 $r_{i+1}=r_{i-1}-q_ir_i$ 归纳，每个 $r_i$ 都是 $a,b$ 的整系数组合（$r_{-1}=\pm a$、$r_0=\pm b$ 是起点）；特别 $r_n=ua+vb$。$\blacksquare$
