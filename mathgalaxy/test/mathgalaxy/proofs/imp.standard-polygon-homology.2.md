# 比较圆盘和配边商的相对链，再读边界映射
`imp.standard-polygon-homology` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.long-exact-pair` 对的长正合列 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `thm.euler-characteristic` Euler 示性数 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `prop.standard-polygon-homology` 标准配边多边形的同调

**取得真正的剖分。** 在各边插入中点，连接盘心与所有边界分点。商中有 $V=m+2$ 个点（原顶点、各配对边的中点、盘心），$E=2m+4m$ 条边（配对后的半边和辐条），$F=4m$ 个三角面。每个小三角形的三个顶点互异，其闭面嵌入，但不同辐条仍可能共用端点。再对每个闭面作相容的重心重分，每个新单形由一条包含链唯一指定，链又由其重心顶点集唯一指定，故所得为有限抽象单纯复形。其实

> 续见 proofs/imp.standard-polygon-homology.3.md
