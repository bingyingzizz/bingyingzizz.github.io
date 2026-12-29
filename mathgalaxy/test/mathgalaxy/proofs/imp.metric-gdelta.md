# 用半径递减的开球覆盖闭集，再取补集
`imp.metric-gdelta` · 推出 · strong 边 · 根 `../`

`def.metric-space` 距离空间 + `def.g-delta` Gδ 集与 Fσ 集 + `def.closed-set` 闭集与闭包 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.de-morgan-sets` 集合的 De Morgan 律 → `prop.metric-gdelta` 度量空间中闭集是 Gδ 集，开集是 Fσ 集

设 $F$ 闭，令 $U_n=\bigcup_{y\in F}B(y,1/n)$。各 $U_n$ 开且包含 $F$。若 $x\notin F$，则存在 $\varepsilon>0$ 使 $B(x,\varepsilon)$ 与 $F$ 不交。取 $1/n<\varepsilon$，由距离的对称性，$x\notin U_n$。故 $F=\bigcap_{n\ge1}U_n$。取补集即得开集的结论。这里无需假设可分或完备。
