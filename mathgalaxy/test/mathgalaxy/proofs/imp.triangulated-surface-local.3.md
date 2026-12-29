# 保留含指定单形的相对链，比较局部同调与面系数
`imp.triangulated-surface-local` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.orientation-double-cover` 定向双覆盖 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `lem.triangulated-surface-local` 剖分曲面的局部结构

由 `thm.simplicial-singular-comparison` 的相对版本，可用单纯相对链计算空间对 $(S,|A_\sigma|)$。由前述形变收缩和 `thm.homotopy-invariance`，包含 $|A_\sigma|\subseteq S\setminus\{b\}$ 诱导绝对同调的同构，故由 `prop.relative-homology-functoriality`，单纯相对链 $C_*(K)/C_*(A_\sigma)$ 的同调就是 $H_*(S,S\setminus\{b\})$。后者只在二次为 $\mathbb Z$：取含 $b$ 的坐标圆盘 $U$，由 `thm.excision`，它同构于 

> 续见 proofs/imp.triangulated-surface-local.4.md
