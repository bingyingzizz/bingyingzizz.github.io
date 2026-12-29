# 逐个枚举像中的数，再按和给数对编号
`imp.at-most-countable-criteria` · 推出 · strong 边 · 根 `../`

`def.countable` 可数与不可数 + `thm.induction` 归纳原理与递推定义 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 + `prop.finite-set-laws` 有限集的基本性质 → `prop.at-most-countable-criteria` 至多可数集的判据

**单射判据。** 按 `def.countable` 的定义，至多可数集与 $\mathbb N$ 或某个自然数 $n\subseteq\mathbb N$ 等势，所以能单射进 $\mathbb N$。反过来设 $u:A\to\mathbb N$ 是单射，令 $E=u(A)$，则 $A$ 与 $E$ 等势。若 $E$ 有限，则 $A$ 有限。

> 续见 proofs/imp.at-most-countable-criteria.2.md
