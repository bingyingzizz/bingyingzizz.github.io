# 奇异值在法方程中逐个平方
`imp.normal-equation-condition` · 推出 · strong 边 · 根 `../`

`def.matrix-condition-number` 矩阵条件数 + `thm.svd` 奇异值分解 + `prop.matrix-norm-singular-values` 矩阵范数与奇异值 + `prop.pseudoinverse-svd` 伪逆的存在唯一性 + `prop.conjugate-transpose-laws` 共轭转置的运算律 → `prop.normal-equation-condition` 法方程的谱条件数

由 `thm.svd` 写 $A=U\Sigma V^{\dagger}$，列满秩保证 $\sigma_n>0$。由 `prop.matrix-norm-singular-values`，$\|A\|_2=\sigma_1$；由 `prop.pseudoinverse-svd`，$A^+=V\Sigma^+U^{\dagger}$ 的非零奇异值为各正奇异值的倒数，故 $\|A^+\|_2=1/\sigma_n$。代入谱条件数定义得 $\kappa_2(A)=\sigma_1/\sigma_n$。

用 `prop.conjugate-transpose-laws` 展开：$A^{\dagger}A=V\operatorname{diag}(\sigma_1^2,\ldots,\sigma_n^2)V^{\dagger}$，中间各项为正且保持降序，这是一个奇异值分解。该方阵谱条件数的首末项之比是 $\sigma_1^2/\sigma_n^2=\kappa_2(A)^2$。
