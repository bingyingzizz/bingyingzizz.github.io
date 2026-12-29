# 按两个变元分别展开
`imp.gram-coordinates` · 推出 · strong 边 · 根 `../`

`def.gram-matrix` Gram 矩阵 + `def.inner-product` 内积 → `prop.gram-coordinates` 内积的坐标与 Gram 矩阵换基

以 $e_j$ 表示原基向量。由内积的线性和共轭线性，$\langle\sum_jx_je_j,\sum_i y_i e_i\rangle=\sum_{i,j}\overline{y_i}G_{ij}x_j=y^{\dagger}Gx$。对 $A$ 的第 $j$ 列和第 $i$ 列代入，得到的数是 $A^{\dagger}GA$ 的第 $(i,j)$ 项。若原基是标准正交基，则 $G=I$。取 $A=S$ 为各新基向量在原基下的坐标矩阵即得换基公式。
