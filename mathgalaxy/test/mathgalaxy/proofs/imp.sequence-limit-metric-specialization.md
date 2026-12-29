# 通常距离与自然数尾集的邻域判据
`imp.sequence-limit-metric-specialization` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.metric-convergence` 度量收敛 + `def.topological-convergence` 极限（滤子/网） + `def.extended-real` 扩充实数 [−∞,+∞] + `def.order-topology` 序拓扑 + `def.metric-space` 距离空间 → `prop.sequence-limit-metric-specialization` 实数列极限是度量收敛的特例

在实数通常距离中，$d(x_n,x)=|x_n-x|$。代入 `def.metric-convergence` 的定义，恰得 `def.sequence-limit` 的误差条件，双向成立。自然数的尾集 $\{n:n\ge N\}$ 生成尾滤子；每个邻域 $U$ 的原像属于尾滤子，当且仅当 $x_n\in U$ 最终成立。通常距离的开球组成邻域基，因而这与同一误差条件等价。

> 续见 proofs/imp.sequence-limit-metric-specialization.2.md
