# 用集合中的序列逼近闭包中的序列
`imp.relative-compactness-metric` · 推出 · strong 边 · 根 `../`

`def.relatively-compact` 相对紧 + `def.sequentially-compact` 列紧 + `prop.metric-subspace-topology` 限制度量与子空间拓扑 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.countable-choice` 可数选择公理 → `prop.relative-compactness-metric` 相对紧的序列判据

**第一条与第二条。** 若 $K$ 紧，则 $K$ 列紧。$A$ 中的序列也是 $K$ 中的序列，故第二条成立。反过来，给定 $K$ 中的序列 $(x_n)$，由闭包的邻域判据与 `def.countable-choice`，同时取 $a_n\in A$ 使 $d(a_n,x_n)<1/n$。按第二条取子列 $a_{n_j}\to x\in X$。$x$ 的每个邻域都含有 $A$ 中的某个 $a_{n_j}$，故 $x\in K$。三角不等式给出 $x_{n_j}\to x$，所以 $K$ 列紧，从而紧。

> 续见 proofs/imp.relative-compactness-metric.3.md
