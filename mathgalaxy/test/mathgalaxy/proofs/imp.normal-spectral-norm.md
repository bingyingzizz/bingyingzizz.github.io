# 比较对角化后的特征值与奇异值
`imp.normal-spectral-norm` · 推出 · strong 边 · 根 `../`

`prop.matrix-norm-basic` 矩阵范数的次乘性 + `thm.spectral-matrix` 复正规矩阵谱定理 + `prop.matrix-norm-singular-values` 矩阵范数与奇异值 + `def.eigenvalue` 特征值与特征向量 + `def.spectral-radius` 谱半径 + `def.normal-matrix` 正规矩阵 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `def.spectral-norm` 谱范数 → `prop.normal-spectral-norm` 正规矩阵的谱范数与谱半径

由特征值的定义和 `prop.matrix-norm-basic`，对特征向量 $v\ne0$，有 $|\lambda|=\|Av\|_2/\|v\|_2\le\|A\|_2$。若 $A$ 正规，由复正规矩阵谱定理写 $A=UDU^{\dagger}$，则 $A^{\dagger}A=UD^{\dagger}DU^{\dagger}$ 的特征值为 $|\lambda_i|^2$（用共轭转置运算律）。由谱范数的奇异值公式，$\|A\|_2=\max_i|\lambda_i|=\rho(A)$。

> 续见 proofs/imp.normal-spectral-norm.2.md
