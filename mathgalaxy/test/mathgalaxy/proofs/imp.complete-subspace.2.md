# 比较子空间和环境空间中的序列极限
`imp.complete-subspace` · 推出 · strong 边 · 根 `../`

`def.complete` 完备 + `prop.first-countable-closure` 第一可数空间的闭包判据 + `prop.metric-ball-basis` 度量开球基与分离性 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 → `prop.complete-subspace` 度量子空间的完备性与闭性

**完备空间的闭子空间完备。** 设 $X$ 完备且 $A$ 闭。$A$ 中每个 Cauchy 列在 $X$ 中收敛到某点 $x$。由 `prop.first-countable-closure`，$x\in\overline A=A$，故该列在 $A$ 中收敛到 $x$。
