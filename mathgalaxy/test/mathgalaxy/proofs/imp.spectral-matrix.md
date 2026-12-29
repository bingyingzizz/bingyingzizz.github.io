# Schur 三角化 $\Longrightarrow$ 谱定理（矩阵版）
`imp.spectral-matrix` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 → `thm.spectral-matrix` 复正规矩阵谱定理

**($\Longleftarrow$)** 若 $A = U\Lambda U^{\dagger}$，则 $AA^{\dagger} = U\Lambda U^{\dagger}U\Lambda^{\dagger}U^{\dagger} = U\Lambda\Lambda^{\dagger}U^{\dagger}$，而 $A^{\dagger}A = U\Lambda^{\dagger}\Lambda U^{\dagger}$；对角阵的乘法可交换，$\Lambda\Lambda^{\dagger} = \Lambda^{\dagger}\Lambda$，故 $AA^{\dagger} = A^{\dagger}A$ —— $A$ 正规。

> 续见 proofs/imp.spectral-matrix.2.md
