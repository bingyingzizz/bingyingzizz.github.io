# 抽取收敛子列，再由统一球半径选出有限子覆盖
`imp.metric-compact-equiv-proof` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `prop.totally-bounded-subsequence` 全有界的 Cauchy 子列判据 + `def.countable-choice` 可数选择公理 + `prop.finite-choice` 有限选择无需选择公理 → `thm.metric-compact-equiv` 紧的三个等价刻画

**紧推出列紧。** 取序列 $(x_n)$。若有一点 $x$ 的每个开球都含无穷多个序列下标，则可依次取大于前一下标且满足 $d(x_{n_k},x)<1/k$ 的最小下标，得到收敛子列。否则只含有限多个下标的开球覆盖 $X$。由 `def.compact`，其中有限多个便覆盖 $X$，但它们合起来也只含有限多个下标，矛盾。这里按下标计数，允许序列重复取

> 续见 proofs/imp.metric-compact-equiv-proof.3.md
