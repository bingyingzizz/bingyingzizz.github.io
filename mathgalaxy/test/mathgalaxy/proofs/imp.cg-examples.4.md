# 用紧邻域、收敛序列和坐标有界性检验紧生成性
`imp.cg-examples` · 推出 · strong 边 · 根 `../`

`prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `def.locally-compact-space` 局部紧空间 + `def.sequential-space` 序列空间 + `prop.first-countable-closure` 第一可数空间的闭包判据 + `def.product-topology` 积拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 → `ex.cg-examples` 紧生成空间的例子

对任意紧子集 $K$，其每个坐标像都紧，故有整数上界。由于 $I$ 不可数，必有无穷多个坐标共享某个整数上界 $m$，否则 $I$ 是可数个有限集之并，由可数选择公理下的 `prop.countable-union` 至多可数。因此 $K$ 不交于任何 $n>m$ 的 $F_n$，故 $F\cap K$ 在 $K$ 中闭。每个紧 Hausdorff 空间的连续像都紧，从而 $F$ 是 $k$-闭集，两个积都不紧生成。
