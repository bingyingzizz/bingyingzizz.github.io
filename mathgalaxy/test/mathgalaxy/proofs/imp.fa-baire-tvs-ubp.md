# 闭覆盖有内点与零邻域伸缩
`imp.fa-baire-tvs-ubp` · 推出 · strong 边 · 根 `../`

`def.topological-vector-space` 拓扑向量空间 + `def.baire-space` Baire 空间 + `lem.countable-closed-cover` 闭覆盖的内点 + `def.norm` 范数 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `prop.operator-norm` 算子范数与最小有界常数 + `def.equicontinuous` 等度连续 → `thm.ubp-baire-tvs` Baire 拓扑向量空间的一致有界

设 $I$ 非空。对正整数 $n$ 定义
$A_n=\bigcap_{i\in I}\{x\in X:\|T_ix\|\le n\}.$
由反三角不等式，范数连续，故各括号内的集合闭，任意交仍闭。逐点有界给出 $X=\bigcup_{n\ge1}A_n$。$X$ 非空且为 Baire 空间，由 `lem.countable-closed-cover`，有 $A_n$ 含某开邻域 $x_0+V$，其中 $V$ 是零的开邻域（平移为同胚）。
对 $x\in V$，$x_0+x$ 及 $x_0$ 均属于 $A_n$，故 $\|T_ix\|\le\|T_i(x_0+x)\|+\|T_ix_0\|\le2n$ 对所有 $i$ 成立。给定 

> 续见 proofs/imp.fa-baire-tvs-ubp.2.md
