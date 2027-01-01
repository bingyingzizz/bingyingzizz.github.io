# 标准内积空间中的自伴算子特例
`imp.real-matrix-spectral-specialization` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 + `def.self-adjoint-operator` 自伴算子 + `def.orthogonal-matrix` 正交矩阵 + `prop.transpose-laws` 转置的运算律 → `thm.spectral-matrix-real` 实对称矩阵谱定理

对 $A\in M_n(\mathbb R)$，在 $\mathbb R^n$ 取标准内积，由矩阵与线性映射的对应取 $T(x)=Ax$。若 $A^{\mathsf T}=A$，则 $\langle Tx,y\rangle=x^{\mathsf T}A^{\mathsf T}y=x^{\mathsf T}Ay=\langle x,Ty\rangle$，故 $T$ 自伴。由 `thm.spectral-theorem`，存在标准正交特征基 $q_1,\ldots,q_n$；令 $Q$ 以它们为列，$\Lambda$ 为对应的实特征值对角阵。由 $AQ=Q\Lambda$ 及 $Q^{\mathsf T}Q=I$ 得 $Q^{\mathsf T}AQ=\Lambda$。

> 续见 proofs/imp.real-matrix-spectral-specialization.2.md
