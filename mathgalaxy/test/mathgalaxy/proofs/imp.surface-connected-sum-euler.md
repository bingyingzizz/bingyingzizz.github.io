# 沿接缝比较定向，再由示性数求秩
`imp.surface-connected-sum-euler` · 推出 · strong 边 · 根 `../`

`prop.orientation-double-cover` 定向双覆盖 + `prop.eulerchar-connected-sum` 连通和的 Euler 示性数 + `prop.connected-sum-seam` 连通和的接缝邻域 + `thm.rado` Radó 定理 + `lem.triangulated-surface-local` 剖分曲面的局部结构 + `prop.h0-components` H₀ 与分支 + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `thm.euler-characteristic` Euler 示性数 → `prop.surface-connected-sum-homology` 连通和的定向性与一阶同调秩

由 `prop.eulerchar-connected-sum`，$X$ 是闭曲面。由 `prop.connected-sum-seam`，接缝有环带邻域。由 `prop.orientation-double-cover`，两个定向在共同定义域上是同一双覆盖的两个截面。在局部平凡化中二者的相对符号局部常值，故在每个连通分支上恒定。若两因子均可定向，先在接缝环带选定向。两侧各自的定向与它在相应半环带上只差恒定符号，必要时整体反转，便得到相容定向。反过来，连通和

> 续见 proofs/imp.surface-connected-sum-euler.2.md
