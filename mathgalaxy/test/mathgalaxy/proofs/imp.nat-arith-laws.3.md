# 按递推式逐条归纳
`imp.nat-arith-laws` · 推出 · strong 边 · 根 `../`

`prop.nat-arith-existence` 自然数加法与乘法的存在唯一性 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 → `thm.nat-arith-laws` 自然数的运算律

**⑥ 消去律**（对 $k$ 归纳）：$k = 0$ 平凡；若 $m + S(k) = n + S(k)$，则 $S(m+k) = S(n+k)$，由 $S$ 的单射得 $m + k = n + k$，再用归纳假设。∎
