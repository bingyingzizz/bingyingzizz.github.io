# 抽取收敛子列，再由统一球半径选出有限子覆盖
`imp.metric-compact-equiv-proof` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `prop.totally-bounded-subsequence` 全有界的 Cauchy 子列判据 + `def.countable-choice` 可数选择公理 + `prop.finite-choice` 有限选择无需选择公理 → `thm.metric-compact-equiv` 紧的三个等价刻画

第二步已证列紧的 $X$ 全有界。取有限 $\delta$-网，只需对有限多个网点分别选一个包含其 $\delta$-球的覆盖成员（见 `prop.finite-choice`），便得到有限子覆盖。

> 从列紧性出发，统一球半径的存在直接由收敛子列和三角不等式推出，因而不预设开覆盖已有有限子覆盖。
