# 用紧邻域、收敛序列和坐标有界性检验紧生成性
`imp.cg-examples` · 推出 · strong 边 · 根 `../`

`prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `def.locally-compact-space` 局部紧空间 + `def.sequential-space` 序列空间 + `prop.first-countable-closure` 第一可数空间的闭包判据 + `def.product-topology` 积拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 → `ex.cg-examples` 紧生成空间的例子

在第三例的两个积中，令 $F_n$ 为至多 $n$ 个坐标小于 $n$ 的点集，$n\ge1$。其补由至少 $n+1$ 个指定坐标小于 $n$ 的开集取并得到，故 $F_n$ 闭。原点不在 $F=\bigcup_n F_n$ 中，但任意基本邻域只限制有限多个坐标；令这些坐标为零，其余全取足够大的 $n$ 即得邻域中的 $F_n$ 元素。

> 续见 proofs/imp.cg-examples.4.md
