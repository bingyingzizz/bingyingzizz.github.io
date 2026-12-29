# 用有限覆盖与自由紧空间的提升性质
`imp.cond-projectives` · 推出 · strong 边 · 根 `../`

`prop.cond-epi` 凝聚态集满态射的判据 + `prop.cond-limits-colimits` Cond 的极限与余极限 + `ax.choice` 选择公理 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 + `def.generator` 生成元集 → `prop.cond-projectives` Cond 有足够多投射对象

**足够多的投射对象。** 给定凝聚态集 $X$，在自由测试空间的小骨架中，对每个 $F$ 和每个 $x\in X(F)$ 取一份 $h_F$。由 `prop.cond-limits-colimits` 可取这些对象的余积 $P$。每一项按 $x$ 对应的态射映入 $X$，合成 $p:P\to X$。在 $F$ 上，$x$ 是该项中 $\mathrm{id}_F$ 的像。因此每个 $P(F)\to X(F)$ 都满，仍由 `prop.cond-epi` 可知 $p$ 满。给定从 $P$ 出发的态射和到其目标的满态射，先限制到各项，用 `ax.choice` 同时选各项的提升，再用余积泛性质合并。故 $P$ 投射。

> 续见 proofs/imp.cond-projectives.3.md
