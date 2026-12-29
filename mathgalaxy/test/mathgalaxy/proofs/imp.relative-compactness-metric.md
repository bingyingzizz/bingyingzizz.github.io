# 用集合中的序列逼近闭包中的序列
`imp.relative-compactness-metric` · 推出 · strong 边 · 根 `../`

`def.relatively-compact` 相对紧 + `def.sequentially-compact` 列紧 + `prop.metric-subspace-topology` 限制度量与子空间拓扑 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.countable-choice` 可数选择公理 → `prop.relative-compactness-metric` 相对紧的序列判据

记 $K=\overline A^{\,X}$，取限制距离。由 `prop.metric-subspace-topology`，$K$ 是 $X$ 的紧集，当且仅当它作为度量空间紧，故可对 $K$ 应用 `thm.metric-compact-equiv`。由 `prop.metric-convergence-equiv`，以下不区分距离收敛与拓扑收敛。

> 续见 proofs/imp.relative-compactness-metric.2.md
