# 区间质量等于 $F$ 的增量，用全变差测度与 $\varepsilon$–$\delta$ 刻画连接两种绝对连续
`imp.ac-measure` · 推出 · strong 边 · 根 `../`

`thm.ac-epsilon-delta` 绝对连续的 ε–δ 刻画 + `prop.ac-and-variations` 绝对连续与变差 + `thm.borel-measure-nbv` 测度与规范有界变差函数的一一对应 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `prop.variation-additive` 全变差的区间可加性 + `prop.total-variation-basics` 全变差的基本性质 + `def.ac-function` 绝对连续函数 + `def.absolute-continuity` 绝对连续 + `prop.nbv-atom` 规范有界变差函数的跳跃与复测度的单点质量 + `prop.measure-basic` 测度的基本性质 → `prop.ac-iff-measure-ac` 函数绝对连续 ⟺ 测度绝对连续

这里对每个分支 $(a_j,b_j)$，因两个端点的全变差质量为零，$|\mu|((a_j,b_j))=|\mu|((a_j,b_j])$。再用 $|\mu|=\mu_{T_F}$，其中 $T_F$ 是 $F$ 的全变差函数。由 `prop.variation-additive`，它在半开区间上的增量正是两端点之间的分割

> 续见 proofs/imp.ac-measure.10.md
