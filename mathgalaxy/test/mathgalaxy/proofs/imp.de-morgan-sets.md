# 把否定分别移入存在量词和全称量词
`imp.de-morgan-sets` · 推出 · strong 边 · 根 `../`

`def.diff-complement` 差集与补集 + `def.union-inter` 并集与交集 + `ax.ext` 外延公理 → `prop.de-morgan-sets` 集合的 De Morgan 律

先设 $I\ne\emptyset$。四个集合都是 $X$ 的子集，所以只需对每个 $x\in X$ 比较是否属于两边。

点 $x$ 不属于并集，当且仅当不存在 $i\in I$ 使 $x\in A_i$，即对每个 $i\in I$ 都有 $x\in A_i^c$。这恰是 $x$ 属于各个补集的交。

点 $x$ 不属于交集，当且仅当并非对每个 $i\in I$ 都有 $x\in A_i$，即存在 $i\in I$ 使 $x\in A_i^c$。这恰是 $x$ 属于各个补集的并。由外延公理得到两个等式。

若 $I=\emptyset$，空族的并是空集，交按约定是 $X$。第一式两边都是 $X$，第二式两边都是空集。
