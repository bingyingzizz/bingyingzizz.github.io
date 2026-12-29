# 在自由紧 Hausdorff 测试空间上逐项检验
`imp.abtop-exact-free` · 推出 · strong 边 · 根 `../`

`prop.abtop-to-abcond` 拓扑阿贝尔群的凝聚态化 + `prop.cond-epi-open-surjective` 紧提升与凝聚态满态射 + `prop.cond-epi` 凝聚态集满态射的判据 + `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层 + `prop.condab-section` 截面函子保极限余极限 → `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性

设 $F$ 是界内自由紧 Hausdorff 空间。由 $u$ 的拓扑核条件，$C(F,M')$ 经 $u$ 逐点嵌入 $C(F,M)$，像恰为所有与 $v$ 复合后恒为零的映射。这也正是 `prop.abtop-to-abcond` 的保极限性质。

对 $v$ 应用`prop.cond-epi-open-surjective`，得到底层凝聚态集之间的满态射。由`prop.cond-epi`，$C(F,M)\to C(F,M'')$ 满射，故三项在每个 $F$ 上正合。

> 续见 proofs/imp.abtop-exact-free.2.md
