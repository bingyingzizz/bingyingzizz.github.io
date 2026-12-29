# 按递推式逐条归纳
`imp.nat-arith-laws` · 推出 · strong 边 · 根 `../`

`prop.nat-arith-existence` 自然数加法与乘法的存在唯一性 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 → `thm.nat-arith-laws` 自然数的运算律

由 `prop.nat-arith-existence`，`def.nat-arith` 的递推式唯一确定加法和乘法。由 `prop.nat-well-order`，后继映射是单射。以下对这些运算应用归纳原理。

**① $0 + n = n$**（对 $n$ 归纳）：$n = 0$ 时 $0 + 0 = 0$；设 $0 + n = n$，则 $0 + S(n) = S(0 + n) = S(n)$。

**② $S(m) + n = S(m + n)$**（对 $n$ 归纳）：$n = 0$ 时两边都是 $S(m)$；归纳步 $S(m) + S(n) = S(S(m) + n) = S(S(m+n)) = S(m + S(n))$。

**③ 交换律 $m + n = n + m$**（对 $n$ 归纳）：$n = 0$ 时是 ①。归纳步：

$$m + S(n) = S(m + n) = S(n + m) = n + S(m) = S(n) + m,$$

最后两步先用递推式把 $S(n+m)$ 写成 $n+S(m)$，再用 ② 得到 $S(n)+m$。

> 续见 proofs/imp.nat-arith-laws.2.md
