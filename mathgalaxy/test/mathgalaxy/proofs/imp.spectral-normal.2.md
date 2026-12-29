# 实化后同时对角化两个可交换的自伴算子
`imp.spectral-normal` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `def.normal-operator` 正规算子 + `def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.adjoint-laws` 伴随算子的运算律 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.finite-isometry` 有限维线性等距的判据 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `cor.spectral-normal` 谱定理（复正规）

$V=\bigoplus_{\lambda}E_\lambda$，$E_\lambda=\ker(T-\lambda I)$。$T$ 与乘 $i$ 交换，所以每个 $E_\lambda$ 是复子空间。若 $x,y$ 分属两个不同的特征子空间，则 $x$ 与 $ix$ 都和 $y$ 实正交。于是 $\langle x,y\rangle$ 的实部、虚部都为零。由 Gram–Sc

> 续见 proofs/imp.spectral-normal.3.md
