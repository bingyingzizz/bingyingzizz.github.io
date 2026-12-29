# 在标准正交特征基中比较各方向的系数
`imp.positive-spectrum` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 → `prop.positive-spectrum` 正定与半正定的谱判据

实对称矩阵用实对称矩阵谱定理，复 Hermite 矩阵用 Hermite 矩阵谱定理。选定标准正交特征基，写 $A=UDU^{\dagger}$，其中 $D$ 为实对角阵，$U$ 正交或酉。置 $y=U^{\dagger}x$，则 $x^{\dagger}Ax=\sum_i D_{ii}|y_i|^2$。若各项系数非负，和非负。若系数全正且 $x\ne0$，则 $y\ne0$，至少一项为正。反过来令 $y$ 依次取各坐标向量，即逐一得到相应的符号条件。
