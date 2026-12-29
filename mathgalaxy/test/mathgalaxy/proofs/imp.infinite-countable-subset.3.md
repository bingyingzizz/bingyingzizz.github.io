# 对每个长度选一个单射，依次连接后去掉重复项
`imp.infinite-countable-subset` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.finite-set` 有限集与无限集 + `prop.finite-set-laws` 有限集的基本性质 + `thm.induction` 归纳原理与递推定义 + `prop.at-most-countable-criteria` 至多可数集的判据 + `prop.dedekind-infinite` 无限集的 Dedekind 判据 → `prop.infinite-countable-subset` 无限集含可数子集

**$D$ 无限。** 假如 $D$ 恰有 $k$ 个元素，把 $s_{k+1}$ 与双射 $D\to k$ 复合，得到 $k+1$ 到 $k$ 的单射。把它看作 $k+1$ 到自身的映射，它是单射而不是满射，与 `prop.finite-set-laws` 的第 1 条矛盾。故 $D$ 无限，又至多可数，所以 $D$ 是 $X$ 的可数子集。

**等价。** 由 `prop.dedekind-infinite`，含可数子集的集合是 Dedekind 无限集，而 Dedekind 无限集都是无限集。∎
