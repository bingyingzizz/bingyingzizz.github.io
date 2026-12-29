# 取紧块的像组成滤过系统，反向用拟分离性沿单射滤过余极限封闭
`imp.qseparated-ind-inclusions` · 推出 · strong 边 · 根 `../`

`prop.quasi-compact-properties` 拟紧的性质 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.qcqs-chaus-equiv` 拟紧与拟紧拟分离的判据 + `prop.condensed-criterion` 凝聚态集的刻画 + `def.ind-object` Ind-对象 + `prop.quasi-separated-closure` 拟分离对象的封闭性 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `lem.qseparated-ind-inclusions` 拟分离即含入的滤过余极限

$$\operatorname{Hom}(\varinjlim_i\underline{S_i},\varinjlim_j\underline{T_j})\cong\varprojlim_{i\in I^{\mathrm{op}}}\varinjlim_{j\in J}C(S_i,T_j).$$
按 `def.ind-object`，右端就是 Ind-对象之间的态射集，且对应与复合相容。因此取余极限在单射过渡图表示

> 续见 proofs/imp.qseparated-ind-inclusions.10.md
