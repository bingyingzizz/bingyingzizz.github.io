# 对角映射的核与商群
`imp.upper-triangular-diagonal-quotient` · 推出 · strong 边 · 根 `../`

`def.matrix-operations` 矩阵的加法与乘法 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `prop.matrix-inverse-laws` 逆矩阵的唯一性与乘积求逆 + `def.subgroup` 子群 + `def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.first-iso` 群的第一同构定理 → `ex.upper-triangular-diagonal-quotient` 上三角群模幺三角群

对两个上三角矩阵，由矩阵乘法公式，$(AB)_{ij}=\sum_k A_{ik}B_{kj}$ 中的非零项要求 $i\le k\le j$。故乘积仍为上三角矩阵，且 $(AB)_{ii}=A_{ii}B_{ii}$。由 `prop.matrix-inverse-laws`，可逆矩阵在乘法下构成一般线性群 $\operatorname{GL}_n(\mathbb R)$。其中 $B_n$ 含单位矩阵，又对乘法和取逆封闭，故是子群。

> 续见 proofs/imp.upper-triangular-diagonal-quotient.3.md
