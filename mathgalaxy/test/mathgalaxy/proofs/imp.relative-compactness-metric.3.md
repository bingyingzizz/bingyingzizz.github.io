# 用集合中的序列逼近闭包中的序列
`imp.relative-compactness-metric` · 推出 · strong 边 · 根 `../`

`def.relatively-compact` 相对紧 + `def.sequentially-compact` 列紧 + `prop.metric-subspace-topology` 限制度量与子空间拓扑 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.countable-choice` 可数选择公理 → `prop.relative-compactness-metric` 相对紧的序列判据

**第一条与第三条。** $A$ 与 $K$ 同时全有界。若 $A$ 有有限的 $\varepsilon/2$-网，则每个闭包点先在距离小于 $\varepsilon/2$ 处取一个 $A$ 中的点，再取与该点距离小于 $\varepsilon/2$ 的网点。故它也是 $K$ 的 $\varepsilon$-网。反向从 $K$ 的有限 $\varepsilon/2$-网出发，在每个与 $A$ 相交的网球中选一个 $A$ 中的点，即得 $A$ 的有限 $\varepsilon$-网。于是第一条与第三条的等价正是紧度量空

> 续见 proofs/imp.relative-compactness-metric.4.md
