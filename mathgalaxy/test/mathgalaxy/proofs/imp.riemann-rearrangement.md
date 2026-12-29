# 实级数条件收敛 $\implies$ 可重排到任意指定的扩展实数
`imp.riemann-rearrangement` · 推出 · strong 边 · 根 `../`

`thm.conditional-convergence-positive-negative-parts-diverge` 条件收敛的正负部均发散 + `thm.series-term-zero` 级数收敛的必要条件 → `thm.riemann-rearrangement` Riemann 重排定理

由条件收敛的正负部发散定理，严格正项总和为 $+\infty$，严格负项的相反数总和也为 $+\infty$。这两个下标池各有无穷多个下标。由级数收敛知 $a_n\to0$。把严格正项、严格负项、零项的下标分别按原顺序列出。每次从所在池取最早未使用的下标，每轮末尾若还有零项就取一个。去掉任一有限前缀后，两个严格符号池仍可分别把和抬升或降低任意多。

> 续见 proofs/imp.riemann-rearrangement.2.md
