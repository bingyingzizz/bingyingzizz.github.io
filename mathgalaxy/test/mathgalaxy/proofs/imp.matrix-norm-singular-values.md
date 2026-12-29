# 用酉变换保持长度与迹的相似不变性
`imp.matrix-norm-singular-values` · 推出 · strong 边 · 根 `../`

`def.spectral-norm` 谱范数 + `def.frobenius-norm` Frobenius 范数 + `thm.svd` 奇异值分解 + `prop.trace-basic` 迹的线性、循环性与相似不变性 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `def.trace` 迹 + `def.conjugate-transpose` 共轭转置 + `prop.conjugate-transpose-laws` 共轭转置的运算律 → `prop.matrix-norm-singular-values` 矩阵范数与奇异值

由 `thm.svd` 写 $A=U\Sigma V^{\dagger}$，则 $A^{\dagger}A=V\Sigma^{\dagger}\Sigma V^{\dagger}$。酉变换保持欧氏长度，故 $\|A\|_2$ 等于 $\Sigma$ 的最大放大倍数。逐坐标平方求和给出上界 $\max_i\sigma_i$，取第一坐标向量即达到。又 $\|A\|_F^2=\operatorname{tr}(A^{\dagger}A)$，由 `prop.trace-basic` 的相似不变性，这等于 $\operatorname{tr}(\Sigma^{\dagger}\Sigma)=\sum_i\sigma_i^2$。
