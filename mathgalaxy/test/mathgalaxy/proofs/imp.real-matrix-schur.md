# 实 Schur 形中的共轭对块不能出现
`imp.real-matrix-schur` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `prop.transpose-laws` 转置的运算律 → `thm.spectral-matrix-real` 实对称矩阵谱定理

设 $A$ 实对称。若 $Ax=\lambda x$ 且 $0\ne x\in\mathbb C^n$，则由共轭转置的乘积公式，标量 $x^{\dagger}Ax$ 的共轭等于 $x^{\dagger}A^{\dagger}x=x^{\dagger}Ax$，故 $\lambda=x^{\dagger}Ax/(x^{\dagger}x)$ 为实数。由实 Schur 三角化，非实共轭特征值对应的二阶块不会出现。因此有正交矩阵 $Q$ 使 $Q^{\mathsf T}AQ$ 上三角。它又是对称的，故必为对角阵。反之，若 $A=Q\Lambda Q^{\mathsf T}$ 且 $\Lambda$ 为实对角阵，由转置的乘积公式得 $A^{\mathsf T}=Q\Lambda^{\mathsf T}Q^{\mathsf T}=A$。
