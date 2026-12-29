# 实化后同时对角化两个可交换的自伴算子
`imp.spectral-normal` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `def.normal-operator` 正规算子 + `def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.adjoint-laws` 伴随算子的运算律 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.finite-isometry` 有限维线性等距的判据 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `cor.spectral-normal` 谱定理（复正规）

$j$ 个对角元是 $A,B$ 相应特征值 $a_j,b_j$ 的组合 $\lambda_j=a_j+i b_j$）。由酉矩阵的列判据，基向量的坐标矩阵 $U$ 满足 $U^{-1}=U^{\dagger}$，其中 $U^{\dagger}$ 是矩阵的共轭转置。逐列写出特征方程得 $[T]U=U\Lambda$，故 

> 续见 proofs/imp.spectral-normal.7.md
