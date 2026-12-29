# 在共同紧阶段逐点比较截面
`imp-link.ccolim-qsepmono` · 推出 · strong 边 · 根 `../`

`lem.qseparated-ind-inclusions` 拟分离即含入的滤过余极限 + `def.underlying-topological-space` 底拓扑空间 + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 → `prop.qseparated-mono` 拟分离嵌入底空间

由 `lem.qseparated-ind-inclusions`，写 $X=\varinjlim_i S_i$ 为紧 Hausdorff 空间沿含入的小滤过余极限。由 `prop.cond-filtered-colimit`，对每个测试空间 $T$，$X(T)=\varinjlim_i C(T,S_i)$，特别地 $X(\ast)$ 是各 $S_i$ 的集合并。给定两个在底空间上诱导同一连续映射的截面，取共同阶段 $S_i$ 代表它们。因 $S_i\to X(\ast)$ 单射，两代表在每点相等，故截面相同。这就逐对象证明了单射性。
