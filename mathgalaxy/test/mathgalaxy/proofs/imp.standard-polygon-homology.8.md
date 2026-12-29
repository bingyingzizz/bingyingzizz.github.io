# 比较圆盘和配边商的相对链，再读边界映射
`imp.standard-polygon-homology` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.long-exact-pair` 对的长正合列 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `thm.euler-characteristic` Euler 示性数 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `prop.standard-polygon-homology` 标准配边多边形的同调

**连通和模型。** 标准单块的正方形对边同向平移给环面，二边形边界对径粘合给实射影平面。前者用 $[0,1]^2$ 上的映射 $(x,y)\mapsto(e^{2\pi ix},e^{2\pi iy})$，后者把二边形看作闭上半球，将每一点映到它张成的实直线。两映射都是连续满射，纤维恰为所述粘合类，故由 `prop.homeomorphism-criteria` 中紧空间到 Hausdorff 空间的连续双射判据，诱导的商映射均为同胚。两个多边形的面内各挖一个小圆盘，沿

> 续见 proofs/imp.standard-polygon-homology.9.md
