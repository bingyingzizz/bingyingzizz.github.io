# 先区分标准词，再核对任意连通和的选择
`dep.eulerchar-classification` · 推出 · strong 边 · 根 `../`

`def.genus` 亏格 + `def.nonorientable-genus` 不可定向亏格 + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `thm.rado` Radó 定理 + `lem.combinatorial-classification-surfaces` 曲面的组合分类引理 + `prop.standard-polygon-homology` 标准配边多边形的同调 + `prop.sphere2-orientable` 二维球面可定向 + `prop.sphere2-genus` 二维球面的亏格 + `prop.sphere2-euler` 二维球面的 Euler 示性数 + `prop.surface-connected-sum-homology` 连通和的定向性与一阶同调秩 + `thm.euler-characteristic` Euler 示性数 + `thm.homotopy-invariance` 同伦不变性 → `thm.classification-surfaces` 闭曲面分类定理

**任意粘合。** 由 `prop.surface-connected-sum-homology`，任意 $g$ 个环面的连通和都可定向且 $r=2g$。任意 $k$ 个射影平面的连通和都不可定向且 $r=k-1$，因为合并两组时秩在相加后再加一。这一归纳不依赖括号、挖盘位置或粘合映射。按上段结论

> 续见 proofs/dep.eulerchar-classification.7.md
