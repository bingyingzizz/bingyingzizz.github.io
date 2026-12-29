# 正规矩阵可酉对角化 $\iff$ 正规算子可酉对角化
`dep.ln-normal-oldspectral` · 等价 · strong 边 · 根 `../`

`thm.spectral-matrix` 复正规矩阵谱定理 → `cor.spectral-normal` 谱定理（复正规）

**由算子版推出矩阵版**

在标准内积空间 $\mathbb C^n$ 中令 $T(x)=Ax$，则 $T^{\ast}$ 的矩阵是共轭转置 $A^{\dagger}$，故 $A$ 正规时 $T$ 正规。由算子版取标准正交特征基 $u_1,\ldots,u_n$，记 $Au_j=\lambda_j u_j$，令 $U=[u_1,\ldots,u_n]$、$\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$。则 $U$ 酉，$AU=U\Lambda$，故 $U^{\dagger}AU=\Lambda$，即 $A=\sum_j\lambda_j u_j u_j^{\dagger}$。若 $A=U\Lambda U^{\dagger}$ 且 $U$ 酉、$\Lambda$ 对角，则 $AA^{\dagger}=U\Lambda\Lambda^{\dagger}U^{\dagger}=U\Lambda^{\dagger}\Lambda U^{\dagger}=A^{\dagger}A$。

**由矩阵版推出算子版**

> 续见 proofs/dep.ln-normal-oldspectral.2.md
