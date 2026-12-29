# 对每个长度选一个单射，依次连接后去掉重复项
`imp.infinite-countable-subset` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.finite-set` 有限集与无限集 + `prop.finite-set-laws` 有限集的基本性质 + `thm.induction` 归纳原理与递推定义 + `prop.at-most-countable-criteria` 至多可数集的判据 + `prop.dedekind-infinite` 无限集的 Dedekind 判据 → `prop.infinite-countable-subset` 无限集含可数子集

**按固定顺序连接。** 按 $n$ 从小到大，同一个 $n$ 内按 $i=0,1,\ldots,n-1$，把所有 $s_n(i)$ 排成一列 $z_0,z_1,z_2,\ldots$。每个 $s_n$ 之前只有有限多项，而 $s_n$ 有 $n$ 项，所以这一列由全体自然数编号。令 $D$ 为这一列中出现的全体元素。把 $d\in D$ 送到满足 $z_q=d$ 的最小的 $q$，就得到单射 $D\to\mathbb N$。这一步去掉重复项，由最小编号唯一确定，不再使用选择。由 `prop.at-most-countable-criteria`，$D$ 至多可数。

> 续见 proofs/imp.infinite-countable-subset.3.md
