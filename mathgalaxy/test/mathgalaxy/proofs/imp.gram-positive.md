# 把二次型写成线性组合的范数平方
`imp.gram-positive` · 推出 · strong 边 · 根 `../`

`def.gram-matrix` Gram 矩阵 + `def.inner-product` 内积 → `prop.gram-positive` Gram 矩阵的正定性与线性无关

共轭对称性给出 $G_{ij}=\overline{G_{ji}}$。对任意列向量 $c$，
$$c^{\dagger}Gc=\sum_{i,j}\overline{c_i}c_j\langle v_j,v_i\rangle=\left\|\sum_jc_jv_j\right\|^2.$$
右边非负，且恰在线性组合为零时为零。因此正定恰好要求非零系数向量不能给出零向量，这正是线性无关的定义。
