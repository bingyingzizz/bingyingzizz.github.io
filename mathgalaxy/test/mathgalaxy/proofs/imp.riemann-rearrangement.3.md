# 实级数条件收敛 $\implies$ 可重排到任意指定的扩展实数
`imp.riemann-rearrangement` · 推出 · strong 边 · 根 `../`

`thm.conditional-convergence-positive-negative-parts-diverge` 条件收敛的正负部均发散 + `thm.series-term-zero` 级数收敛的必要条件 → `thm.riemann-rearrangement` Riemann 重排定理

**目标 $+\infty$。** 第 $k$ 轮先至少取一个正项，再取正项直至和严格大于 $k$，随后恰取一个负项 $a_{j_k}$。轮末和大于 $k-|a_{j_k}|$，此下界趋于 $+\infty$。每轮正项阶段的部分和不低于上轮轮末和，取负项后及插零时不低于本轮轮末和，故全部部分和趋于 $+\infty$。两池每轮各取至少一项，插零规则亦耗尽零项，所以得到双射。对 $-a_n$ 作此构造得到原级数趋于 $-\infty$ 的重排。

> 续见 proofs/imp.riemann-rearrangement.4.md
