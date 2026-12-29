# 用紧邻域、收敛序列和坐标有界性检验紧生成性
`imp.cg-examples` · 推出 · strong 边 · 根 `../`

`prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `def.locally-compact-space` 局部紧空间 + `def.sequential-space` 序列空间 + `prop.first-countable-closure` 第一可数空间的闭包判据 + `def.product-topology` 积拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 → `ex.cg-examples` 紧生成空间的例子

若 $X$ 是序列空间，取 $A$ 中任一收敛列。把 $1/n$ 映至第 $n$ 项，把 $0$ 映至极限，得到紧 Hausdorff 空间 $\{0\}\cup\{1/n:n\ge1\}$ 上的连续映射（零点的开邻域覆盖除有限个外的所有点）。$A$ 的原像闭，故包含零点，极限属于 $A$。由 `def.sequential-space` 得闭性。第一可数空间由 `prop.first-countable-closure` 满足此定义。

> 续见 proofs/imp.cg-examples.3.md
