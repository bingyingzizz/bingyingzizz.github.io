# 实级数条件收敛 $\implies$ 可重排到任意指定的扩展实数
`imp.riemann-rearrangement` · 推出 · strong 边 · 根 `../`

`thm.conditional-convergence-positive-negative-parts-diverge` 条件收敛的正负部均发散 + `thm.series-term-zero` 级数收敛的必要条件 → `thm.riemann-rearrangement` Riemann 重排定理

**无扩展实极限。** 第 $k$ 轮取正项使和严格大于 $k$，再取负项使和严格小于 $-k$。两段有限且各至少取一项（初始和为零），插零规则不变，因此仍是双射。正负停点分别趋于 $+\infty$ 和 $-\infty$，故部分和不存在扩展实极限。∎

> 两个符号池提供越界所需的项，通项趋零控制有限目标的误差。
