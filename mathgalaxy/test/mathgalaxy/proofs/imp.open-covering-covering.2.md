# 由有限子覆盖得紧覆盖
`imp.open-covering-covering` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 → `prop.open-covering-covering` 开覆盖给出覆盖

**一般 $X$。** 对任意 $f : S \to X$（$S$ 为界内紧 Hausdorff），有开覆盖 $S = \bigcup_i f^{-1}(X_{i})$。按上一步，每个测试截面都能在有限覆盖上分块提升，按 `def.grothendieck-topology`，允许这种提升的箭头组成的筛包含一个覆盖筛，因而也是覆盖筛。

> 续见 proofs/imp.open-covering-covering.3.md
