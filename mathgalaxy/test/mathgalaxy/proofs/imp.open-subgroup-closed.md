# 左陪集开且覆盖补集
`imp.open-subgroup-closed` · 推出 · strong 边 · 根 `../`

`def.open-subgroup` 开子群 + `prop.coset-partition` 左右陪集的划分与对应 + `prop.topological-group-translations` 拓扑群的平移是同胚 + `def.closed-set` 闭集与闭包 → `prop.open-subgroup-closed` 开子群必为闭子群

由 `prop.coset-partition`，$G$ 是 $H$ 的各左陪集的互不相交的并。由 `prop.topological-group-translations`，左平移是同胚，故每个左陪集 $gH$ 都开。因此 $G\setminus H$ 是除 $H$ 自身外所有左陪集之并，是开集。故 $H$ 闭。
