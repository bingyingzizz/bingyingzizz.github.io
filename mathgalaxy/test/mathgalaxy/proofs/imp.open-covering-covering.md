# 由有限子覆盖得紧覆盖
`imp.open-covering-covering` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 → `prop.open-covering-covering` 开覆盖给出覆盖

**界内紧 Hausdorff 情形 $X = S$。** 每点选取一个含它的覆盖成员。由 `prop.compact-hausdorff-normal` 的正规性，在该成员内取此点的闭邻域。各闭邻域的内部覆盖全空间，故可取有限子覆盖。由 `prop.compact-basic-operations`，对应的闭邻域紧 Hausdorff 且仍在界内，按 `def.condensed-set`，它们构成 $\mathbf{CHaus}$ 上的有限联合满射族，每个含入都经过相应的覆盖成员。

> 续见 proofs/imp.open-covering-covering.2.md
