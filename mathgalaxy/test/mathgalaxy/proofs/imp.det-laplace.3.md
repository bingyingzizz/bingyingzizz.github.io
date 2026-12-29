# 按 $\sigma(i)=j$ 把置换展开分组
`imp.det-laplace` · 推出 · strong 边 · 根 `../`

`def.determinant` 行列式 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `def.matrix-cofactor` 余子式与代数余子式 → `prop.det-laplace` Laplace 展开

**按列展开。** 在转置矩阵的置换求和式中用逆置换重排指标，因 $\operatorname{sgn}(\sigma^{-1})=\operatorname{sgn}(\sigma)$ 且系数环交换，得到 $\det A^{\mathsf T}=\det A$。对转置矩阵按行使用刚证公式，便得到原矩阵的列展开。

**错位展开。** $k \ne i$ 时，$\sum_j a_{kj} C_{ij}$ 是把 $A$ 的第 $i$ 行换成第 $k$ 行所得矩阵的行列式。该矩阵第 $i$、$k$ 行相同，置换公式中 $\sigma$ 与 $\sigma\circ(i\,k)$ 两项相消，故为 $0$。同理，按列作错位展开也为零。

> 符号 $(-1)^{i+j}$ 来自把 $i$ 与 $j$ 各移到末位的两个循环。
