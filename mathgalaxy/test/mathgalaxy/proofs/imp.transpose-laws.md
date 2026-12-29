# 比较第一个与第二个指标
`imp.transpose-laws` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `def.matrix-operations` 矩阵的加法与乘法 + `def.transpose` 转置 + `def.invertible-matrix` 可逆矩阵 → `prop.transpose-laws` 转置的运算律

交换下标不改变逐项线性组合，交换两次恢复原下标。对矩阵乘积，用系数环的交换律调换每项中的两个因子，得到 $(AB)_{ji}=\sum_k A_{jk}B_{ki}=\sum_k(B^{\mathsf T})_{ik}(A^{\mathsf T})_{kj}$。将乘积公式用于 $A^{-1}A=AA^{-1}=I$，得 $(A^{-1})^{\mathsf T}$ 与 $A^{\mathsf T}$ 的两个次序的乘积都为 $I$。
