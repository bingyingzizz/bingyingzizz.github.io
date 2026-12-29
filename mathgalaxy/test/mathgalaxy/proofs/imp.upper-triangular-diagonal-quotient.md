# 对角映射的核与商群
`imp.upper-triangular-diagonal-quotient` · 推出 · strong 边 · 根 `../`

`def.matrix-operations` 矩阵的加法与乘法 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `prop.matrix-inverse-laws` 逆矩阵的唯一性与乘积求逆 + `def.subgroup` 子群 + `def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.first-iso` 群的第一同构定理 → `ex.upper-triangular-diagonal-quotient` 上三角群模幺三角群

由方阵可逆判据，$A$ 可逆当且仅当 $Ax=b$ 对每个右端有唯一解。若上三角矩阵 $A$ 有对角元为零，取最大的此类下标 $j$。若 $Ax=e_j$，由最后一行向上回代，先得 $x_k=0$ 对一切 $k>j$ 成立，再由第 $j$ 行得 $0=1$，矛盾。若对角元都非零，则回代对每个右端给出唯一解。对右端 $e_j$ 有 $x_k=0$ 对 $k>j$ 成立，而该解正是逆矩阵的第 $j$ 列，故逆矩阵仍为上三角矩阵。

> 续见 proofs/imp.upper-triangular-diagonal-quotient.2.md
