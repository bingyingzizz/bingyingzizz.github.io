# 比较子空间和环境空间中的序列极限
`imp.complete-subspace` · 推出 · strong 边 · 根 `../`

`def.complete` 完备 + `prop.first-countable-closure` 第一可数空间的闭包判据 + `prop.metric-ball-basis` 度量开球基与分离性 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 → `prop.complete-subspace` 度量子空间的完备性与闭性

由 `prop.metric-convergence-equiv`，$X$ 中序列按距离收敛与按诱导拓扑收敛是一回事，且极限唯一。

**完备子空间闭。** 设 $A$ 完备，$x\in\overline A$。由 `prop.metric-ball-basis`，$X$ 第一可数，再由 `prop.first-countable-closure`，存在 $A$ 中的序列收敛到 $x$。由 `prop.cauchy-subsequence-limit`，它是 Cauchy 列，故在 $A$ 中有极限 $a$。限制距离不改变两点的距离，所以该列在 $X$ 中也收敛到 $a$。由极限的唯一性，$x=a\in A$。因此 $\overline A=A$。

> 续见 proofs/imp.complete-subspace.2.md
