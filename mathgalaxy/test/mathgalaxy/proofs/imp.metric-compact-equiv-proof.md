# 抽取收敛子列，再由统一球半径选出有限子覆盖
`imp.metric-compact-equiv-proof` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `prop.totally-bounded-subsequence` 全有界的 Cauchy 子列判据 + `def.countable-choice` 可数选择公理 + `prop.finite-choice` 有限选择无需选择公理 → `thm.metric-compact-equiv` 紧的三个等价刻画

以下都用同一距离 $d$ 及其诱导的拓扑。由 `prop.metric-convergence-equiv`，序列按距离收敛与按拓扑收敛是一回事。空空间满足三项条件，以下设 $X$ 非空。

> 续见 proofs/imp.metric-compact-equiv-proof.2.md
