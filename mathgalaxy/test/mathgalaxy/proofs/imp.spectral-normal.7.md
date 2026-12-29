# 实化后同时对角化两个可交换的自伴算子
`imp.spectral-normal` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `def.normal-operator` 正规算子 + `def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.adjoint-laws` 伴随算子的运算律 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.finite-isometry` 有限维线性等距的判据 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `cor.spectral-normal` 谱定理（复正规）

$[T]=U\Lambda U^{\dagger}$。
5. **三条等价**：反过来，在标准正交基下对角的算子也正规，因为标准正交基下伴随的矩阵为原矩阵的共轭转置，对角元逐项取共轭，仍为对角阵，两者交换。由此逐项读出 —— $T^{\ast} = T \iff$ 所有

> 续见 proofs/imp.spectral-normal.8.md
