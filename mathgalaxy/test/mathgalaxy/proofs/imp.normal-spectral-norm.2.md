# 比较对角化后的特征值与奇异值
`imp.normal-spectral-norm` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.spectral-matrix` 复正规矩阵谱定理 + `prop.matrix-norm-singular-values` 矩阵范数与奇异值 + `def.eigenvalue` 特征值与特征向量 + `def.spectral-radius` 谱半径 + `def.normal-matrix` 正规矩阵 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `def.spectral-norm` 谱范数 → `prop.normal-spectral-norm` 正规矩阵的谱范数与谱半径

反例取 $J=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 和 $A=\operatorname{diag}(2,J)$。因 $J^2=0$，第二块只有特征值零，第一块的特征值是 $2$，故谱半径为 $2$。而 $A^{\dagger}A=\operatorname{diag}(4,0,1)$，$AA^{\dagger}=\operatorname{diag}(4,1,0)$，所以谱范数也为 $2$，但矩阵不正规。
