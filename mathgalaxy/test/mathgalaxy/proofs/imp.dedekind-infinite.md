# 从像外一点迭代，反向沿序列移一位
`imp.dedekind-infinite` · 推出 · strong 边 · 根 `../`

`def.dedekind-infinite-set` Dedekind 无限集 + `def.finite-set` 有限集与无限集 + `def.countable` 可数与不可数 + `prop.finite-set-laws` 有限集的基本性质 + `thm.induction` 归纳原理与递推定义 → `prop.dedekind-infinite` 无限集的 Dedekind 判据

**第 1 条推出第 2 条。** 按 `def.dedekind-infinite-set` 的定义，设 $f$ 是从 $X$ 到某个真子集的双射，取一点 $x_0\in X\setminus f(X)$。由 `thm.induction` 的递推部分，令 $x_{n+1}=f(x_n)$。假如 $m<n$ 且 $x_m=x_n$，由 $f$ 的单射性消去 $m$ 次，得 $x_0=x_{n-m}\in f(X)$，矛盾。故 $n\mapsto x_n$ 是单射。这里只取了一个点 $x_0$，其余各项由 $f$ 唯一确定。

**第 2 条推出第 1 条。** 设 $j:\mathbb N\to X$ 是单射。把每个 $j(n)$ 送到 $j(n+1)$，$X\setminus j(\mathbb N)$ 中的元素不动，得到双射 $X\to X\setminus\{j(0)\}$，右端是 $X$ 的真子集。

> 续见 proofs/imp.dedekind-infinite.2.md
