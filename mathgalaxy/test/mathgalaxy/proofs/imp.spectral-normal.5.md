# 实化后同时对角化两个可交换的自伴算子
`imp.spectral-normal` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `def.normal-operator` 正规算子 + `def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.adjoint-laws` 伴随算子的运算律 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.finite-isometry` 有限维线性等距的判据 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `cor.spectral-normal` 谱定理（复正规）

$A(Bx)=B(Ax)=\lambda Bx$，故 $B(E_\lambda) \subseteq E_\lambda$；在 $E_\lambda$ 上 $B$ 仍自伴，对它用第 1 步，在 $E_\lambda$ 中得到 $B$ 的复标准正交特征基；把所有这样的标准正交基拼起来即得。
4. 于是 $T$ 在同一组标准正交基下对角（第 

> 续见 proofs/imp.spectral-normal.6.md
