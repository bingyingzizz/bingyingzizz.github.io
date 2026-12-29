# 由有限子覆盖得紧覆盖
`imp.open-covering-covering` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 → `prop.open-covering-covering` 开覆盖给出覆盖

具体地，若从该凝聚态集出发的两个态射限制到每个开集后相同，则它们作用于任一测试截面所得的截面在上述覆盖上相同，由层的分离性在整个测试空间上相同。因此 $\coprod_i\underline{X_i}\to\underline X$ 是满态射。由 `thm.cond-topos`，凝聚态集范畴是拓扑斯，再由 `prop.topos-covering-epi`，$(X_{i} \to X)_{i}$ 是覆盖。
