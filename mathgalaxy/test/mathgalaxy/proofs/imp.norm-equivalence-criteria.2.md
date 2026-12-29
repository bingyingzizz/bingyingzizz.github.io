# 交错插入零向量，再归一化反例
`imp.norm-equivalence-criteria` · 推出 · strong 边 · 根 `../`

`def.norm-equivalence` 等价范数 + `prop.norm-induces-metric` 范数诱导的距离 + `prop.metric-ball-basis` 度量开球基与分离性 + `def.metric-convergence` 度量收敛 + `def.complete` 完备 + `def.countable-choice` 可数选择公理 → `prop.norm-equivalence-criteria` 等价范数的判据

拓扑相同时，每个点的邻域相同。任给第一个范数下以极限点为心的开球，它在第二个范数下仍是开集，故含有第二个范数下的一个同心开球。在后者下收敛到该点的列最终落入这个小球，因而也最终落入原球。交换两个范数，收敛列和极限便完全相同。考察交错列 $x_1,0,x_2,0,\ldots$。对任一范数，它收敛当且仅当 $x_n$ 趋于零，因为偶数项把极限限定为零。它是 Cauchy 列也当且仅当 $x_n$ 趋于零，一向比较相邻两项，另一向用三角不等式。因此后三个条件中的任一个都使两个范数有相同的趋零列。

> 续见 proofs/imp.norm-equivalence-criteria.3.md
