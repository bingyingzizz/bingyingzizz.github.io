# 抽取收敛子列，再由统一球半径选出有限子覆盖
`imp.metric-compact-equiv-proof` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 + `prop.totally-bounded-subsequence` 全有界的 Cauchy 子列判据 + `def.countable-choice` 可数选择公理 + `prop.finite-choice` 有限选择无需选择公理 → `thm.metric-compact-equiv` 紧的三个等价刻画

**列紧推出紧。** 给定开覆盖 $\mathcal U$。先证明存在 $\delta>0$，使每个半径为 $\delta$ 的开球都落在某个覆盖成员里。若不存在，由 `def.countable-choice`，对每个正整数 $n$ 选 $x_n$ 使 $B(x_n,1/n)$ 不包含于任何覆盖成员。取子列 $x_{n_k}\to x$，再取 $U\in\mathcal U$ 和 $r>0$ 使 $B(x,r)\subseteq U$。充分大的 $k$ 满足 $d(x_{n_k},x)+1/n_k<r$，三

> 续见 proofs/imp.metric-compact-equiv-proof.7.md
