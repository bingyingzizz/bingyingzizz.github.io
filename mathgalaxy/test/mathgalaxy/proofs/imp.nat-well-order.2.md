# 归纳证明每个自然数是序数，再比较极限序数与归纳集
`imp.nat-well-order` · 推出 · strong 边 · 根 `../`

`thm.omega` 自然数集存在 + `thm.induction` 归纳原理与递推定义 + `def.ordinal` 序数 + `thm.ordinal-trichotomy` 序数可比 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 → `prop.nat-well-order` 自然数的良序性

**$\omega$ 是序数。** 上一步表明 $\omega$ 的元素都是序数，也都是 $\omega$ 的子集。由 `thm.ordinal-trichotomy`，隶属关系在由序数组成的集合 $\omega$ 上是严格良序，所以 $\omega$ 是序数。

**最小的非零极限序数。** $\omega$ 含有 $0$。若 $n\in\omega$，则 $n\in S(n)\in\omega$，所以 $\omega$ 没有最大元，是极限序数。反过来设 $\lambda$ 是非零极限序数。由序数的传递性，$\lambda$ 的最小元只能是 $0$。由 `prop.ordinal-successor-limit`，每个 $x\in\lambda$ 都满足 $x+1\in\lambda$。于是 $\lambda$ 是归纳集，由 `thm.omega` 的最小性，$\omega\subseteq\lambda$。

> 续见 proofs/imp.nat-well-order.3.md
