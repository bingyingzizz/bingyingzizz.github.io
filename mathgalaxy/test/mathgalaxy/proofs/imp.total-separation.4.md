# 闭开集限制到连通子集与双原点反例
`imp.total-separation` · 推出 · strong 边 · 根 `../`

`def.clopen` 闭开集 + `def.totally-disconnected` 完全不连通空间 + `def.chaus` 紧 Hausdorff 空间范畴 + `prop.connected-clopen` 连通性的闭开集判据 + `prop.component-clopen` 连通分量是闭开邻域之交 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.connected-image-closure` 连通的像与闭包 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.total-separation` 全分离与全不连通

**紧 Hausdorff 情形。** 若全不连通，由 `prop.component-clopen`，每个单点都是其闭开邻域之交，因此全分离。给定 $x\in U$ 且 $U$ 开，所有含 $x$ 的闭开集的补覆盖紧集 $X\setminus U$。取有限子覆盖，对应闭开集之交即为含于 $U$ 的闭开邻域。故闭开集构成拓扑的基。反过来，设闭开集构成基。对异点 $x\ne y$，由 Hausdorff 性取 $x$ 的一个不含 $y$ 的开邻域，再在其中取含 $x$ 的闭开基元，它不含 $y$，所以空间全分

> 续见 proofs/imp.total-separation.5.md
