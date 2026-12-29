# 在紧 Hausdorff 探测源上作有限闭细化
`imp.topo-ab-hom-compact-open` · 推出 · strong 边 · 根 `../`

`def.topo-ab-group` 拓扑阿贝尔群 + `def.compact-open-topology` 紧开拓扑 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.compact-basic-operations` 紧性的基本操作 + `def.hausdorff` Hausdorff 空间 → `prop.topo-ab-hom-compact-open` 连续同态空间的拓扑群结构

的探测。分别要求 $f'$ 与 $h'$ 在这有限多个探测上的值落入相应 $V_s,W_s$，得到 $f,h$ 的开邻域，且任意这两邻域中的映射之和仍属于 $W_{g,U}$。若 $S$ 为空则条件自动成立。这证明联合加法连续。
若 $N$ Hausdorff，任意两个不同的映射在某一点取值不同，单点探测的取值可用不交开邻域分离，因此同态空间 Hausdorff。连续同态 $u:M'\to M$ 的预合成是逐点群同态，子基 $W_{g,U}$ 的原像恰为 $W_{u\circ g,U}$，所以连续。
