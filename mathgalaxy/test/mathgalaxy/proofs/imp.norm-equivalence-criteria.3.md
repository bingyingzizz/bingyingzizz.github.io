# 交错插入零向量，再归一化反例
`imp.norm-equivalence-criteria` · 推出 · strong 边 · 根 `../`

`def.norm-equivalence` 等价范数 + `prop.norm-induces-metric` 范数诱导的距离 + `prop.metric-ball-basis` 度量开球基与分离性 + `def.metric-convergence` 度量收敛 + `def.complete` 完备 + `def.countable-choice` 可数选择公理 → `prop.norm-equivalence-criteria` 等价范数的判据

若不存在 $C>0$ 使 $q\le Cp$，由可数选择对每个正整数 $n$ 取 $q(x_n)>np(x_n)$。令 $y_n=x_n/q(x_n)$，则 $p(y_n)<1/n$ 而 $q(y_n)=1$，矛盾。交换两范数即得另一侧估计。
