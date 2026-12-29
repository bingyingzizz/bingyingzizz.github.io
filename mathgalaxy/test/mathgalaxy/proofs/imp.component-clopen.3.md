# 用正规性分开交集的两块，再由紧性取有限交
`imp.component-clopen` · 推出 · strong 边 · 根 `../`

`prop.connected-components` 连通分量的极大性与划分 + `def.connected` 连通与连通分量 + `def.clopen` 闭开集 + `def.chaus` 紧 Hausdorff 空间范畴 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.component-clopen` 连通分量是闭开邻域之交

**$C$ 连通。** 反设 $C = F \sqcup G$，其中 $F, G$ 在 $C$ 中闭、不交、非空，并设 $x \in F$。$C$ 是闭集之交，因而闭，于是 $F, G$ 在 $S$ 中闭。由 `prop.compact-hausdorff-normal`，紧 Hausdorff 空间 $S$ 正规，故 $F,G$ 有不交的开邻域 $U \supseteq F$、$V \supseteq G$。

> 续见 proofs/imp.component-clopen.4.md
