# 逐个枚举像中的数，再按和给数对编号
`imp.at-most-countable-criteria` · 推出 · strong 边 · 根 `../`

`def.countable` 可数与不可数 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 + `prop.finite-set-laws` 有限集的基本性质 → `prop.at-most-countable-criteria` 至多可数集的判据

**自然数对。** 将自然数对 $(m,n)$ 按 $m+n$ 从小到大排列，同一和内按 $m$ 递增排列。记 $T_0=0$，$T_{r+1}=T_r+r+1$。和为 $r$ 的数对恰有 $r+1$ 个，把其中的 $(m,n)$ 编为 $T_r+m$，它们恰好用完从 $T_r$ 到 $T_{r+1}-1$ 的编号。$(T_r)$ 从 $0$ 出发严格递增，每个自然数恰落在一段这样的编号中，故这个编号是 $\mathbb N\times\mathbb N\to\mathbb N$ 的双射。

> 续见 proofs/imp.at-most-countable-criteria.4.md
