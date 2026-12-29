# 非空紧度量空间上连续实函数的有界性、确界原理与列紧性 $\implies$ 取到最值
`imp.bounded-evt` · 推出 · strong 边 · 根 `../`

`prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.real-ordered-field` ℝ 是完备有序域 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `thm.squeeze` 夹逼定理 + `prop.limit-basic` 极限的基本性质 + `def.metric-continuity` 度量空间的连续 → `thm.evt` 最值定理

1. 对每个 $n \ge 1$，$M - 1/n$ 不是 $f(X)$ 的上界，所以存在 $x_n \in X$ 使 $f(x_n) > M - 1/n$。
2. $X$ 紧 $\implies$ 列紧（见「紧的三个等价刻画」），所以 $\{x_n\}$ 有子列 $x_{n_k} \to x^{*} \in X$。
3. $f$ 连续 $\implies$ $f(x_{n_k}) \to f(x^{*})$；另一方面由第 1 步 $f(x_{n_k}) \to M$（夹逼：$M - 1/n_k < f(x_{n_k}) \le M$）

> 续见 proofs/imp.bounded-evt.3.md
