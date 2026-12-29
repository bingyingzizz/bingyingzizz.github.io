# 对乘积的各列使用规范化交错型的唯一性
`imp.det-multiplicative` · 推出 · strong 边 · 根 `../`

`thm.det-exists-unique` 行列式的存在唯一性 + `def.determinant` 行列式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `def.matrix-operations` 矩阵的加法与乘法 → `thm.det-multiplicative` 行列式的乘性

**数乘。** 对 $n$ 个列逐一用线性性得 $\det(cA) = c^{n}\det A$。

若 $A$ 可逆，则 $1=\det I=\det A\det(A^{-1})$，故 $\det(A^{-1})=(\det A)^{-1}$。
