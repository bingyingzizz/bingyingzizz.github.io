# 实级数条件收敛 $\implies$ 可重排到任意指定的扩展实数
`imp.riemann-rearrangement` · 推出 · strong 边 · 根 `../`

`thm.conditional-convergence-positive-negative-parts-diverge` 条件收敛的正负部均发散 + `thm.series-term-zero` 级数收敛的必要条件 → `thm.riemann-rearrangement` Riemann 重排定理

**有限目标。** 给定 $s\in\mathbb{R}$，每轮先取正项直至部分和严格大于 $s$，再取负项直至部分和严格小于 $s$。各段有限。从第二轮起，各段至少取一项，因此两个符号池以及零项池的每个下标都恰被取一次。每次真正越界时与 $s$ 的距离不超过越界项的绝对值。越界下标互异且 $a_n\to0$，故这些误差趋于零。相邻停点之间部分和单调，插零时不变，因此全部部分和趋于 $s$。

> 续见 proofs/imp.riemann-rearrangement.3.md
