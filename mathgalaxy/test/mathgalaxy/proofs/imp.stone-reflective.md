# 证明连通分量商仍是紧 Hausdorff 空间，再限制反射
`imp.stone-reflective` · 推出 · strong 边 · 根 `../`

`prop.td-reflective` 完全不连通空间是反射子范畴 + `prop.component-clopen` 连通分量是闭开邻域之交 + `def.stone-space` Stone 空间 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.quotient-continuity` 商拓扑的开集与映射判据 → `prop.stone-reflective` Stone 空间是紧 Hausdorff 空间的反射子范畴

对紧 Hausdorff 空间 $S$ 取连通分量商 $q:S\to\pi_0(S)$。由 `prop.td-reflective`，$\pi_0(S)$ 完全不连通。

**限制保持紧性。** $\pi_0(S)$ 是 $S$ 的连续像，由 `prop.compact-basic-operations` 知它紧。

> 续见 proofs/imp.stone-reflective.2.md
