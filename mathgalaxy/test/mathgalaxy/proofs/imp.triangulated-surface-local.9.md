# 保留含指定单形的相对链，比较局部同调与面系数
`imp.triangulated-surface-local` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.orientation-double-cover` 定向双覆盖 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `lem.triangulated-surface-local` 剖分曲面的局部结构

由 `prop.orientation-double-cover`，定向图册给出连续选取的局部同调生成元，反过来这样的选取也给出定向图册。若已有拓扑定向，按各面重心处指定的生成元选面方向。棱的相对生成元是邻接两面带符号之和，公共棱系数相消。限制到邻面重心正是投影到各面系数，因为 $A_{\text{edge}}\subseteq A_{\text{face}}$；由上一段该选择符合两面的定向。反之，一致定向的面之

> 续见 proofs/imp.triangulated-surface-local.10.md
