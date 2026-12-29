# 辗转相除法：反复做带余除，余数严格下降
`imp.nt-division-euclid` · 推出 · strong 边 · 根 `../`

`thm.int-division` 整数的带余除法 + `prop.integer-divisibility-laws` 整除的基本性质 + `prop.nat-well-order` 自然数的良序性 + `prop.wellorder-descent` 良序与严格递减序列 + `thm.induction` 归纳原理与递推定义 → `thm.euclid-algorithm` 辗转相除法

**$b=0$。** 此时 $\gcd(a,0)=|a|$（$a\ne0$），算法直接返回。

**$b\ne0$。** 置 $r_{-1}=|a|$、$r_0=|b|>0$，由带余除法（`thm.int-division`）依次得 $r_{i-1}=q_ir_i+r_{i+1}$，$0\le r_{i+1}<r_i$（直到出现 $0$）。

**必停。** $r_0>r_1>\cdots\ge0$ 是严格下降的非负整数串，由 $\mathbb{N}$ 的良序不能无限下降，故存在 $n$ 使 $r_{n+1}=0$，$r_n>0$。

> 续见 proofs/imp.nt-division-euclid.2.md
