# 交换行列后逐项取共轭
`imp.conjugate-transpose-laws` · 推出 · strong 边 · 根 `../`

`def.conjugate-transpose` 共轭转置 + `def.inner-product` 内积 + `def.matrix-operations` 矩阵的加法与乘法 + `prop.complex-field` 复数域与模的乘法性 → `prop.conjugate-transpose-laws` 共轭转置的运算律

复共轭保持加法和乘法。由矩阵的加法与乘法及共轭转置的定义，和与数乘取共轭转置后的第 $(i,j)$ 项分别为 $\overline{a_{ji}+b_{ji}}=\overline{a_{ji}}+\overline{b_{ji}}$ 和 $\overline{ca_{ji}}=\bar c\,\overline{a_{ji}}$。再做一次共轭转置给出 $\overline{\overline{a_{ij}}}=a_{ij}$。乘积满足
$$\overline{(AB)_{ji}}=\sum_k\overline{a_{jk}b_{ki}}=\sum_k(B^{\dagger})_{ik}(A^{\dagger})_{kj}.$$
标准内积对第一变元线性，故 $\langle Ax,y\rangle=y^{\dagger}Ax=(A^{\dagger}y)^{\dagger}x=\langle x,A^{\dagger}y\rangle$。
