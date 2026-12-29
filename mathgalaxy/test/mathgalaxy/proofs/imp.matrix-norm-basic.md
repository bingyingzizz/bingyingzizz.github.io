# 以坐标范数控制上确界并逐项估计
`imp.matrix-norm-basic` · 推出 · strong 边 · 根 `../`

`def.matrix-norm` 从属矩阵范数 + `def.frobenius-norm` Frobenius 范数 + `def.norm` 范数 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `prop.inner-induced-metric` 内积诱导范数与距离 → `prop.matrix-norm-basic` 矩阵范数的次乘性

由 `thm.norm-equiv-finite-dim`，两端范数分别与最大坐标范数等价，而 $\|Ax\|_\infty\le(\max_i\sum_j|a_{ij}|)\|x\|_\infty$，故上确界有限。按从属范数的定义 $\|Ax\|\le\|A\|\|x\|$。因此范数为零时所有列为零，反向显然。对每个单位向量应用齐次性和三角不等式再取上确界，得到相应范数公理。对 $ABx$ 连用两次估计得到次乘性。

Frobenius 范数是矩阵元组成的向量的欧氏范数，见 `prop.inner-induced-metric`。由 `thm.cauchy-schwarz`，$|(AB)_{ij}|^2\le(\sum_k|a_{ik}|^2)(\sum_k|b_{kj}|^2)$，对 $i,j$ 求和并开方即得所求。
