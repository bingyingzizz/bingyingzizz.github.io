# 实化后同时对角化两个可交换的自伴算子
`imp.spectral-normal` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `def.normal-operator` 正规算子 + `def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.adjoint-laws` 伴随算子的运算律 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.finite-isometry` 有限维线性等距的判据 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `cor.spectral-normal` 谱定理（复正规）

子的伴随。由伴随的运算律知两者都自伴；由 $T^{\ast}=A-iB$ 展开得 $T^{\ast}T-TT^{\ast}=2i(AB-BA)$，故正规性等价于 $AB=BA$。
3. 由 $AB = BA$，它们**同时**可正交对角化：对 $A$ 的每个特征子空间 $E_\lambda$，若 $Ax=\lambda x$，则 

> 续见 proofs/imp.spectral-normal.5.md
