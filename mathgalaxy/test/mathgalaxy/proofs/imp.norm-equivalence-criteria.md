# 交错插入零向量，再归一化反例
`imp.norm-equivalence-criteria` · 推出 · strong 边 · 根 `../`

`def.norm-equivalence` 等价范数 + `prop.norm-induces-metric` 范数诱导的距离 + `prop.metric-ball-basis` 度量开球基与分离性 + `def.metric-convergence` 度量收敛 + `def.complete` 完备 + `def.countable-choice` 可数选择公理 → `prop.norm-equivalence-criteria` 等价范数的判据

若 $q\le Cp$ 且 $C>0$，则在范数 $p$ 下半径为 $r/C$ 的开球包含于范数 $q$ 下同心、半径为 $r$ 的开球。双向使用这个包含关系，由开球基得到相同的拓扑。将双边估计分别用于 $x_n-x$ 和 $x_m-x_n$，就得到相同的极限及相同的 Cauchy 列，完备性也随之保持。

> 续见 proofs/imp.norm-equivalence-criteria.2.md
