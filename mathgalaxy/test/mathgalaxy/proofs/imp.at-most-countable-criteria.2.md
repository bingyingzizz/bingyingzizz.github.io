# 逐个枚举像中的数，再按和给数对编号
`imp.at-most-countable-criteria` · 推出 · strong 边 · 根 `../`

`def.countable` 可数与不可数 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 + `prop.finite-set-laws` 有限集的基本性质 → `prop.at-most-countable-criteria` 至多可数集的判据

设 $E$ 无限。对每个 $k\in E$，$E$ 中都有大于 $k$ 的数，否则 $E\subseteq k+1$，由 `prop.finite-set-laws` 知 $E$ 有限。记 $s(k)$ 为 $E$ 中大于 $k$ 的最小数，$e_0$ 为 $E$ 的最小数，由 `thm.induction` 递推 $e_{n+1}=s(e_n)$。数列 $(e_n)$ 严格递增，所以 $n\mapsto e_n$ 是单射。假如某个 $k\in E$ 没有出现在数列中，则 $e_0<k$。若 $e_n<k$，由 $s(e_n)$ 的最小性得 $e_{n+1}\le k$，又 $e_{n+1}\ne k$，故 $e_{n+1}<k$。于是 $\mathbb N$ 能单射进有限集 $k$，与 $\mathbb N$ 无限矛盾。所以 $n\mapsto e_n$ 是 $\mathbb N\to E$ 的双射，$A$ 可数。

> 续见 proofs/imp.at-most-countable-criteria.3.md
