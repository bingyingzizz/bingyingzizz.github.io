# 幂的定义 $\implies$ 指数律
`imp.power-rules` · 推出 · strong 边 · 根 `../`

`def.power` 整数幂 + `thm.nat-arith-laws` 自然数的运算律 + `thm.induction` 归纳原理与递推定义 + `prop.order-rules` 序与四则运算 → `prop.power-rules` 指数律与幂的单调性

**非负指数。** 固定 $m \ge 0$，对 $n$ 归纳证 $a^{m+n} = a^{m}a^{n}$：$n = 0$ 时两边都是 $a^{m}$；$n \to n+1$ 时 $a^{m+n+1} = a^{m+n}a = a^{m}a^{n}a = a^{m}a^{n+1}$。

$(a^{m})^{n} = a^{mn}$：对 $n$ 归纳，用上一条。$(ab)^{n} = a^{n}b^{n}$：对 $n$ 归纳，用 $ba=ab$ 反复交换相邻因子，先得 $b^na=ab^n$，再合并同底幂。

> 续见 proofs/imp.power-rules.2.md
