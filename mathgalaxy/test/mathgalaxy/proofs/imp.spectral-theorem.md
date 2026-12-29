# 在单位球面上极大化二次型，再对正交补归纳
`imp.spectral-theorem` · 推出 · strong 边 · 根 `../`

`def.self-adjoint-operator` 自伴算子 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.spectral-theorem` 谱定理（实对称）

设 $T$ 是有限维实内积空间上的自伴算子。零维时取空基即可，以下设维数为正。

1. **存在实特征值**：单位球面 $S := \{v : \|v\| = 1\}$ 在标准正交坐标下闭且有界，由 Heine–Borel 定理知它紧。函数 $f(v) := \langle Tv, v\rangle$ 在这组坐标下是二次多项式，因而连续。球面非空，故在某点 $v_0$ 取到最大值 $\lambda$（**最值定理**）。

> 续见 proofs/imp.spectral-theorem.2.md
