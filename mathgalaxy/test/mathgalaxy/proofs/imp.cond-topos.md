# 固定基数界后：小景的层范畴是拓扑斯
`imp.cond-topos` · 推出 · strong 边 · 根 `../`

`def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯 + `def.precanonical-topology` 预标准拓扑 + `thm.giraud` Giraud 定理 + `def.condensed-set` 凝聚态集 → `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯

界内紧 Hausdorff 空间构成本质小的范畴，因为可把底集取为小于 $\kappa$ 的基数，每个底集上的拓扑及每对底集间的映射都构成集合。由 `def.chaus-pretopos` 的界内版本，它是预拓扑斯，其中满态射就是连续满射，故预标准拓扑的覆盖由有限联合满射族生成。取小骨架得到小景，层范畴不变。由 `thm.giraud` 的第 3 条推出第 1 条，故所得是 Grothendieck 拓扑斯。

> 本结论只用到有限构造和本质小性。强极限假设还使后面的自由紧化构造留在测试界内。
