# 用列关系判定奇异矩阵的行列式
`imp.det-invertible` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `thm.det-exists-unique` 行列式的存在唯一性 + `prop.det-unit-invertible` 行列式为单位与矩阵可逆 → `prop.det-invertible` 行列式非零与可逆性

当 $n=0$ 时，唯一空矩阵可逆且行列式为 $1$。以下设 $n\ge1$。

若 $A$ 可逆，由行列式的乘性，$\det A\det(A^{-1})=1$。反之，若 $A$ 不可逆，由方阵的秩与核判据，各列线性相关。取一个非平凡关系，从中选系数非零的一列，解出该列是其余列的线性组合。对这一列使用多重线性，每项都含两个相同的列，由交错性全为零。若该列是零列，由这一变元的线性性直接得到零。

此外，由 `prop.det-unit-invertible`，在交换含幺环上矩阵可逆等价于行列式为单位；域上的单位恰为非零元，故本结论正是该一般判据的特例。
