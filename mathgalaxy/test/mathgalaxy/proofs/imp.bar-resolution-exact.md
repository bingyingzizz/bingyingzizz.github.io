# 齐次坐标中的收缩同伦
`imp.bar-resolution-exact` · 推出 · strong 边 · 根 `../`

`def.bar-resolution` 标准消解 + `def.resolution` 消解 + `ax.choice` 选择公理 → `prop.bar-resolution-exact` 标准消解的正合性

由 $x_{i} = g_{0}\cdots g_{i}$ 的换元，$B_{\bullet}$ 就是齐次复形，$d$ 是 $R[G]$-线性的；在齐次坐标中群同时左乘各分量，微分交替删除一个分量，故连删两项的贡献按两种次序相消。令 $s$ 在首位插入群单位元，在增广项把标量一送到单元组 $(1)$，并按 $R$ 线性延拓。先插再删首项给出恒等，其他项与先删再插抵消，故 $ds+sd=1$。此同伦只需在底层模上成立，就说明 $B_{\bullet} \to R$ 正合。每个 $B_{n}$ 是自由 $R[G]$-模，由 `ax.choice` 沿满射同时为全部基元选取提升，线性延拓即知它投射，所以这是 $R$ 的投射消解。

> 续见 proofs/imp.bar-resolution-exact.2.md
