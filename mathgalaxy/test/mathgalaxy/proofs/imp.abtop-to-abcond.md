# 在每个测试空间上计算极限并检验加法
`imp.abtop-to-abcond` · 推出 · strong 边 · 根 `../`

`thm.top-cond-adjoint` Top 与 Cond 的伴随 + `def.topo-ab-group` 拓扑阿贝尔群 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.limit` 极限/余极限 → `prop.abtop-to-abcond` 拓扑阿贝尔群的凝聚态化

连续映射按点相加及取逆仍连续，因而 $\underline M$ 是阿贝尔群对象。对一点求值恢复原群同态，所以该函子忠实。拓扑阿贝尔群的小极限取相容元组组成的子群，赋积空间的子空间拓扑。由此对每个测试空间 $S$ 都有 $C(S,\varprojlim_i M_i)\cong\varprojlim_i C(S,M_i)$，且加法逐点相容。层的极限逐对象计算，因为相容族的粘合可逐分量进行，故函子保持小极限。

> 续见 proofs/imp.abtop-to-abcond.2.md
