# 在正交特征基下比较对角阵和它的共轭转置
`imp.hermitian-spectral` · 推出 · strong 边 · 根 `../`

`thm.spectral-matrix` 复正规矩阵谱定理 + `prop.conjugate-transpose-laws` 共轭转置的运算律 → `cor.hermitian-spectral` Hermite 矩阵谱定理

若 $A^{\dagger}=A$，则 $A^{\dagger}A=A^2=AA^{\dagger}$，故 $A$ 是正规矩阵。由 `thm.spectral-matrix` 得酉矩阵 $U$ 使 $D=U^{\dagger}AU$ 为对角阵。由共轭转置的乘积公式，$D^{\dagger}=U^{\dagger}A^{\dagger}U=D$，所以每个对角元等于其共轭，都是实数。它们正是 $A$ 的全部特征值。反过来，若 $A=UDU^{\dagger}$ 且 $D$ 为实对角阵，则 $A^{\dagger}=UD^{\dagger}U^{\dagger}=A$。

设 $Ax=\lambda x$、$Ay=\mu y$ 且 $\lambda\ne\mu$。因 $\lambda$ 为实数，有 $\lambda x^{\dagger}y=(Ax)^{\dagger}y=x^{\dagger}Ay=\mu x^{\dagger}y$，故 $x^{\dagger}y=0$。
