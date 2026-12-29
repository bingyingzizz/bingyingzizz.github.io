# 实化后同时对角化两个可交换的自伴算子
`imp.spectral-normal` · 推出 · strong 边 · 根 `../`

`thm.spectral-theorem` 谱定理（实对称） + `def.normal-operator` 正规算子 + `def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.adjoint-laws` 伴随算子的运算律 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.finite-isometry` 有限维线性等距的判据 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `cor.spectral-normal` 谱定理（复正规）

对角元实；由有限维线性等距的判据，$T$ 酉 $\iff T^{\ast}T=I\iff$ 每个 $|\lambda_j|=1$；由正交投影的幂等与自伴判据，$T$ 是正交投影 $\iff$ 所有特征值均在 $\{0,1\}$ 中，此时对角形已自伴且幂等。∎

> 第 2 步将算子写成自伴的实部 $A$ 与虚部 $B$。算子正规 $\iff$ 这两部分交换，因此可用自伴算子的谱定理同时对角化。
