# 比较圆盘和配边商的相对链，再读边界映射
`imp.standard-polygon-homology` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.long-exact-pair` 对的长正合列 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `thm.euler-characteristic` Euler 示性数 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `prop.standard-polygon-homology` 标准配边多边形的同调

逐块看，每个平方块的三个端点、每个交换子块的五个端点在识别后分别成为一点，连续各块又共享端点，故商中只有一个原顶点。由 `prop.polygon-surface-orientation`，这些商是闭曲面。

> 续见 proofs/imp.standard-polygon-homology.2.md
