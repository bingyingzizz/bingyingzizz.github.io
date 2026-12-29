# 正集不交化后检验任意可测子集
`imp.signed-positive-union` · 推出 · strong 边 · 根 `../`

`def.positive-negative-null` 正集 / 负集 / 零集 + `def.signed-measure` 符号测度 → `prop.positive-set-closure` 正集的封闭性

正集的可测子集仍满足正集定义。设 $P_j$ 为正集，令 $Q_j=P_j\setminus\bigcup_{i<j}P_i$。各 $Q_j$ 是正集且两两不交。对任意可测 $A\subseteq\bigcup_jP_j$，由可数可加性，$\nu(A)=\sum_j\nu(A\cap Q_j)\ge0$，故并为正集。
