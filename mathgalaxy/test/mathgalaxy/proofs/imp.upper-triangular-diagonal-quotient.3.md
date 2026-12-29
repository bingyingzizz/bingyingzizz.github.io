# 对角映射的核与商群
`imp.upper-triangular-diagonal-quotient` · 推出 · strong 边 · 根 `../`

`def.matrix-operations` 矩阵的加法与乘法 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `prop.matrix-inverse-laws` 逆矩阵的唯一性与乘积求逆 + `def.subgroup` 子群 + `def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.first-iso` 群的第一同构定理 → `ex.upper-triangular-diagonal-quotient` 上三角群模幺三角群

对角元的乘法公式说明 $A\mapsto(A_{11},\ldots,A_{nn})$ 是到 $(\mathbb R^\times)^n$ 的群同态。任一元组由相应的对角矩阵给出，故它是满射。对角元组是单位元恰好表示所有对角元为一，故核恰为 $U_n$，由核的正规性知 $U_n\trianglelefteq B_n$。由群的第一同构定理，$A U_n\mapsto(A_{11},\ldots,A_{nn})$ 给出所述同构。
