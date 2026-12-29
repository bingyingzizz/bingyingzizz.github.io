# 实化后同时对角化两个可交换的自伴算子
`imp.spectral-normal` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `def.normal-operator` 正规算子 + `def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.adjoint-laws` 伴随算子的运算律 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.finite-isometry` 有限维线性等距的判据 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `cor.spectral-normal` 谱定理（复正规）

1. **自伴的情形**：设 $T$ 自伴。把 $V$ 看作实向量空间（实维数加倍），赋实内积 $\operatorname{Re}\langle\cdot,\cdot\rangle$；$T$ 自伴，故作为实线性算子是实对称的。由 `thm.spectral-theorem`，特征值皆为实数，且 

> 续见 proofs/imp.spectral-normal.2.md
