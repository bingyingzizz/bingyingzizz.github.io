# 用正规性分开交集的两块，再由紧性取有限交
`imp.component-clopen` · 推出 · strong 边 · 根 `../`

`prop.connected-components` 连通分量的极大性与划分 + `def.connected` 连通与连通分量 + `def.clopen` 闭开集 + `def.chaus` 紧 Hausdorff 空间范畴 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.component-clopen` 连通分量是闭开邻域之交

令 $K_0 := S\setminus(U \cup V)$，它闭，由 `prop.compact-basic-operations` 它紧，且 $K_0 \cap C = \emptyset$。由 $C$ 的定义，包含 $x$ 的闭开集的补集覆盖 $K_0$。取有限子覆盖，令相应闭开集之交为 $H$（没有选出任何集合时取 $H=S$）。有限个闭开集之交仍闭开，且 $x\in H$、

> 续见 proofs/imp.component-clopen.5.md
