# 均匀覆叠图内提升小段，再按起点唯一粘合
`imp.covering-path-lifting` · 推出 · strong 边 · 根 `../`

`def.covering-space` 覆叠空间 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.connected-image-closure` 连通的像与闭包 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.ivt` 介值定理 + `prop.connected-clopen` 连通性的闭开集判据 + `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理 + `def.path-homotopy` 道路同伦 → `thm.covering-path-lifting` 道路提升定理

**区间连通。** 由 `thm.ivt`，闭区间上只取值 $0,1$ 的连续函数是常值，故由 `prop.connected-clopen`，闭区间连通。由 `prop.connected-image-closure`，它在连续映射下的像也连通。

> 续见 proofs/imp.covering-path-lifting.2.md
