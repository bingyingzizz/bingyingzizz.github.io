# 保留含指定单形的相对链，比较局部同调与面系数
`imp.triangulated-surface-local` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.orientation-double-cover` 定向双覆盖 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `lem.triangulated-surface-local` 剖分曲面的局部结构

记 $S=|K|$，系数均为整数。对单形 $\sigma$，令 $A_\sigma$ 为所有不包含 $\sigma$ 的单形组成的子复形，$b$ 为 $\sigma$ 的重心。$S\setminus\{b\}$ 强形变收缩到 $|A_\sigma|$。具体地，对重心坐标 $(t_v)$ 令 $a=\min_{v\in\sigma}t_v$。在 $\sigma$ 的每个顶点坐标上减去 $sa$，再把全部坐标除以 $1-s|\sigma|a$，其中 $|\sigma|$ 在此表示顶点数，$0\le s\le1$。只有被去掉的 $b$ 会使分母为零，坐

> 续见 proofs/imp.triangulated-surface-local.2.md
