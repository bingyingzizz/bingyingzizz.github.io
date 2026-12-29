# 特征子空间 + 极小多项式 $\implies$ 可对角化判据
`imp.diagonalizable` · 推出 · strong 边 · 根 `../`

`prop.eigenspace-multiplicity` 几何重数不超过代数重数 + `prop.diagonalizable-minimal` 用极小多项式判定可对角化 + `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 → `thm.diagonalizable` 可对角化判据

有特征向量基时，在 (5) 中取 $c_j$ 为全部互异特征值，所得乘积消去每个基向量，故为零。反之，若 (5) 成立，则 $\prod_j(x-c_j)$ 零化 $T$。由算子极小多项式的整除判据，$\mu_T$ 整除该乘积，因而在 $K$ 上分裂且无重根。由极小多项式的对角化判据得到 (1)。

> 分裂假设保证代数重数之和等于空间维数。
