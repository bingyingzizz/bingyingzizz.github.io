# 保留含指定单形的相对链，比较局部同调与面系数
`imp.triangulated-surface-local` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.orientation-double-cover` 定向双覆盖 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `lem.triangulated-surface-local` 剖分曲面的局部结构

**局部计数。** 若 $\sigma$ 极大，相对链只剩它自身，故维数为二。若为棱，设邻面数为 $d$，相对链只剩 $\mathbb Z^d\to\mathbb Z$，每列为 $\pm1$，至少有一张邻面。将第一列变号或保持不变使其为 $1$，再用它消去其余各列，故核同构于 $\mathbb Z^{d-1}$。它又是局部二次同调 $\mathbb Z$，比较两边的自由秩得 $d=2$。若为顶点，把它排在首位，相对链删去该顶点后即链环的

> 续见 proofs/imp.triangulated-surface-local.6.md
