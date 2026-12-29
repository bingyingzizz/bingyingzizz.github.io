# 覆叠空间的道路提升与同伦提升
`imp.lifting-proof` · 推出 · strong 边 · 根 `../`

`def.covering-space` 覆叠空间 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.connected-image-closure` 连通的像与闭包 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.ivt` 介值定理 + `prop.connected-clopen` 连通性的闭开集判据 + `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理 → `thm.lifting` 提升定理

**区间连通。** 由 `thm.ivt`，闭区间上只取值 $0,1$ 的连续函数是常值，故由 `prop.connected-clopen`，闭区间连通。由 `prop.connected-image-closure`，它在连续映射下的像也连通。

**沿道路延拓。** 参数区间与参数正方形都是欧氏空间中的有界闭集，由 `cor.heine-borel` 知它们紧。取 $B$ 的均匀覆叠开集组成的覆盖 $\mathcal U$。对参数区间上的开覆盖 $\{\alpha^{-1}(U):U\in\mathcal U\}$ 用`lem.lebesgue-number`，选网长小于所得 Lebesgue 数的有限分割。每个闭小段的像都包含在某个 $U$ 内。

> 续见 proofs/imp.lifting-proof.2.md
