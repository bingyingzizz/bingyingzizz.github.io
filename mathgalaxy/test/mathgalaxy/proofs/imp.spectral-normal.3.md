# 实化后同时对角化两个可交换的自伴算子
`imp.spectral-normal` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `def.normal-operator` 正规算子 + `def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.adjoint-laws` 伴随算子的运算律 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.finite-isometry` 有限维线性等距的判据 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `cor.spectral-normal` 谱定理（复正规）

hmidt 正交化，在每个 $E_\lambda$ 取复标准正交基，合起来是 $V$ 的复标准正交基，$T$ 在其下对角，对角元为实数。
2. **正规的情形**：$T$ 正规时写 $T = A + iB$，其中 $A := (T + T^{\ast})/2$、$B := (T - T^{\ast})/(2i)$。这里 $T^{\ast}$ 是算

> 续见 proofs/imp.spectral-normal.4.md
