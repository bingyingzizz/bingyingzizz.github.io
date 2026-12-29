# 用插值多项式把向量分配到各个特征子空间
`imp.diagonalizable-minimal` · 推出 · strong 边 · 根 `../`

`prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 + `prop.root-bound` 根的个数不超过次数 + `thm.vsbasis` 基扩充定理 → `prop.diagonalizable-minimal` 用极小多项式判定可对角化

零维时空基满足要求。设维数为正。若存在特征向量基，把所有不同特征值对应的因子 $x-\lambda$ 各取一次相乘。所得多项式作用在每个基向量上都是零，故由算子极小多项式的整除判据，$\mu_T$ 整除这一乘积，也只含互异一次因子。

> 续见 proofs/imp.diagonalizable-minimal.2.md
