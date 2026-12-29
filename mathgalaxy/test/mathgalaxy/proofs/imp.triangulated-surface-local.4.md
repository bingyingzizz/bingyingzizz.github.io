# 保留含指定单形的相对链，比较局部同调与面系数
`imp.triangulated-surface-local` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.orientation-double-cover` 定向双覆盖 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `lem.triangulated-surface-local` 剖分曲面的局部结构

$H_*(U,U\setminus\{b\})$。圆盘可缩，由 `cor.contractible-pair-homology`，这又是去心盘低一次的约化同调。去心盘形变收缩到圆周，再用 `thm.sphere-homology` 即可。

> 续见 proofs/imp.triangulated-surface-local.5.md
