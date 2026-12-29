# 把特征子空间的基放在最前面
`imp.eigenspace-multiplicity` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.det-laplace` Laplace 展开 + `def.char-poly` 特征多项式 → `prop.eigenspace-multiplicity` 几何重数不超过代数重数

设 $d=\dim E_\lambda$。特征向量非零，故 $d\ge1$。由基扩充定理，把特征子空间 $E_\lambda$ 的一组基扩为全空间的基。算子矩阵 $A$ 的前 $d$ 列分别为 $\lambda e_i$。因此 $xI-A$ 的前 $d$ 列分别为 $(x-\lambda)e_i$。连续 $d$ 次沿当前第一列作 Laplace 展开，每次提出一个 $x-\lambda$，余下的是右下块的行列式。若没有剩余行列，按空行列式为一处理。因此 $(x-\lambda)^d$ 整除特征多项式。
