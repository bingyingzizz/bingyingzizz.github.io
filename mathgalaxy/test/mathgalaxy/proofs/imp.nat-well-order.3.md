# 归纳证明每个自然数是序数，再比较极限序数与归纳集
`imp.nat-well-order` · 推出 · strong 边 · 根 `../`

`thm.omega` 自然数集存在 + `thm.induction` 归纳原理与递推定义 + `def.ordinal` 序数 + `thm.ordinal-trichotomy` 序数可比 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 → `prop.nat-well-order` 自然数的良序性

**后继。** 集合 $\{0\}\cup\{S(m):m\in\omega\}$ 是含于 $\omega$ 的归纳集，所以等于 $\omega$。这就是第 2 条。对第 3 条，设 $m<n$。同上一段，由三歧性得 $S(m)\le n$，而 $n<S(n)$，故 $S(m)<S(n)$。反过来设 $S(m)<S(n)$。若 $n<m$ 或 $n=m$，则 $S(n)<S(m)$ 或 $S(n)=S(m)$，与假设矛盾，所以 $m<n$。若 $S(m)=S(n)$，则 $m<n$ 与 $n<m$ 都不成立，故 $m=n$。∎
