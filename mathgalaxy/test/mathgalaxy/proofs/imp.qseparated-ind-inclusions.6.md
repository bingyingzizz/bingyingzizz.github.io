# 取紧块的像组成滤过系统，反向用拟分离性沿单射滤过余极限封闭
`imp.qseparated-ind-inclusions` · 推出 · strong 边 · 根 `../`

`prop.quasi-compact-properties` 拟紧的性质 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.qcqs-chaus-equiv` 拟紧与拟紧拟分离的判据 + `prop.condensed-criterion` 凝聚态集的刻画 + `def.ind-object` Ind-对象 + `prop.quasi-separated-closure` 拟分离对象的封闭性 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `lem.qseparated-ind-inclusions` 拟分离即含入的滤过余极限

**反向。** 设 $X=\varinjlim_i\underline{S_i}$ 是沿闭嵌入的小滤过余极限。由 `thm.qcqs-chaus-equiv`，各 $\underline{S_i}$ 拟分离。闭嵌入给出的过渡态射逐点单，因而是单态射。由 `thm.cond-topos`，凝聚态集范畴是拓扑斯，故由 

> 续见 proofs/imp.qseparated-ind-inclusions.7.md
