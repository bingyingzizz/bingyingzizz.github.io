# 实对称与复 Hermite 谱分解给出奇异值分解
`imp.svd` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 + `thm.rank-nullity` 秩-零化度定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `def.singular-value` 奇异值 → `thm.svd` 奇异值分解

$H=A^{\dagger}A$ 的特征值降序排列后，前 $r$ 个是 $\sigma_i^2$，其余为零，所以 $\sigma_1,\ldots,\sigma_r$ 就是 $A$ 的非零奇异值。由 $AA^{\dagger}=U\Sigma\Sigma^{\dagger} U^{\dagger}$ 可见，$AA^{\dagger}$ 的正特征值也恰为 $\sigma_i^2$，重数相同。$AA^{\dagger}$ 与 $A^{\dagger} A$ 的零特征值重数分别为 $m-r$ 和 $n-r$。
