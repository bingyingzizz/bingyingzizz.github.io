# 保极限给出左正合，紧提升给出覆盖意义下的满
`def-dep.exacttopo-abtopabcond` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.abtop-to-abcond` 拓扑阿贝尔群的凝聚态化 + `prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `ax.choice` 选择公理 → `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性

映射 $vh$ 和 $fp$ 都取值于 Hausdorff 空间 $v(K)$，又在稠密子集 $I$ 上一致，故处处相等。这样 $f$ 在覆盖 $p$ 上提升为 $h$。由 `prop.sheaf-epi-criterion` 得到底层层的满态射，因而也是阿贝尔层的满态射，因为忘掉加法的函子忠实。
