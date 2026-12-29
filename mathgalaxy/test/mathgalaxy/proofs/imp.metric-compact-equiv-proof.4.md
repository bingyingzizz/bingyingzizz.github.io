# 抽取收敛子列，再由统一球半径选出有限子覆盖
`imp.metric-compact-equiv-proof` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `prop.totally-bounded-subsequence` 全有界的 Cauchy 子列判据 + `def.countable-choice` 可数选择公理 + `prop.finite-choice` 有限选择无需选择公理 → `thm.metric-compact-equiv` 紧的三个等价刻画

**列紧等价于完备且全有界。** 若 $X$ 列紧，每个序列都有收敛子列，它也是 Cauchy 子列，因此由 `prop.totally-bounded-subsequence` 得全有界。再取任意 Cauchy 列，列紧性给出收敛子列，由 `prop.cauchy-subsequence-limit`，全列收敛到同一点，故 $X$ 完备。反之，全有界保证任意序列有 Cauchy 子列，完备性保证该子列在 $X$ 中收敛，这

> 续见 proofs/imp.metric-compact-equiv-proof.5.md
