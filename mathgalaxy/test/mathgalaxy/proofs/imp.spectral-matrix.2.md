# Schur 三角化 $\Longrightarrow$ 谱定理（矩阵版）
`imp.spectral-matrix` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 → `thm.spectral-matrix` 复正规矩阵谱定理

**($\Longrightarrow$)** 设 $A$ 正规。由 Schur 三角化，存在酉 $U$ 使 $T = U^{\dagger}AU$ 上三角。由共轭转置的乘积公式及酉矩阵判据 $UU^{\dagger}=U^{\dagger}U=I$，正规性在酉相似下保持：$T^{\dagger}T = U^{\dagger}A^{\dagger}UU^{\dagger}AU = U^{\dagger}A^{\dagger}AU$，$TT^{\dagger} = U^{\dagger}AUU^{\dagger}A^{\dagger}U = U^{\dagger}AA^{\dagger}U$，两者相等。

> 续见 proofs/imp.spectral-matrix.3.md
