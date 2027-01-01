# 均匀覆叠图内提升小段，再按起点唯一粘合
`imp.covering-path-lifting` · 推出 · strong 边 · 根 `../`

`def.covering-space` 覆叠空间 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.connected-image-closure` 连通的像与闭包 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.ivt` 介值定理 + `prop.connected-clopen` 连通性的闭开集判据 + `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理 + `def.path-homotopy` 道路同伦 → `thm.covering-path-lifting` 道路提升定理

从 $e_0$ 开始。若已知一小段左端点的提升，便在 $p^{-1}(U)$ 中选出含该点的唯一一片，用这片上 $p$ 的逆映射提升全段。任一连续提升在该段上的像连通，只能留在同一片，因为各片在 $p^{-1}(U)$ 中开且两两不交。由 `prop.pasting-closed-cover`，有限段粘合得到连续提升，它由起点唯一决定。

> 有限分割后每段落在均匀覆叠邻域；初值决定唯一片。
