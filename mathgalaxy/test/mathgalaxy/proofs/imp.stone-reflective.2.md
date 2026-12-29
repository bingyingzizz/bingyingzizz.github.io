# 证明连通分量商仍是紧 Hausdorff 空间，再限制反射
`imp.stone-reflective` · 推出 · strong 边 · 根 `../`

`prop.td-reflective` 完全不连通空间是反射子范畴 + `prop.component-clopen` 连通分量是闭开邻域之交 + `def.stone-space` Stone 空间 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.quotient-continuity` 商拓扑的开集与映射判据 → `prop.stone-reflective` Stone 空间是紧 Hausdorff 空间的反射子范畴

**限制保持 Hausdorff 性。** 给定不同分量，选代表点 $x,y$。由 `prop.component-clopen`，$y$ 不在含 $x$ 的所有闭开集的交中，故有闭开集 $U$ 含 $x$ 而不含 $y$。每个分量连通，完全落在 $U$ 或其补集中，所以 $U$ 与 $S\setminus U$ 都饱和。由 `prop.quotient-continuity`，它们的像是商空间中互补的开集，分别含这两个分量。这证明商空间 Hausdorff，因而是 Stone 空间。

> 续见 proofs/imp.stone-reflective.3.md
