# 标准内积空间中的自伴算子特例
`imp.real-matrix-spectral-specialization` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 + `def.self-adjoint-operator` 自伴算子 + `def.orthogonal-matrix` 正交矩阵 + `prop.transpose-laws` 转置的运算律 → `thm.spectral-matrix-real` 实对称矩阵谱定理

反之，若 $Q^{\mathsf T}AQ=\Lambda$，其中 $Q$ 为实正交矩阵、$\Lambda$ 为实对角阵，则 $A=Q\Lambda Q^{\mathsf T}$。由转置乘积规律及 $\Lambda^{\mathsf T}=\Lambda$ 得 $A^{\mathsf T}=A$。零维时空基、空矩阵使两边平凡成立。
