# 将赋值比较编码成二值坐标
`imp.adic-spectral` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `thm.tykhonov` Tychonoff 定理 + `def.product-topology` 积拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-fip` 紧性的有限交判据 + `prop.t0-criteria` T₀ 空间的闭包判据 + `def.spectral-space` 谱空间 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.adic-spectral` 离散 Huber 对的谱是谱空间

设 $F$ 为非空不可约闭集，即任何两个与之相交的开集之交仍与之相交。在较细拓扑中 $F$ 闭，它与所有遇到它的有理开集组成具有有限交性质的闭集族。由 `prop.compact-fip` 取公共点 $x$，则 $F$ 中任一点的每个开邻域都含 $x$，故 $F=\overline{\{x\}}$。空间满足 $T_0$，由 `prop.t0-criteria`，不同点的单点闭包不同，故这样的 $x$ 唯一。
