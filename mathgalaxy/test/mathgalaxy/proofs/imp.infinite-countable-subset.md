# 对每个长度选一个单射，依次连接后去掉重复项
`imp.infinite-countable-subset` · 推出 · strong 边 · 根 `../`

`def.countable-choice` 可数选择公理 + `def.finite-set` 有限集与无限集 + `prop.finite-set-laws` 有限集的基本性质 + `thm.induction` 归纳原理与递推定义 + `prop.at-most-countable-criteria` 至多可数集的判据 + `prop.dedekind-infinite` 无限集的 Dedekind 判据 → `prop.infinite-countable-subset` 无限集含可数子集

设 $X$ 是无限集，记 $I_n$ 为全体单射 $n\to X$ 组成的集合。

**各个 $I_n$ 非空。** 对 $n$ 归纳证明。$I_0$ 含空映射。若 $s\in I_n$，因为 $X$ 不与 $n$ 等势，$s$ 不是满射。取一个不在 $s$ 的像中的元素作为 $n$ 处的值，就得到 $I_{n+1}$ 的元素。

**一次使用可数选择公理。** $(I_n)_{n\in\mathbb N}$ 是一列事先给定的非空集合。由可数选择公理，对所有 $n$ 同时取定 $s_n\in I_n$。

> 续见 proofs/imp.infinite-countable-subset.2.md
