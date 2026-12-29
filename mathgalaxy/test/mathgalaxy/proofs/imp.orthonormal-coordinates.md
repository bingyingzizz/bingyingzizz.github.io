# 逐个取内积读出系数
`imp.orthonormal-coordinates` · 推出 · strong 边 · 根 `../`

`def.orthonormal-family` 标准正交族 + `def.linear-independence` 线性无关 + `def.linear-span` 线性张成 + `def.inner-product` 内积 → `prop.orthonormal-coordinates` 标准正交组的坐标与范数

写 $v=\sum_i c_i e_i$。由内积对第一变元线性及标准正交性，$\langle v,e_j\rangle=\sum_i c_i\delta_{ij}=c_j$。若 $v=0$，所有系数都为零，故线性无关。再展开 $\langle v,v\rangle=\sum_j\overline{c_j}\langle v,e_j\rangle=\sum_j|c_j|^2$。
