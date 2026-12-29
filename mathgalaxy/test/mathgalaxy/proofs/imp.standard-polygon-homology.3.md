# 比较圆盘和配边商的相对链，再读边界映射
`imp.standard-polygon-homology` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.long-exact-pair` 对的长正合列 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `thm.euler-characteristic` Euler 示性数 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `prop.standard-polygon-homology` 标准配边多边形的同调

现与商同胚（各小面上的仿射映射沿边相容，逆向也由盘内各小面粘合而得）。此商紧、连通、Hausdorff 且第二可数。细分后计数是 $(V+E+F,2E+6F,6F)$，其中新边来自点棱、点面、棱面三类关联。由 `thm.euler-characteristic`，交错和为 $2-m$。

> 续见 proofs/imp.standard-polygon-homology.4.md
