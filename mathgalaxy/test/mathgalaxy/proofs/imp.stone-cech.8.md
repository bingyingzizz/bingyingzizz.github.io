# 构造 $\beta X$ 并验证泛性质
`imp.stone-cech` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `thm.tykhonov` Tychonoff 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `lem.urysohn` Урысон 引理 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.tychonoff-cube` 完全正则空间的方体嵌入判据 → `prop.chaus-reflective` 紧 Hausdorff 空间的反射

由 `prop.compact-hausdorff-closed-map`，$e_K$ 是闭映射。特别地，$e_K(K)$ 闭，又在 $\beta K$ 中稠密，故等于 $\beta K$。于是 $e_K$ 是连续双射，由 `prop.homeomorphism-criteria` 知它是同胚。

> 续见 proofs/imp.stone-cech.9.md
