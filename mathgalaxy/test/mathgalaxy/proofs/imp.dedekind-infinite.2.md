# 从像外一点迭代，反向沿序列移一位
`imp.dedekind-infinite` · 推出 · strong 边 · 根 `../`

`def.dedekind-infinite-set` Dedekind 无限集 + `def.finite-set` 有限集与无限集 + `def.countable` 可数与不可数 + `prop.finite-set-laws` 有限集的基本性质 + `thm.induction` 归纳原理与递推定义 → `prop.dedekind-infinite` 无限集的 Dedekind 判据

**第 2 条与第 3 条。** 单射 $j:\mathbb N\to X$ 的像 $j(\mathbb N)$ 与 $\mathbb N$ 等势，是 $X$ 的可数子集。反过来，若 $D\subseteq X$ 可数，则双射 $\mathbb N\to D$ 也是到 $X$ 的单射。

**推出无限。** 由 `prop.finite-set-laws` 的第 2 条，有限集不与自己的真子集等势，所以 Dedekind 无限集不是有限集，即为无限集。以上各步都没有使用选择公理。∎
