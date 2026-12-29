# 把辛配对组合成非零的最高次交错型
`imp.symplectic-determinant` · 推出 · strong 边 · 根 `../`

`prop.symplectic-group` 辛矩阵与辛基的变换 + `thm.det-exists-unique` 行列式的存在唯一性 + `prop.alternating-sign` 交错性与置换变号 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `prop.symplectic-determinant` 辛矩阵的行列式为一

在标准辛基上，只有把每个 $e_i$ 与 $f_i$ 配在一起的一项非零，故所得常数 $c$ 为 $1$ 或 $-1$。由行列式的存在唯一性，$F/c$ 是相对于该基的规范化行列式。由辛矩阵的保配对判据，辛矩阵保持每个配对，故把基向量同时换成它的各列后 $F$ 仍为 $c$。所以行列式 $\det A$ 等于 $c/c=1$。
