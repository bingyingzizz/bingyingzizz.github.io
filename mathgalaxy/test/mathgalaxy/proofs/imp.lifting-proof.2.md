# 道路提升唯一性与方格粘合
`imp.lifting-proof` · 推出 · strong 边 · 根 `../`

`thm.covering-path-lifting` 道路提升定理 + `def.covering-space` 覆叠空间 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.connected-image-closure` 连通的像与闭包 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.ivt` 介值定理 + `prop.connected-clopen` 连通性的闭开集判据 + `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理 → `thm.lifting` 同伦提升定理

**在方格上延拓。** 对 $\{F^{-1}(U):U\in\mathcal U\}$ 同样取 Lebesgue 数，细分参数正方形，使每个闭方格的对角线长度小于它。先提升下边 $F(\cdot,0)$。逐行向上，在每个方格上取均匀覆叠其像的开集。已提升的底边连通，落在唯一一片中，由这一片的逆映射提升整个方格。相邻两格在公共竖边上给出的提升起点相同，依道路提升的唯一性完全相等。由 `prop.pasting-closed-cover`，有限个闭方格上的粘合给出连续提升 $\tilde F$。若另有

> 续见 proofs/imp.lifting-proof.3.md
