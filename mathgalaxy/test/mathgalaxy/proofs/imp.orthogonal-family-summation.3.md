# 有限正交和的平方恒等式与完备性
`imp.orthogonal-family-summation` · 推出 · strong 边 · 根 `../`

`prop.inner-pythagoras` 内积空间的勾股定理 + `def.complete` 完备 + `def.net` 网 + `def.bound` 界与确界 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 + `lem.archimedean` Archimedes 性质 + `def.topological-convergence` 极限（滤子/网） → `prop.orthogonal-family-summation` 正交族的可求和判据

反之，若 $s_J\to s$，存在有限 $F$ 使 $\|s_J\|\le\|s\|+1$ 对所有 $J\supseteq F$ 成立。任意有限 $J$ 与 $F$ 的并仍有限，故
$$\sum_{i\in J}\|v_i\|^2\le\|s_{J\cup F}\|^2\le(\|s\|+1)^2.$$
取上确界得 $S<\infty$。最后对每个正整数 $n$，集合 $\{i:\|v_i\|^2\ge 1/n\}$ 必有限（否则有限子和无界）。由 Archimedes 性质，其可数并恰是非零项的指标集，所以至多可数。

> 完备性只用于平方可和推出向量和存在。非零支撑至多可数并不意味着有限子集网必须有可数共尾子集。
