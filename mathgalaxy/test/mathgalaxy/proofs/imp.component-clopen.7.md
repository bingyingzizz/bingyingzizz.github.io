# 用正规性分开交集的两块，再由紧性取有限交
`imp.component-clopen` · 推出 · strong 边 · 根 `../`

`prop.connected-components` 连通分量的极大性与划分 + `def.connected` 连通与连通分量 + `def.clopen` 闭开集 + `def.chaus` 紧 Hausdorff 空间范畴 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.component-clopen` 连通分量是闭开邻域之交

因此 $C$ 是含 $x$ 的连通集，由 `prop.connected-components` 中连通分量的极大性，$C\subseteq C(x)$。∎

> 两个开邻域之并的补集是紧的。用所有包含该点的闭开集的补集覆盖它，取有限子覆盖，相应闭开集的有限交仍是闭开集，且包含在这两个开邻域之并中。
