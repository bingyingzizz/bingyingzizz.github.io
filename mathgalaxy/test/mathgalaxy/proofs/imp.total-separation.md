# 闭开集限制到连通子集与双原点反例
`imp.total-separation` · 推出 · strong 边 · 根 `../`

`def.clopen` 闭开集 + `def.totally-disconnected` 完全不连通空间 + `def.chaus` 紧 Hausdorff 空间范畴 + `prop.connected-clopen` 连通性的闭开集判据 + `prop.component-clopen` 连通分量是闭开邻域之交 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.connected-image-closure` 连通的像与闭包 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.total-separation` 全分离与全不连通

**全分离推出全不连通。** 若连通子集含异点，用闭开集分开它们，在子空间中就得到非平凡闭开集，与 `prop.connected-clopen` 矛盾。故每个连通分量都是单点。

> 续见 proofs/imp.total-separation.2.md
