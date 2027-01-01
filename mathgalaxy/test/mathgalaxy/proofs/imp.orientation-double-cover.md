# 用局部同调生成元构造双覆盖
`imp.orientation-double-cover` · 推出 · strong 边 · 根 `../`

`def.topological-orientability` 拓扑可定向性 + `def.covering-space` 覆叠空间 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `thm.mv-homology` Mayer–Vietoris（同调） + `thm.covering-path-lifting` 道路提升定理 → `prop.orientation-double-cover` 定向双覆盖

**坐标方向。** 流形是 Hausdorff 空间，故单点是闭集。由 `thm.excision`，局部群可在一个坐标球内计算。坐标球可缩，由 `cor.contractible-pair-homology`，它同构于穿孔球的第 $n-1$ 个约化同调。穿孔球径向收缩到 $S^{n-1}$，故由 `thm.homotopy-invariance` 与 `thm.sphere-homology`，该群为 $\mathbb Z$，包括 $n=1$。

> 续见 proofs/imp.orientation-double-cover.2.md
